import UIKit
import WebKit
import AuthenticationServices
import CryptoKit
import AudioToolbox
import UserNotifications
import FirebaseCore
import FirebaseMessaging
import GoogleSignIn

/// يمنع تسرّب الذاكرة بين WKUserContentController والشاشة
private final class WeakHandler: NSObject, WKScriptMessageHandler {
    weak var target: WKScriptMessageHandler?
    init(_ t: WKScriptMessageHandler) { target = t }
    func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage) {
        target?.userContentController(c, didReceive: m)
    }
}

/// الشاشة الرئيسية: تعرض ملفات التطبيق، وتربط الواجهة بقدرات الآيفون (BasmaNative)
final class WebVC: UIViewController, WKScriptMessageHandler, WKNavigationDelegate, WKUIDelegate,
                   ASAuthorizationControllerDelegate, ASAuthorizationControllerPresentationContextProviding {
    static weak var shared: WebVC?
    static let host = "lucky-firefly-19aa.hgjmjdhb.workers.dev"
    static let start = URL(string: "basma://app/index.html")!

    var web: WKWebView!
    var pendingLink: String?
    private var loaded = false
    private var apnsWaiting = false
    private var apnsDone = false
    private var rawNonce = ""

    // جسر JS: نفس أسماء دوال نسخة الأندرويد حتى الموقع يشتغل بدون تغيير
    private static func shim(version: String) -> String {
        return """
        (function(){function p(a,d){try{webkit.messageHandlers.basma.postMessage({a:a,d:(d==null?"":d)})}catch(e){}}
        window.BasmaNative={isNative:function(){return true},platform:function(){return "ios"},version:function(){return "\(version)"},
        vibrate:function(ms){p("vibrate",ms||0)},keepScreenOn:function(on){p("keep",!!on)},googleSignIn:function(){p("google")},
        appleSignIn:function(){p("apple")},requestPush:function(){p("push")},notifyLocal:function(t,b){p("notify",{t:String(t||""),b:String(b||"")})},
        openExternal:function(u){p("open",String(u||""))}};
        function L(t,a){try{p("log",t+": "+Array.prototype.map.call(a,function(x){try{return x&&x.stack?x.stack:(typeof x==="object"?JSON.stringify(x):String(x))}catch(e){return String(x)}}).join(" ").slice(0,600))}catch(e){}}
        var ce=console.error,cw=console.warn;console.error=function(){L("error",arguments);ce.apply(console,arguments)};console.warn=function(){L("warn",arguments);cw.apply(console,arguments)};
        window.addEventListener("error",function(e){L("onerror",[e.message+" @"+(e.filename||"")+":"+(e.lineno||"")+" "+((e.target&&e.target.src)||"")])},true);
        window.addEventListener("unhandledrejection",function(e){L("reject",[e.reason])});})();
        """
    }

    override func loadView() {
        let cfg = WKWebViewConfiguration()
        cfg.setURLSchemeHandler(SchemeHandler(), forURLScheme: "basma")
        cfg.allowsInlineMediaPlayback = true
        cfg.mediaTypesRequiringUserActionForPlayback = []
        cfg.applicationNameForUserAgent = "Mobile/15E148 Safari/604.1 BasmaApp/10 iOS"
        cfg.websiteDataStore = .default()
        let ucc = WKUserContentController()
        let v = (Bundle.main.infoDictionary?["CFBundleShortVersionString"] as? String ?? "1") + " · " + Updater.version
        ucc.addUserScript(WKUserScript(source: Self.shim(version: v), injectionTime: .atDocumentStart, forMainFrameOnly: true))
        ucc.add(WeakHandler(self), name: "basma")
        cfg.userContentController = ucc

        web = WKWebView(frame: .zero, configuration: cfg)
        web.navigationDelegate = self
        web.uiDelegate = self
        web.isOpaque = false
        web.backgroundColor = UIColor(named: "LaunchBg")
        web.scrollView.backgroundColor = UIColor(named: "LaunchBg")
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.scrollView.bounces = false
        web.allowsBackForwardNavigationGestures = true
        if #available(iOS 16.4, *) { web.isInspectable = true }
        view = web
    }

    override func viewDidLoad() {
        super.viewDidLoad()
        WebVC.shared = self
        web.load(URLRequest(url: Self.start))
    }

    override var preferredStatusBarStyle: UIStatusBarStyle { .lightContent }

    // ---------- مساعدات ----------
    private func callJS(_ fn: String, _ args: [Any?]) {
        let parts: [String] = args.map { v in
            guard let v = v else { return "null" }
            if let d = try? JSONSerialization.data(withJSONObject: [v]), let s = String(data: d, encoding: .utf8) {
                return String(s.dropFirst().dropLast())
            }
            return "null"
        }
        let js = "window.\(fn)&&window.\(fn)(\(parts.joined(separator: ",")))"
        DispatchQueue.main.async { [weak self] in self?.web.evaluateJavaScript(js, completionHandler: nil) }
    }

    /// رابط من السيرفر الحقيقي → نفس الصفحة من الملفات المحلية
    static func local(_ u: URL) -> URL {
        guard var c = URLComponents(url: u, resolvingAgainstBaseURL: false) else { return start }
        c.scheme = "basma"; c.host = "app"; c.port = nil
        if c.path.isEmpty || c.path == "/" { c.path = "/index.html" }
        return c.url ?? start
    }

    func openLink(_ link: String) {
        guard !loaded else { navigate(link); return }
        pendingLink = link
    }

    private func navigate(_ link: String) {
        guard !link.isEmpty, let u = URL(string: link) else { return }
        if u.host == Self.host { web.load(URLRequest(url: Self.local(u))) }
        else if u.scheme == "http" || u.scheme == "https" { UIApplication.shared.open(u) }
    }

    // ---------- رسائل الموقع ----------
    func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage) {
        guard let body = m.body as? [String: Any], let a = body["a"] as? String else { return }
        let d = body["d"]
        switch a {
        case "vibrate": AudioServicesPlaySystemSound(kSystemSoundID_Vibrate)
        case "keep": UIApplication.shared.isIdleTimerDisabled = (d as? Bool) ?? false
        case "google": doGoogle()
        case "apple": doApple()
        case "push": doPush()
        case "notify":
            if let o = d as? [String: Any] { localNotify(o["t"] as? String ?? "", o["b"] as? String ?? "") }
        case "log": NSLog("JSLOG %@", (d as? String) ?? "")
        case "open":
            if let s = d as? String, let u = URL(string: s) { UIApplication.shared.open(u) }
        default: break
        }
    }

    // ---------- دخول جوجل ----------
    private func doGoogle() {
        let cid = FirebaseApp.app()?.options.clientID
        guard let clientID = cid, !clientID.isEmpty else { callJS("__gTok", [nil, "إعداد جوجل ناقص بالتطبيق"]); return }
        GIDSignIn.sharedInstance.configuration = GIDConfiguration(clientID: clientID)
        GIDSignIn.sharedInstance.signIn(withPresenting: self) { [weak self] res, err in
            if let err = err {
                let code = (err as NSError).code
                self?.callJS("__gTok", [nil, code == -5 ? "cancel" : err.localizedDescription])
                return
            }
            let tok = res?.user.idToken?.tokenString
            self?.callJS("__gTok", [tok, tok == nil ? "no token" : nil])
        }
    }

    // ---------- دخول آبل ----------
    private func doApple() {
        rawNonce = Self.randomNonce()
        let req = ASAuthorizationAppleIDProvider().createRequest()
        req.requestedScopes = [.fullName, .email]
        req.nonce = Self.sha256(rawNonce)
        let c = ASAuthorizationController(authorizationRequests: [req])
        c.delegate = self
        c.presentationContextProvider = self
        c.performRequests()
    }

    func presentationAnchor(for controller: ASAuthorizationController) -> ASPresentationAnchor {
        return view.window ?? UIWindow()
    }

    func authorizationController(controller: ASAuthorizationController, didCompleteWithAuthorization authorization: ASAuthorization) {
        guard let cred = authorization.credential as? ASAuthorizationAppleIDCredential,
              let t = cred.identityToken, let tok = String(data: t, encoding: .utf8) else {
            callJS("__aTok", [nil, nil, nil, "no token"]); return
        }
        let name = [cred.fullName?.givenName, cred.fullName?.familyName].compactMap { $0 }.joined(separator: " ")
        callJS("__aTok", [tok, rawNonce, name, nil])
    }

    func authorizationController(controller: ASAuthorizationController, didCompleteWithError error: Error) {
        let canceled = (error as NSError).code == ASAuthorizationError.canceled.rawValue
        callJS("__aTok", [nil, nil, nil, canceled ? "cancel" : error.localizedDescription])
    }

    private static func randomNonce(_ length: Int = 32) -> String {
        let chars = Array("0123456789ABCDEFGHIJKLMNOPQRSTUVXYZabcdefghijklmnopqrstuvwxyz-._")
        var bytes = [UInt8](repeating: 0, count: length)
        _ = SecRandomCopyBytes(kSecRandomDefault, length, &bytes)
        return String(bytes.map { chars[Int($0) % chars.count] })
    }

    private static func sha256(_ s: String) -> String {
        SHA256.hash(data: Data(s.utf8)).map { String(format: "%02x", $0) }.joined()
    }

    // ---------- الإشعارات ----------
    private func doPush() {
        guard AppDelegate.hasFirebase else { callJS("__pushTok", [nil, "إعداد Firebase ناقص بالتطبيق"]); return }
        UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound, .badge]) { [weak self] ok, _ in
            guard let self = self else { return }
            if !ok { self.callJS("__pushTok", [nil, "لازم تسمح بالإشعارات من إعدادات الآيفون"]); return }
            DispatchQueue.main.async {
                if self.apnsDone { self.fetchFCM() }
                else { self.apnsWaiting = true; UIApplication.shared.registerForRemoteNotifications() }
            }
        }
    }

    func apnsReady(_ err: String?) {
        apnsDone = (err == nil)
        guard apnsWaiting else { return }
        apnsWaiting = false
        if let e = err { callJS("__pushTok", [nil, e]) } else { fetchFCM() }
    }

    private func fetchFCM() {
        Messaging.messaging().token { [weak self] t, e in
            self?.callJS("__pushTok", [t, t == nil ? (e?.localizedDescription ?? "no token") : nil])
        }
    }

    private func localNotify(_ t: String, _ b: String) {
        let c = UNMutableNotificationContent()
        c.title = t; c.body = b; c.sound = .default
        UNUserNotificationCenter.current().add(UNNotificationRequest(identifier: UUID().uuidString, content: c, trigger: nil))
    }

    // ---------- التنقل ----------
    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let u = action.request.url, let scheme = u.scheme?.lowercased() else { decisionHandler(.allow); return }
        if ["basma", "about", "blob", "data", "javascript"].contains(scheme) { decisionHandler(.allow); return }
        let mainFrame = action.targetFrame?.isMainFrame ?? true
        if u.host == Self.host && mainFrame {
            decisionHandler(.cancel); webView.load(URLRequest(url: Self.local(u))); return
        }
        if mainFrame {
            // أي رابط خارجي (يوتيوب، واتساب، تلگرام…) يفتح برا التطبيق
            decisionHandler(.cancel); UIApplication.shared.open(u); return
        }
        decisionHandler(.allow)
    }

    func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration,
                 for action: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
        if let u = action.request.url {
            if u.host == Self.host { webView.load(URLRequest(url: Self.local(u))) } else { UIApplication.shared.open(u) }
        }
        return nil
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        DispatchQueue.main.asyncAfter(deadline: .now() + 12) { [weak self] in
            self?.web.evaluateJavaScript("[location.href, (document.getElementById('login')||{}).className, (document.getElementById('main')||{}).className, typeof window.BasmaNative, document.readyState].join(' | ')") { r, e in
                NSLog("JSLOG state %@", "\(r ?? e?.localizedDescription ?? "-")")
            }
        }
        if !loaded {
            loaded = true
            if let l = pendingLink { pendingLink = nil; navigate(l) }
        }
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        webView.load(URLRequest(url: Self.start))
    }

    // ---------- نوافذ alert / confirm / prompt ----------
    func webView(_ webView: WKWebView, runJavaScriptAlertPanelWithMessage message: String,
                 initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping () -> Void) {
        let a = UIAlertController(title: nil, message: message, preferredStyle: .alert)
        a.addAction(UIAlertAction(title: "تمام", style: .default) { _ in completionHandler() })
        present(a, animated: true)
    }

    func webView(_ webView: WKWebView, runJavaScriptConfirmPanelWithMessage message: String,
                 initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (Bool) -> Void) {
        let a = UIAlertController(title: nil, message: message, preferredStyle: .alert)
        a.addAction(UIAlertAction(title: "إلغاء", style: .cancel) { _ in completionHandler(false) })
        a.addAction(UIAlertAction(title: "تأكيد", style: .default) { _ in completionHandler(true) })
        present(a, animated: true)
    }

    func webView(_ webView: WKWebView, runJavaScriptTextInputPanelWithPrompt prompt: String, defaultText: String?,
                 initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (String?) -> Void) {
        let a = UIAlertController(title: nil, message: prompt, preferredStyle: .alert)
        a.addTextField { $0.text = defaultText }
        a.addAction(UIAlertAction(title: "إلغاء", style: .cancel) { _ in completionHandler(nil) })
        a.addAction(UIAlertAction(title: "تمام", style: .default) { _ in completionHandler(a.textFields?.first?.text) })
        present(a, animated: true)
    }

    @available(iOS 15.0, *)
    func webView(_ webView: WKWebView, requestMediaCapturePermissionFor origin: WKSecurityOrigin,
                 initiatedByFrame frame: WKFrameInfo, type: WKMediaCaptureType,
                 decisionHandler: @escaping (WKPermissionDecision) -> Void) {
        decisionHandler(.grant)
    }
}
