package app.basma;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;

/** 311: بعد ما ينطفي الجوال ويشتغل (أو يتحدث التطبيق) يرجع يضبط منبّه أستاذ بصمة */
public class BootReceiver extends BroadcastReceiver {
    @Override public void onReceive(Context c, Intent i) {
        try {
            SharedPreferences p = c.getSharedPreferences("basma", Context.MODE_PRIVATE);
            long at = p.getLong("wakeAt", 0);
            if (at <= 0) return;
            long d = at - System.currentTimeMillis();
            if (d < -30 * 60000L) { p.edit().remove("wakeAt").apply(); return; }
            RemindReceiver.schedule(c, RemindReceiver.WAKE_ID, p.getString("wakeT", "⏰ أستاذ بصمة"), p.getString("wakeB", "يلا اكعد حبيبي اكعد!"), Math.max(1000, d));
        } catch (Exception ignored) {}
    }
}
