package app.basma;

import android.annotation.SuppressLint;
import android.content.Context;
import android.content.Intent;
import android.print.PrintAttributes;
import android.print.PrintDocumentAdapter;
import android.print.PrintManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import java.util.Locale;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.view.View;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.contract.ActivityResultContracts;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import androidx.activity.OnBackPressedCallback;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.content.ContextCompat;
import androidx.credentials.CredentialManager;
import androidx.credentials.CredentialManagerCallback;
import androidx.credentials.CustomCredential;
import androidx.credentials.GetCredentialRequest;
import androidx.credentials.GetCredentialResponse;
import androidx.credentials.exceptions.GetCredentialCancellationException;
import androidx.credentials.exceptions.GetCredentialException;

import com.google.android.libraries.identity.googleid.GetSignInWithGoogleOption;
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential;

import java.io.File;
import java.io.FileInputStream;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;

/**
 * بصمة — تطبيق أندرويد حقيقي.
 * كل ملفات بصمة مخزونة داخل التطبيق (assets/www) وتنفتح فوراً بدون نت.
 * التحديثات تنزل بهدوء بالخلفية (Updater) وتنطبق فوراً أول ما تجهز (إذا الطالب مو بنص جلسة)، وإلا بالفتح الجاي.
 * الحسابات والمتصدرين من Firebase مثل أي تطبيق.
 */
public class MainActivity extends AppCompatActivity {

    static final String HOST = "lucky-firefly-19aa.hgjmjdhb.workers.dev";
    static final String HOME = "https://" + HOST + "/index.html";
    private WebView web;
    // ---- اختيار صورة من الاستوديو (input type=file) ----
    private ValueCallback<Uri[]> fileCb;
    private final ActivityResultLauncher<Intent> pickLauncher = registerForActivityResult(new ActivityResultContracts.StartActivityForResult(), r -> {
        if (fileCb == null) return;
        Uri[] res = null;
        try { res = WebChromeClient.FileChooserParams.parseResult(r.getResultCode(), r.getData()); } catch (Exception ignored) {}
        fileCb.onReceiveValue(res); fileCb = null;
    });
    // ---- القراءة بالصوت (الأستاذ بقسم الأدب) ----
    private TextToSpeech tts;
    private volatile boolean ttsReady = false;
    private String[] ttsPending = null;

    private void ttsInit() {
        if (tts != null) return;
        tts = new TextToSpeech(this, st -> {
            if (st == TextToSpeech.SUCCESS) {
                int r = tts.setLanguage(new Locale("ar"));
                ttsReady = r != TextToSpeech.LANG_MISSING_DATA && r != TextToSpeech.LANG_NOT_SUPPORTED;
            }
            String[] p = ttsPending; ttsPending = null;
            if (p != null) runOnUiThread(() -> ttsSpeak(p[0], p[1], p[2]));
        });
        tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
            @Override public void onStart(String id) { ttsEv(id, "start"); }
            @Override public void onDone(String id) { ttsEv(id, "done"); }
            @Override public void onError(String id) { ttsEv(id, "err"); }
            @Override public void onStop(String id, boolean interrupted) { ttsEv(id, "done"); }
        });
    }
    private void ttsEv(String id, String ev) {
        final String safe = id == null ? "0" : id.replaceAll("[^0-9]", "");
        runOnUiThread(() -> { if (web != null) web.evaluateJavascript("window.__ttsEv&&window.__ttsEv('" + safe + "','" + ev + "')", null); });
    }
    private void ttsSpeak(String id, String text, String rate) { ttsSpeakLang(id, text, rate, "ar"); }
    /** يحچي بلغة معيّنة (ar أو en) — الإنكليزي بصوت إنكليزي حتى يطلع اللفظ صحيح */
    private void ttsSpeakLang(String id, String text, String rate, String lang) {
        if (tts == null) { ttsPending = new String[]{id, text, rate}; ttsInit(); return; }
        if (!ttsReady) { ttsEv(id, "err"); return; }
        try { int r = tts.setLanguage("en".equals(lang) ? Locale.US : new Locale("ar")); if ("en".equals(lang) && (r == TextToSpeech.LANG_MISSING_DATA || r == TextToSpeech.LANG_NOT_SUPPORTED)) tts.setLanguage(Locale.UK); } catch (Exception ignored) {}
        try { tts.setSpeechRate(Math.max(0.5f, Math.min(2f, Float.parseFloat(rate) * 0.95f))); } catch (Exception ignored) {}
        tts.speak(text, TextToSpeech.QUEUE_FLUSH, new Bundle(), id);
    }

    static final Map<String, String> MIME = new HashMap<>();
    static {
        MIME.put("html", "text/html"); MIME.put("js", "application/javascript"); MIME.put("css", "text/css");
        MIME.put("json", "application/json"); MIME.put("png", "image/png"); MIME.put("jpg", "image/jpeg");
        MIME.put("jpeg", "image/jpeg"); MIME.put("svg", "image/svg+xml"); MIME.put("webp", "image/webp");
        MIME.put("mp3", "audio/mpeg"); MIME.put("ogg", "audio/ogg"); MIME.put("wav", "audio/wav");
        MIME.put("mp4", "video/mp4"); MIME.put("woff2", "font/woff2"); MIME.put("ico", "image/x-icon");
    }

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        getWindow().setFlags(WindowManager.LayoutParams.FLAG_HARDWARE_ACCELERATED, WindowManager.LayoutParams.FLAG_HARDWARE_ACCELERATED);
        Updater.resetIfNewApk(this);
        Updater.applyPending(this);
        openedAt = android.os.SystemClock.elapsedRealtime();

        web = new WebView(this);
        web.setBackgroundColor(Color.BLACK);
        web.setLayerType(View.LAYER_TYPE_HARDWARE, null);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        if (android.os.Build.VERSION.SDK_INT >= 26) web.setRendererPriorityPolicy(WebView.RENDERER_PRIORITY_IMPORTANT, true);
        // أندرويد 15+ يرسم التطبيق تحت شريط الحالة والأزرار (edge-to-edge)، فنحط مسافة بقدّها حتى ما تنغطى الصفحة
        android.widget.FrameLayout root = new android.widget.FrameLayout(this);
        root.setBackgroundColor(Color.BLACK);
        root.addView(web, new android.widget.FrameLayout.LayoutParams(-1, -1));
        setContentView(root);
        if (android.os.Build.VERSION.SDK_INT >= 35) {
            androidx.core.view.ViewCompat.setOnApplyWindowInsetsListener(root, (v, ins) -> {
                int m = androidx.core.view.WindowInsetsCompat.Type.systemBars() | androidx.core.view.WindowInsetsCompat.Type.displayCutout() | androidx.core.view.WindowInsetsCompat.Type.ime();
                androidx.core.graphics.Insets b = ins.getInsets(m);
                v.setPadding(b.left, b.top, b.right, b.bottom);
                return androidx.core.view.WindowInsetsCompat.CONSUMED;
            });
        }

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setSupportZoom(false);
        s.setOffscreenPreRaster(true);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        s.setUserAgentString(s.getUserAgentString() + " BasmaApp/10");

        web.addJavascriptInterface(new Bridge(), "BasmaNative");
        ttsInit();

        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (!HOST.equals(u.getHost()) || !"GET".equals(r.getMethod())) return null;
                return local(u.getPath());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                String host = u.getHost() == null ? "" : u.getHost();
                if (host.equals(HOST) || host.endsWith("firebaseapp.com") || host.endsWith("googleapis.com")) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) {}
                return true;
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override public void onPermissionRequest(PermissionRequest req) { runOnUiThread(() -> req.grant(req.getResources())); }
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (fileCb != null) { try { fileCb.onReceiveValue(null); } catch (Exception ignored) {} }
                fileCb = cb;
                Intent i;
                try { i = p.createIntent(); i.addCategory(Intent.CATEGORY_OPENABLE); }
                catch (Exception e) { i = new Intent(Intent.ACTION_GET_CONTENT); i.setType("image/*"); i.addCategory(Intent.CATEGORY_OPENABLE); }
                try { pickLauncher.launch(Intent.createChooser(i, "اختار صورة")); return true; }
                catch (Exception e) { fileCb = null; try { cb.onReceiveValue(null); } catch (Exception ignored) {} return false; }
            }
        });

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override public void handleOnBackPressed() {
                web.evaluateJavascript("(function(){try{if(window.bsmBack&&window.bsmBack())return 1;if(history.state){history.back();return 1}}catch(e){}return 0})()", res -> {
                    if (!"1".equals(res)) { String u = web.getUrl(); boolean inApp = u != null && u.contains(HOST); if (!inApp && web.canGoBack()) web.goBack(); else moveTaskToBack(true); }
                });
            }
        });

        String lk = getIntent() != null ? getIntent().getStringExtra("link") : null;
        if (lk != null && lk.startsWith("https://" + HOST)) web.loadUrl(lk);
        else if (saved != null) web.restoreState(saved); else web.loadUrl(HOME);
        handleWake(getIntent());
        checkUpdate();
    }

    long openedAt, lastCheck;

    void checkUpdate() {
        lastCheck = android.os.SystemClock.elapsedRealtime();
        Updater.checkInBackground(this, this::updateReady);
    }

    /** التحديث جاهز: نسأل الصفحة (window.__basmaUpd) إذا تطبقه هسة؛ الصفحات القديمة ما بيها هالدالة، فنطبقه إذا التطبيق توه منفتح */
    void updateReady() {
        runOnUiThread(() -> {
            if (web == null) return;
            web.evaluateJavascript("(function(){try{return window.__basmaUpd?(window.__basmaUpd()?1:2):0}catch(e){return 0}})()", r -> {
                if ("0".equals(r) && android.os.SystemClock.elapsedRealtime() - openedAt < 25000) applyUpdateNow();
            });
        });
    }

    void applyUpdateNow() {
        if (!Updater.hasPending(this)) return;
        Updater.applyPending(this);
        if (web != null) web.reload();
    }

    /** يقرأ الملف من التحديث المنزّل أولاً، وإذا ما موجود من الملفات المخزونة داخل التطبيق */
    WebResourceResponse local(String path) {
        if (path == null || path.equals("/") || path.isEmpty()) path = "/index.html";
        String rel = path.substring(1);
        if (rel.contains("..")) return null;
        try {
            InputStream in;
            File f = new File(Updater.liveDir(this), rel);
            if (f.isFile()) in = new FileInputStream(f);
            else in = getAssets().open("www/" + rel);
            String ext = rel.contains(".") ? rel.substring(rel.lastIndexOf('.') + 1).toLowerCase() : "";
            String mime = MIME.containsKey(ext) ? MIME.get(ext) : "application/octet-stream";
            WebResourceResponse res = new WebResourceResponse(mime, "UTF-8", in);
            Map<String, String> h = new HashMap<>();
            h.put("Access-Control-Allow-Origin", "*");
            h.put("Cache-Control", "no-cache");
            res.setResponseHeaders(h);
            return res;
        } catch (Exception e) {
            return null; // ملف مو موجود محلياً → يجيبه من النت
        }
    }

    static final int RQ_NOTIF = 77;

    void pushResult(String tok, String err) {
        String js = "window.__pushTok&&window.__pushTok(" + (tok == null ? "null" : org.json.JSONObject.quote(tok)) + "," + (err == null ? "null" : org.json.JSONObject.quote(err)) + ")";
        runOnUiThread(() -> web.evaluateJavascript(js, null));
    }

    void doPush() {
        if (android.os.Build.VERSION.SDK_INT >= 33 && checkSelfPermission(android.Manifest.permission.POST_NOTIFICATIONS) != android.content.pm.PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{android.Manifest.permission.POST_NOTIFICATIONS}, RQ_NOTIF);
            return;
        }
        fetchToken();
    }

    void fetchToken() {
        try {
            if (com.google.firebase.FirebaseApp.getApps(this).isEmpty()) { pushResult(null, "Firebase مو مضاف بالتطبيق بعد"); return; }
            PushService.channel(this);
            com.google.firebase.messaging.FirebaseMessaging.getInstance().getToken()
                .addOnSuccessListener(t -> pushResult(t, null))
                .addOnFailureListener(e -> pushResult(null, String.valueOf(e.getMessage())));
        } catch (Exception e) { pushResult(null, String.valueOf(e.getMessage())); }
    }

    // ---------- التعرف على الصوت (القسم بالصوت) ----------
    static final int RQ_MIC = 7302;
    android.speech.SpeechRecognizer sr;

    void sttEv(String ev, String txt) {
        runOnUiThread(() -> { if (web != null) web.evaluateJavascript("window.__basmaSTT&&window.__basmaSTT(" + org.json.JSONObject.quote(ev) + "," + org.json.JSONObject.quote(txt == null ? "" : txt) + ")", null); });
    }

    void sttStart() {
        if (checkSelfPermission(android.Manifest.permission.RECORD_AUDIO) != android.content.pm.PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{android.Manifest.permission.RECORD_AUDIO}, RQ_MIC);
            return;
        }
        if (!android.speech.SpeechRecognizer.isRecognitionAvailable(this)) { sttEv("error", "unavailable"); return; }
        try { if (sr != null) sr.destroy(); } catch (Exception ignored) {}
        sr = android.speech.SpeechRecognizer.createSpeechRecognizer(this);
        sr.setRecognitionListener(new android.speech.RecognitionListener() {
            String join(Bundle b) {
                java.util.ArrayList<String> l = b == null ? null : b.getStringArrayList(android.speech.SpeechRecognizer.RESULTS_RECOGNITION);
                return l == null ? "" : android.text.TextUtils.join(" | ", l);
            }
            @Override public void onReadyForSpeech(Bundle b) { sttEv("start", ""); }
            @Override public void onBeginningOfSpeech() {}
            @Override public void onRmsChanged(float v) {}
            @Override public void onBufferReceived(byte[] b) {}
            @Override public void onEndOfSpeech() {}
            @Override public void onError(int e) {
                String c = e == android.speech.SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS ? "denied"
                        : (e == android.speech.SpeechRecognizer.ERROR_NETWORK || e == android.speech.SpeechRecognizer.ERROR_NETWORK_TIMEOUT) ? "network"
                        : e == android.speech.SpeechRecognizer.ERROR_AUDIO ? "audio-capture" : "no-match";
                sttEv("error", c);
            }
            @Override public void onResults(Bundle b) { sttEv("result", join(b)); sttEv("end", ""); }
            @Override public void onPartialResults(Bundle b) { String s = join(b); if (!s.isEmpty()) sttEv("partial", s); }
            @Override public void onEvent(int t, Bundle b) {}
        });
        Intent i = new Intent(android.speech.RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        i.putExtra(android.speech.RecognizerIntent.EXTRA_LANGUAGE_MODEL, android.speech.RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        i.putExtra(android.speech.RecognizerIntent.EXTRA_LANGUAGE, "ar-IQ");
        i.putExtra(android.speech.RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
        i.putExtra(android.speech.RecognizerIntent.EXTRA_MAX_RESULTS, 3);
        try { sr.startListening(i); } catch (Exception e) { sttEv("error", "audio-capture"); }
    }

    void sttStop() { try { if (sr != null) { sr.cancel(); sr.destroy(); sr = null; } } catch (Exception ignored) {} }

    @Override public void onRequestPermissionsResult(int rq, String[] p, int[] g) {
        super.onRequestPermissionsResult(rq, p, g);
        if (rq == RQ_MIC) { if (g.length > 0 && g[0] == android.content.pm.PackageManager.PERMISSION_GRANTED) sttStart(); else sttEv("error", "denied"); return; }
        if (rq == RQ_NOTIF) { if (g.length > 0 && g[0] == android.content.pm.PackageManager.PERMISSION_GRANTED) fetchToken(); else pushResult(null, "denied"); }
    }

    private boolean wakePending = false;
    private int savedVol = -1;
    /** منبّه أستاذ بصمة: يطلع فوك قفل الشاشة ويشغّل الشاشة */
    private void applyWake(boolean on) {
        try {
            if (android.os.Build.VERSION.SDK_INT >= 27) { setShowWhenLocked(on); setTurnScreenOn(on); }
            else if (on) getWindow().addFlags(WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED | WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON);
            else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED | WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON);
            if (on) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        } catch (Exception ignored) {}
    }
    private void handleWake(Intent it) {
        if (it == null || !it.getBooleanExtra("wake", false)) return;
        it.removeExtra("wake");
        applyWake(true);
        wakePending = true;
        web.postDelayed(this::fireWake, 1200);
    }
    private void fireWake() {
        if (!wakePending) return;
        web.evaluateJavascript("(function(){try{if(window.bsmAlarmWake){window.bsmAlarmWake(false);return 1}}catch(e){}return 0})()", r -> {
            if ("1".equals(r)) wakePending = false; else web.postDelayed(this::fireWake, 800);
        });
    }
    private void loud(boolean on) {
        try {
            android.media.AudioManager am = (android.media.AudioManager) getSystemService(Context.AUDIO_SERVICE);
            int st = android.media.AudioManager.STREAM_MUSIC, mx = am.getStreamMaxVolume(st);
            if (on) { if (savedVol < 0) savedVol = am.getStreamVolume(st); am.setStreamVolume(st, Math.max(savedVol, (int) Math.round(mx * 0.85)), 0); }
            else if (savedVol >= 0) { am.setStreamVolume(st, savedVol, 0); savedVol = -1; }
        } catch (Exception ignored) {}
    }

    @Override protected void onNewIntent(Intent it) {
        super.onNewIntent(it);
        setIntent(it);
        handleWake(it);
        String link = it.getStringExtra("link");
        if (link != null && link.startsWith("https://" + HOST)) web.loadUrl(link);
    }

    void gResult(String tok, String err) {
        String js = "window.__gTok&&window.__gTok(" + (tok == null ? "null" : org.json.JSONObject.quote(tok)) + "," + (err == null ? "null" : org.json.JSONObject.quote(err)) + ")";
        runOnUiThread(() -> web.evaluateJavascript(js, null));
    }

    void doGoogle() {
        String cid = getString(R.string.web_client_id);
        if (cid.startsWith("PASTE")) { gResult(null, "معرّف جوجل مو مضاف بالتطبيق بعد"); return; }
        GetSignInWithGoogleOption opt = new GetSignInWithGoogleOption.Builder(cid).build();
        GetCredentialRequest req = new GetCredentialRequest.Builder().addCredentialOption(opt).build();
        CredentialManager.create(this).getCredentialAsync(this, req, null, ContextCompat.getMainExecutor(this),
            new CredentialManagerCallback<GetCredentialResponse, GetCredentialException>() {
                @Override public void onResult(GetCredentialResponse r) {
                    try {
                        if (r.getCredential() instanceof CustomCredential && GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_CREDENTIAL.equals(r.getCredential().getType())) {
                            gResult(GoogleIdTokenCredential.createFrom(((CustomCredential) r.getCredential()).getData()).getIdToken(), null);
                        } else gResult(null, "نوع حساب غير مدعوم");
                    } catch (Exception e) { gResult(null, String.valueOf(e.getMessage())); }
                }
                @Override public void onError(GetCredentialException e) {
                    // لما بصمة التطبيق مو مسجلة بـ Firebase/Google، جوجل يرجّعها كـ «إلغاء» بس رسالتها بيها رقم مثل [16]
                    String m = String.valueOf(e.getMessage());
                    boolean realCancel = e instanceof GetCredentialCancellationException && !m.contains("[");
                    gResult(null, realCancel ? "cancel" : (e.getClass().getSimpleName() + ": " + m));
                }
            });
    }

    @Override protected void onSaveInstanceState(Bundle out) { super.onSaveInstanceState(out); web.saveState(out); }
    @Override protected void onResume() {
        super.onResume(); web.onResume();
        // نفحص التحديثات كل ما يرجع للتطبيق (مو أكثر من مرة كل 10 دقايق)
        if (android.os.SystemClock.elapsedRealtime() - lastCheck > 60 * 1000L) checkUpdate();
        updH.removeCallbacks(updTick); updH.postDelayed(updTick, 3 * 60 * 1000L);
    }
    @Override protected void onPause() { updH.removeCallbacks(updTick); web.onPause(); super.onPause(); }
    /* وهو فاتح التطبيق: نفحص التحديثات كل 3 دقايق */
    final android.os.Handler updH = new android.os.Handler(android.os.Looper.getMainLooper());
    final Runnable updTick = new Runnable() { @Override public void run() { checkUpdate(); updH.postDelayed(this, 3 * 60 * 1000L); } };

    @Override
    protected void onDestroy() {
        sttStop();
        if (tts != null) { tts.stop(); tts.shutdown(); }
        super.onDestroy();
    }

    class Bridge {
        @JavascriptInterface public boolean isNative() { return true; }
        /** v305: يگدر يفتح الاستوديو حتى الطالب يختار صورة */
        @JavascriptInterface public boolean hasPicker() { return true; }
        /** القسم بالصوت: يطلب إذن المايكروفون (نافذة أندرويد) ويسمع بالعربي، والنتائج ترجع لـ window.__basmaSTT */
        @JavascriptInterface public void sttListen() { runOnUiThread(MainActivity.this::sttStart); }
        @JavascriptInterface public void sttStop() { runOnUiThread(MainActivity.this::sttStop); }
        /** التحديث الفوري: الصفحة تسأل إذا أكو تحديث جاهز، وتطلب تطبيقه (يعيد تحميل الصفحة) */
        @JavascriptInterface public boolean hasUpdate() { return Updater.hasPending(MainActivity.this); }
        @JavascriptInterface public void applyUpdate() { runOnUiThread(MainActivity.this::applyUpdateNow); }
        @JavascriptInterface public void checkUpdate() { runOnUiThread(() -> { if (android.os.SystemClock.elapsedRealtime() - lastCheck > 45 * 1000L) MainActivity.this.checkUpdate(); }); }
        @JavascriptInterface public String version() { return "10.0 · " + Updater.currentVersion(MainActivity.this); }
        @JavascriptInterface public void vibrate(int ms) {
            Vibrator v = (Vibrator) getSystemService(VIBRATOR_SERVICE);
            if (v == null) return;
            if (android.os.Build.VERSION.SDK_INT >= 26) v.vibrate(VibrationEffect.createOneShot(ms, VibrationEffect.DEFAULT_AMPLITUDE));
            else v.vibrate(ms);
        }
        @JavascriptInterface public void notifyLocal(String t, String b) { PushService.show(MainActivity.this, t, b, null, "local"); }
        /** تذكير بعد مدة حتى لو التطبيق مسكّر (للوقت المفتوح) */
        @JavascriptInterface public void scheduleNotify(int id, String t, String b, double delayMs) { RemindReceiver.schedule(MainActivity.this, id, t, b, (long) delayMs); }
        @JavascriptInterface public void cancelNotify(int id) { RemindReceiver.cancel(MainActivity.this, id); }
        /** إشعار المؤقت الثابت بعدّاد يمشي */
        @JavascriptInterface public void liveShow(String t, String b, double when, boolean down) { LiveTimer.show(MainActivity.this, t, b, (long) when, down); }
        @JavascriptInterface public void liveHide() { LiveTimer.hide(MainActivity.this); }
        /** الإشعارات: يطلب الإذن ويرجّع توكن FCM للموقع عبر window.__pushTok */
        @JavascriptInterface public void requestPush() { runOnUiThread(MainActivity.this::doPush); }
        /** تسجيل الدخول بجوجل الأصلي: يطلع نافذة اختيار الحساب، ويرجع التوكن للموقع */
        @JavascriptInterface public void googleSignIn() { runOnUiThread(MainActivity.this::doGoogle); }
        @JavascriptInterface public void keepScreenOn(boolean on) { runOnUiThread(() -> web.setKeepScreenOn(on)); }
        /** منبّه أستاذ بصمة */
        @JavascriptInterface public void wakeDone() { runOnUiThread(() -> { applyWake(false); loud(false); }); }
        @JavascriptInterface public void alarmLoud(boolean on) { runOnUiThread(() -> loud(on)); }
        @JavascriptInterface public void setWakePlan(String days, String hm) { try { getSharedPreferences("basma", MODE_PRIVATE).edit().putString("wakeDays", days == null ? "" : days).putString("wakeHM", hm == null ? "" : hm).apply(); } catch (Exception ignored) {} }
        @JavascriptInterface public boolean canExact() { return RemindReceiver.canExact(MainActivity.this); }
        @JavascriptInterface public void openExactSettings() { runOnUiThread(() -> {
            try { if (android.os.Build.VERSION.SDK_INT >= 31) { startActivity(new Intent(android.provider.Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM, android.net.Uri.parse("package:" + getPackageName()))); return; } } catch (Exception ignored) {}
            try { startActivity(new Intent(android.provider.Settings.ACTION_APPLICATION_DETAILS_SETTINGS, android.net.Uri.parse("package:" + getPackageName()))); } catch (Exception ignored) {}
        }); }
        @JavascriptInterface public boolean canFullScreen() {
            try { if (android.os.Build.VERSION.SDK_INT >= 34) return ((android.app.NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE)).canUseFullScreenIntent(); } catch (Exception ignored) {}
            return true;
        }
        @JavascriptInterface public void openFullScreenSettings() { runOnUiThread(() -> {
            try { if (android.os.Build.VERSION.SDK_INT >= 34) { startActivity(new Intent(android.provider.Settings.ACTION_MANAGE_APP_USE_FULL_SCREEN_INTENT, Uri.parse("package:" + getPackageName()))); return; } } catch (Exception ignored) {}
            try { startActivity(new Intent(android.provider.Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + getPackageName()))); } catch (Exception ignored) {}
        }); }
        /** يقرا النص بصوت عربي من محرك الموبايل، ويبلّغ الموقع عبر window.__ttsEv(id, "start"|"done"|"err") */
        @JavascriptInterface public void speak(String id, String text, String rate) { runOnUiThread(() -> ttsSpeak(id, text, rate)); }
        @JavascriptInterface public void speakLang(String id, String text, String lang, String rate) { runOnUiThread(() -> ttsSpeakLang(id, text, rate, lang)); }
        @JavascriptInterface public void stopSpeak() { runOnUiThread(() -> { if (tts != null) tts.stop(); }); }
        @JavascriptInterface public boolean ttsOk() { return ttsReady; }
        /** يطبع الصفحة الحالية (حسب ستايل الطباعة) — منها «حفظ بصيغة PDF» */
        @JavascriptInterface public void printPage(String title) {
            runOnUiThread(() -> {
                try {
                    PrintManager pm = (PrintManager) getSystemService(Context.PRINT_SERVICE);
                    String name = (title == null || title.isEmpty()) ? "Basma" : title;
                    PrintDocumentAdapter ad = web.createPrintDocumentAdapter(name);
                    pm.print(name, ad, new PrintAttributes.Builder().setMediaSize(PrintAttributes.MediaSize.ISO_A4).build());
                } catch (Exception ignored) {}
            });
        }
        /** يفتح رابط بالمتصفح الخارجي */
        @JavascriptInterface public void openUrl(String url) {
            runOnUiThread(() -> { try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (Exception ignored) {} });
        }
    }
}
