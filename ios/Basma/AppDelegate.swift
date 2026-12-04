import UIKit
import UserNotifications
import FirebaseCore
import FirebaseMessaging
import GoogleSignIn

/// بداية تطبيق الآيفون: يجهز Firebase والإشعارات ويفتح الشاشة الرئيسية (WebVC)
@main
final class AppDelegate: UIResponder, UIApplicationDelegate, UNUserNotificationCenterDelegate, MessagingDelegate {
    var window: UIWindow?
    static var hasFirebase = false

    func application(_ application: UIApplication,
                     didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        // ملف GoogleService-Info.plist يتحط لاحقاً؛ بدونه التطبيق يشتغل بس بدون إشعارات/دخول جوجل
        if Bundle.main.path(forResource: "GoogleService-Info", ofType: "plist") != nil {
            FirebaseApp.configure()
            AppDelegate.hasFirebase = true
            Messaging.messaging().delegate = self
        }
        UNUserNotificationCenter.current().delegate = self

        Updater.applyPending()

        let vc = WebVC()
        if let r = launchOptions?[.remoteNotification] as? [AnyHashable: Any], let l = r["link"] as? String { vc.pendingLink = l }
        window = UIWindow(frame: UIScreen.main.bounds)
        window?.backgroundColor = UIColor(named: "LaunchBg")
        window?.rootViewController = vc
        window?.makeKeyAndVisible()

        // إذا الطالب سامح بالإشعارات من قبل: نسجّل حتى يتجدد مفتاح الجهاز
        UNUserNotificationCenter.current().getNotificationSettings { s in
            if s.authorizationStatus == .authorized {
                DispatchQueue.main.async { application.registerForRemoteNotifications() }
            }
        }
        Updater.checkInBackground()
        return true
    }

    func application(_ app: UIApplication, open url: URL,
                     options: [UIApplication.OpenURLOptionsKey: Any] = [:]) -> Bool {
        return GIDSignIn.sharedInstance.handle(url)
    }

    // ---------- الإشعارات ----------
    func application(_ application: UIApplication, didRegisterForRemoteNotificationsWithDeviceToken deviceToken: Data) {
        if AppDelegate.hasFirebase { Messaging.messaging().apnsToken = deviceToken }
        WebVC.shared?.apnsReady(nil)
    }

    func application(_ application: UIApplication, didFailToRegisterForRemoteNotificationsWithError error: Error) {
        WebVC.shared?.apnsReady(error.localizedDescription)
    }

    // إشعار وصل والتطبيق مفتوح: نعرضه فوق
    func userNotificationCenter(_ center: UNUserNotificationCenter, willPresent notification: UNNotification,
                                withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void) {
        if #available(iOS 14.0, *) { completionHandler([.banner, .list, .sound]) } else { completionHandler([.alert, .sound]) }
    }

    // الطالب داس على الإشعار
    func userNotificationCenter(_ center: UNUserNotificationCenter, didReceive response: UNNotificationResponse,
                                withCompletionHandler completionHandler: @escaping () -> Void) {
        let link = response.notification.request.content.userInfo["link"] as? String ?? ""
        WebVC.shared?.openLink(link)
        completionHandler()
    }

    func messaging(_ messaging: Messaging, didReceiveRegistrationToken fcmToken: String?) {
        if let t = fcmToken { UserDefaults.standard.set(t, forKey: "fcm") }
    }
}
