package app.basma;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.os.SystemClock;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.Notification;
import android.media.AudioAttributes;
import android.media.RingtoneManager;
import android.net.Uri;
import androidx.core.app.NotificationCompat;

/** تذكير محلي بعد مدة (مثلاً: «الوقت المفتوح» بعد ساعة) — يشتغل حتى لو التطبيق مسكّر */
public class RemindReceiver extends BroadcastReceiver {
    static final String CH = "basma_alarm";
    static final int WAKE_ID = 95;
    /** منبّه بصوت قوي (صوت المنبّه) يتكرر لحد ما الطالب يفتح الإشعار أو يمسحه */
    @Override public void onReceive(Context c, Intent i) {
        String t = i.getStringExtra("t"), b = i.getStringExtra("b");
        Uri snd = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM);
        if (snd == null) snd = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_RINGTONE);
        if (snd == null) snd = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION);
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        long[] vib = {0, 800, 400, 800, 400, 800};
        if (Build.VERSION.SDK_INT >= 26 && nm != null && nm.getNotificationChannel(CH) == null) {
            NotificationChannel ch = new NotificationChannel(CH, "منبّه الدراسة", NotificationManager.IMPORTANCE_HIGH);
            ch.setDescription("صوت قوي يذكّرك ترجع تكمل المؤقت");
            ch.setSound(snd, new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ALARM).setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION).build());
            ch.enableVibration(true); ch.setVibrationPattern(vib);
            ch.setBypassDnd(true);
            ch.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
            nm.createNotificationChannel(ch);
        }
        int id = i.getIntExtra("id", 0);
        boolean wake = id == WAKE_ID;
        if (wake) { try { c.getSharedPreferences("basma", Context.MODE_PRIVATE).edit().remove("wakeAt").apply(); } catch (Exception ignored) {} planNext(c, t, b); }
        Intent o = new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_NEW_TASK);
        if (wake) o.putExtra("wake", true);
        PendingIntent pi = PendingIntent.getActivity(c, wake ? 7195 : 7100, o, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        NotificationCompat.Builder nb = new NotificationCompat.Builder(c, CH)
            .setSmallIcon(R.drawable.ic_stat).setColor(0xFFF0A020)
            .setContentTitle(t).setContentText(b).setStyle(new NotificationCompat.BigTextStyle().bigText(b))
            .setPriority(NotificationCompat.PRIORITY_MAX).setCategory(NotificationCompat.CATEGORY_ALARM)
            .setSound(snd, android.media.AudioManager.STREAM_ALARM).setVibrate(vib)
            .setAutoCancel(true).setContentIntent(pi);
        /* منبّه أستاذ بصمة: تنفتح شاشته لوحدها فوك قفل الشاشة */
        if (wake) { try { nb.setFullScreenIntent(pi, true); } catch (Exception ignored) {} }
        Notification n = nb.build();
        n.flags |= Notification.FLAG_INSISTENT;
        if (nm != null) nm.notify("remind" + i.getIntExtra("id", 0), 1, n);
    }
    static void cancelShown(Context c, int id) {
        try { ((NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE)).cancel("remind" + id, 1); } catch (Exception ignored) {}
    }
    private static PendingIntent pi(Context c, int id, String t, String b) {
        Intent i = new Intent(c, RemindReceiver.class).putExtra("t", t).putExtra("b", b).putExtra("id", id);
        int fl = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 23 ? PendingIntent.FLAG_IMMUTABLE : 0);
        return PendingIntent.getBroadcast(c, 7000 + id, i, fl);
    }
    /* 311: المنبّه الجاي ينضبط لوحده من الجوال (حتى لو الطالب ما فتح التطبيق) حسب الأيام والوقت اللي اختارها */
    static void planNext(Context c, String t, String b) {
        try {
            android.content.SharedPreferences p = c.getSharedPreferences("basma", Context.MODE_PRIVATE);
            String days = p.getString("wakeDays", ""), hm = p.getString("wakeHM", "");
            if (days.isEmpty() || !hm.matches("\\d{1,2}:\\d{2}")) return;
            String[] x = hm.split(":"); int h = Integer.parseInt(x[0]), m = Integer.parseInt(x[1]);
            java.util.Calendar k = java.util.Calendar.getInstance();
            for (int d = 0; d < 8; d++) {
                java.util.Calendar q = (java.util.Calendar) k.clone(); q.add(java.util.Calendar.DAY_OF_YEAR, d);
                q.set(java.util.Calendar.HOUR_OF_DAY, h); q.set(java.util.Calendar.MINUTE, m); q.set(java.util.Calendar.SECOND, 0); q.set(java.util.Calendar.MILLISECOND, 0);
                int wd = q.get(java.util.Calendar.DAY_OF_WEEK) - 1;
                if (q.getTimeInMillis() > System.currentTimeMillis() + 60000 && days.indexOf((char) ('0' + wd)) >= 0) {
                    schedule(c, WAKE_ID, t != null ? t : "⏰ أستاذ بصمة", b != null ? b : "يلا اكعد حبيبي اكعد!", q.getTimeInMillis() - System.currentTimeMillis()); return;
                }
            }
        } catch (Exception ignored) {}
    }
    static boolean canExact(Context c) {
        try { AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE); return Build.VERSION.SDK_INT < 31 || am.canScheduleExactAlarms(); } catch (Exception e) { return false; }
    }
    static void schedule(Context c, int id, String t, String b, long delayMs) {
        /* 311: منبّه أستاذ بصمة يتخزن (حتى يرجع ينضبط إذا انطفى الجوال) وينضبط كـ«منبّه ساعة» حقيقي ما يتأخر */
        if (id == WAKE_ID) {
            long wall = System.currentTimeMillis() + Math.max(1000, delayMs);
            try { c.getSharedPreferences("basma", Context.MODE_PRIVATE).edit().putLong("wakeAt", wall).putString("wakeT", t).putString("wakeB", b).apply(); } catch (Exception ignored) {}
            try {
                AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
                if (canExact(c) && Build.VERSION.SDK_INT >= 21) {
                    Intent sh = new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    PendingIntent show = PendingIntent.getActivity(c, 7196, sh, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
                    am.setAlarmClock(new AlarmManager.AlarmClockInfo(wall, show), pi(c, id, t, b));
                } else if (Build.VERSION.SDK_INT >= 23) am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, wall, pi(c, id, t, b));
                else am.set(AlarmManager.RTC_WAKEUP, wall, pi(c, id, t, b));
            } catch (Exception ignored) {}
            return;
        }
        try {
            AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
            long at = SystemClock.elapsedRealtime() + Math.max(1000, delayMs);
            /* منبّه دقيق بالثانية إذا النظام يسمح (قبل: كان «تقريبي» وممكن يتأخر لحد 45 دقيقة أو أكثر، فالطلاب يحسّون ما يجي) */
            boolean exact = Build.VERSION.SDK_INT >= 23 && (Build.VERSION.SDK_INT < 31 || am.canScheduleExactAlarms());
            if (exact) am.setExactAndAllowWhileIdle(AlarmManager.ELAPSED_REALTIME_WAKEUP, at, pi(c, id, t, b));
            else if (Build.VERSION.SDK_INT >= 23) am.setAndAllowWhileIdle(AlarmManager.ELAPSED_REALTIME_WAKEUP, at, pi(c, id, t, b));
            else am.set(AlarmManager.ELAPSED_REALTIME_WAKEUP, at, pi(c, id, t, b));
        } catch (Exception ignored) {}
    }
    static void cancel(Context c, int id) {
        if (id == WAKE_ID) try { c.getSharedPreferences("basma", Context.MODE_PRIVATE).edit().remove("wakeAt").apply(); } catch (Exception ignored) {}
        try { ((AlarmManager) c.getSystemService(Context.ALARM_SERVICE)).cancel(pi(c, id, "", "")); } catch (Exception ignored) {}
        cancelShown(c, id);
    }
}
