package app.basma;

import android.content.Context;

import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.Iterator;

/**
 * التحديث الصامت: يقارن files.json بالسيرفر ويا النسخة المحلية،
 * ينزّل بس الملفات اللي تغيّرت لمجلد مؤقت، وأول ما يجهز يبلّغ التطبيق (onReady)
 * حتى ينطبق فوراً — وإذا ما انطبق، ينطبق بالفتح الجاي.
 */
public class Updater {
    static final String BASE = "https://" + MainActivity.HOST + "/";

    static File liveDir(Context c) { return new File(c.getFilesDir(), "www"); }
    static File pendDir(Context c) { return new File(c.getFilesDir(), "www_next"); }

    static String currentVersion(Context c) {
        try { return readJson(c, liveDir(c)).optString("v", "?"); } catch (Exception e) { return "?"; }
    }

    /** يقرأ files.json: من التحديث إذا موجود، وإلا من الملفات المخزونة */
    static JSONObject readJson(Context c, File dir) throws Exception {
        File f = new File(dir, "files.json");
        InputStream in = f.isFile() ? new java.io.FileInputStream(f) : c.getAssets().open("www/files.json");
        return new JSONObject(new String(readAll(in), "UTF-8"));
    }

    /** بالفتح: إذا أكو تحديث جاهز، ننقل ملفاته فوق الملفات الحية */
    static void applyPending(Context c) {
        File p = pendDir(c), ready = new File(p, ".ready");
        if (!ready.isFile()) return;
        try { copyTree(p, liveDir(c)); } catch (Exception ignored) {}
        deleteTree(p);
    }

    static boolean hasPending(Context c) { return new File(pendDir(c), ".ready").isFile(); }

    static final java.util.concurrent.atomic.AtomicBoolean busy = new java.util.concurrent.atomic.AtomicBoolean(false);

    /** إذا نزلت نسخة جديدة من التطبيق (من Google Play)، نمسح التحديثات القديمة حتى ما تغطي على ملفاتها الأحدث */
    static void resetIfNewApk(Context c) {
        try {
            long t = c.getPackageManager().getPackageInfo(c.getPackageName(), 0).lastUpdateTime;
            android.content.SharedPreferences sp = c.getSharedPreferences("basma_upd", Context.MODE_PRIVATE);
            if (sp.getLong("apk", 0) != t) {
                deleteTree(liveDir(c)); deleteTree(pendDir(c));
                sp.edit().putLong("apk", t).apply();
            }
        } catch (Exception ignored) {}
    }

    static void checkInBackground(Context c, Runnable onReady) {
        final Context app = c.getApplicationContext();
        if (hasPending(app)) { if (onReady != null) onReady.run(); return; }
        if (!busy.compareAndSet(false, true)) return;
        new Thread(() -> {
            boolean ok = false;
            try {
                JSONObject remote = new JSONObject(new String(get(BASE + "files.json?t=" + System.currentTimeMillis()), "UTF-8"));
                JSONObject local = readJson(app, liveDir(app));
                if (remote.optString("v").equals(local.optString("v"))) return;
                // ما ننزّل نسخة أقدم من اللي عندنا (مثلاً إذا الموقع بعده ما انرفع والتطبيق جايب ملفات أحدث)
                int lr = local.optInt("rel", 0), rr = remote.optInt("rel", 0);
                if (lr > 0 && rr < lr) return;
                JSONObject rf = remote.getJSONObject("files"), lf = local.optJSONObject("files");
                File p = pendDir(app); deleteTree(p); p.mkdirs();
                Iterator<String> it = rf.keys();
                while (it.hasNext()) {
                    String k = it.next();
                    if (lf != null && rf.getString(k).equals(lf.optString(k))) continue;
                    byte[] b = get(BASE + k.replace(" ", "%20") + "?v=" + rf.getString(k));
                    File out = new File(p, k); out.getParentFile().mkdirs();
                    try (FileOutputStream o = new FileOutputStream(out)) { o.write(b); }
                }
                try (FileOutputStream o = new FileOutputStream(new File(p, "files.json"))) { o.write(remote.toString().getBytes("UTF-8")); }
                new File(p, ".ready").createNewFile();
                ok = true;
            } catch (Exception ignored) { /* بدون نت أو خطأ: نجرب بالمرة الجاية */ }
            finally { busy.set(false); }
            if (ok && onReady != null) onReady.run();
        }).start();
    }

    static byte[] get(String u) throws Exception {
        HttpURLConnection c = (HttpURLConnection) new URL(u).openConnection();
        c.setConnectTimeout(10000); c.setReadTimeout(30000); c.setUseCaches(false);
        if (c.getResponseCode() != 200) throw new Exception("HTTP " + c.getResponseCode());
        try (InputStream in = c.getInputStream()) { return readAll(in); }
    }

    static byte[] readAll(InputStream in) throws Exception {
        ByteArrayOutputStream o = new ByteArrayOutputStream(); byte[] buf = new byte[16384]; int n;
        while ((n = in.read(buf)) > 0) o.write(buf, 0, n); in.close(); return o.toByteArray();
    }

    static void copyTree(File src, File dst) throws Exception {
        File[] fs = src.listFiles(); if (fs == null) return; dst.mkdirs();
        for (File f : fs) {
            if (f.getName().equals(".ready")) continue;
            File d = new File(dst, f.getName());
            if (f.isDirectory()) copyTree(f, d);
            else { d.getParentFile().mkdirs(); try (InputStream in = new java.io.FileInputStream(f); FileOutputStream o = new FileOutputStream(d)) { byte[] b = readAll(in); o.write(b); } }
        }
    }

    static void deleteTree(File f) {
        File[] fs = f.listFiles(); if (fs != null) for (File x : fs) deleteTree(x); f.delete();
    }
}
