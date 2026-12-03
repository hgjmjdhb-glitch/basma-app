package app.basma;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.os.Build;

import androidx.core.app.NotificationCompat;

import com.google.firebase.messaging.FirebaseMessagingService;
import com.google.firebase.messaging.RemoteMessage;

import java.util.Map;

/** يستلم إشعارات بصمة من سيرفر الإشعارات ويعرضها باسم التطبيق (بدون رابط موقع) */
public class PushService extends FirebaseMessagingService {
    static final String CH = "basma";

    static void channel(Context c) {
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationManager nm = c.getSystemService(NotificationManager.class);
            if (nm != null && nm.getNotificationChannel(CH) == null) {
                NotificationChannel ch = new NotificationChannel(CH, "إشعارات بصمة", NotificationManager.IMPORTANCE_HIGH);
                ch.setDescription("تذكير الدراسة والمحتوى الجديد والتحديات");
                nm.createNotificationChannel(ch);
            }
        }
    }

    @Override public void onMessageReceived(RemoteMessage m) {
        Map<String, String> d = m.getData();
        String title = d.get("title"), body = d.get("body"), link = d.get("link"), tag = d.get("tag");
        if (title == null && m.getNotification() != null) { title = m.getNotification().getTitle(); body = m.getNotification().getBody(); }
        if (title == null) title = "بصمة السادس";
        title = title.replaceAll("^[\\p{So}\\p{Cn}\\uFE0F\\u200D\\s]+", "");
        show(this, title, body, link, tag);
    }

    static void show(Context c, String title, String body, String link, String tag) {
        channel(c);
        Intent i = new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        if (link != null && !link.isEmpty()) i.putExtra("link", link);
        PendingIntent pi = PendingIntent.getActivity(c, (int) System.currentTimeMillis(), i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        NotificationCompat.Builder b = new NotificationCompat.Builder(c, CH)
            .setSmallIcon(R.drawable.ic_stat)
            .setColor(0xFFF0A020)
            .setContentTitle(title)
            .setContentText(body)
            .setStyle(new NotificationCompat.BigTextStyle().bigText(body))
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setAutoCancel(true)
            .setContentIntent(pi);
        NotificationManager nm = (NotificationManager) c.getSystemService(NOTIFICATION_SERVICE);
        if (nm != null) nm.notify(tag != null ? tag : "basma", 1, b.build());
    }

    @Override public void onNewToken(String t) {
        getSharedPreferences("basma", MODE_PRIVATE).edit().putString("fcm", t).apply();
    }
}
