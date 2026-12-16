package app.basma;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.os.SystemClock;

/** تذكير محلي بعد مدة (مثلاً: «الوقت المفتوح» بعد ساعة) — يشتغل حتى لو التطبيق مسكّر */
public class RemindReceiver extends BroadcastReceiver {
    @Override public void onReceive(Context c, Intent i) {
        PushService.show(c, i.getStringExtra("t"), i.getStringExtra("b"), null, "remind" + i.getIntExtra("id", 0));
    }
    private static PendingIntent pi(Context c, int id, String t, String b) {
        Intent i = new Intent(c, RemindReceiver.class).putExtra("t", t).putExtra("b", b).putExtra("id", id);
        int fl = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 23 ? PendingIntent.FLAG_IMMUTABLE : 0);
        return PendingIntent.getBroadcast(c, 7000 + id, i, fl);
    }
    static void schedule(Context c, int id, String t, String b, long delayMs) {
        try {
            AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
            long at = SystemClock.elapsedRealtime() + Math.max(1000, delayMs);
            if (Build.VERSION.SDK_INT >= 23) am.setAndAllowWhileIdle(AlarmManager.ELAPSED_REALTIME_WAKEUP, at, pi(c, id, t, b));
            else am.set(AlarmManager.ELAPSED_REALTIME_WAKEUP, at, pi(c, id, t, b));
        } catch (Exception ignored) {}
    }
    static void cancel(Context c, int id) {
        try { ((AlarmManager) c.getSystemService(Context.ALARM_SERVICE)).cancel(pi(c, id, "", "")); } catch (Exception ignored) {}
    }
}
