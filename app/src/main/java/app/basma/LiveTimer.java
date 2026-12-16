package app.basma;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.os.Build;

import androidx.core.app.NotificationCompat;

/** إشعار ثابت بيه عدّاد المؤقت (تنازلي أو تصاعدي) يمشي وحده، وما ينمسح لحد ما يوكف المؤقت */
public class LiveTimer {
    static final String CH = "basma_live";
    static final int ID = 4242;

    static void show(Context c, String title, String text, long when, boolean countDown) {
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;
        if (Build.VERSION.SDK_INT >= 26 && nm.getNotificationChannel(CH) == null) {
            NotificationChannel ch = new NotificationChannel(CH, "المؤقت الشغّال", NotificationManager.IMPORTANCE_LOW);
            ch.setDescription("يبين وقت المؤقت وانت طالع من التطبيق");
            ch.setShowBadge(false);
            nm.createNotificationChannel(ch);
        }
        Intent o = new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent pi = PendingIntent.getActivity(c, 7200, o, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        NotificationCompat.Builder b = new NotificationCompat.Builder(c, CH)
            .setSmallIcon(R.drawable.ic_stat).setColor(0xFFF0A020)
            .setContentTitle(title).setContentText(text)
            .setOngoing(true).setOnlyAlertOnce(true).setSilent(true)
            .setCategory(NotificationCompat.CATEGORY_STOPWATCH)
            .setPriority(NotificationCompat.PRIORITY_LOW)
            .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
            .setShowWhen(true).setWhen(when).setUsesChronometer(true)
            .setContentIntent(pi);
        if (Build.VERSION.SDK_INT >= 24) b.setChronometerCountDown(countDown);
        try { nm.notify(ID, b.build()); } catch (Exception ignored) {}
    }

    static void hide(Context c) {
        try { ((NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE)).cancel(ID); } catch (Exception ignored) {}
    }
}
