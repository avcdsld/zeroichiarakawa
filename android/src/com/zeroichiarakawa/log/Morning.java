package com.zeroichiarakawa.log;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.job.JobInfo;
import android.app.job.JobParameters;
import android.app.job.JobScheduler;
import android.app.job.JobService;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;
import android.os.FileUtils;
import android.util.Log;
import android.webkit.CookieManager;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import org.json.JSONObject;

/**
 * 一時間おきにサイトへ「知らせることはあるか」と尋ね、前と違う答えなら通知を出す。
 * 何をいつ知らせるかは、サイトの /log/write/notice が決める。
 */
public class Morning extends JobService {
    private static final long HOUR = 60 * 60 * 1000;

    static void schedule(Context context) {
        JobScheduler jobs = context.getSystemService(JobScheduler.class);
        if (jobs.getPendingJob(1) != null) return;
        jobs.schedule(new JobInfo.Builder(1, new ComponentName(context, Morning.class))
                .setPeriodic(HOUR)
                .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY)
                .setPersisted(true)
                .build());
    }

    /** 入れて初めてログインしたあとは、一時間待たずに尋ねる。 */
    static void first(Context context) {
        if (!memory(context).contains("key")) new Thread(() -> check(context)).start();
    }

    @Override
    public boolean onStartJob(JobParameters job) {
        new Thread(() -> {
            check(this);
            jobFinished(job, false);
        }).start();
        return true;
    }

    @Override
    public boolean onStopJob(JobParameters job) {
        return false;
    }

    private static SharedPreferences memory(Context context) {
        return context.getSharedPreferences("morning", MODE_PRIVATE);
    }

    private static synchronized void check(Context context) {
        String site = context.getString(R.string.site);
        // ページでのログインをそのまま使う。合言葉は、この端末のどこにも別に置かない。
        String cookie = CookieManager.getInstance().getCookie(site);
        if (cookie == null) return;
        try {
            HttpURLConnection http = (HttpURLConnection) new URL(site + "/log/write/notice").openConnection();
            http.setConnectTimeout(15_000);
            http.setReadTimeout(30_000);
            http.setInstanceFollowRedirects(false);
            http.setRequestProperty("Cookie", cookie);
            if (http.getResponseCode() != 200) return;
            ByteArrayOutputStream body = new ByteArrayOutputStream();
            try (InputStream in = http.getInputStream()) {
                FileUtils.copy(in, body);
            }
            JSONObject notice = new JSONObject(body.toString("UTF-8"));
            String key = notice.getString("key");
            if (key.equals(memory(context).getString("key", null))) return;
            if (notice.has("title")) show(context, site, notice);
            memory(context).edit().putString("key", key).apply();
        } catch (Exception e) {
            // 圏外など。次の一時間後にもう一度尋ねる。
            Log.w("Morning", e);
        }
    }

    private static void show(Context context, String site, JSONObject notice) throws Exception {
        NotificationManager manager = context.getSystemService(NotificationManager.class);
        manager.createNotificationChannel(
                new NotificationChannel("morning", "朝の下書き", NotificationManager.IMPORTANCE_DEFAULT));
        Intent open = new Intent(context, Main.class)
                .setData(Uri.parse(site + notice.getString("url")));
        String text = notice.getString("body");
        manager.notify(1, new Notification.Builder(context, "morning")
                .setSmallIcon(R.drawable.notice)
                .setContentTitle(notice.getString("title"))
                .setContentText(text)
                .setStyle(new Notification.BigTextStyle().bigText(text))
                .setContentIntent(PendingIntent.getActivity(
                        context, 0, open, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT))
                .setAutoCancel(true)
                .build());
    }
}
