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
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.List;
import org.json.JSONObject;

/**
 * 一時間おきに、撮った写真を下書きの材料としてサイトへ送る。
 * それから「知らせることはあるか」と尋ね、前と違う答えなら通知を出す。
 * 何をいつ知らせるかは、サイトの /log/write/notice が決める。
 */
public class Morning extends JobService {
    private static final long HOUR = 60 * 60 * 1000;
    private static final int ONCE = 12;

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
            send(this);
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

    /** サイトへの接続。ページでのログインをそのまま使う。合言葉は、この端末のどこにも別に置かない。 */
    private static HttpURLConnection connect(Context context, String path) throws IOException {
        String site = context.getString(R.string.site);
        HttpURLConnection http = (HttpURLConnection) new URL(site + path).openConnection();
        http.setConnectTimeout(15_000);
        http.setReadTimeout(30_000);
        http.setInstanceFollowRedirects(false);
        String cookie = CookieManager.getInstance().getCookie(site);
        if (cookie != null) http.setRequestProperty("Cookie", cookie);
        return http;
    }

    /**
     * まだ送っていない写真を、下書きの材料として送る。送れた枚数を返す。
     * 一度にたくさん撮ったときは、その中から散らばるように選ぶ。
     */
    static synchronized int send(Context context) {
        long sent = memory(context).getLong("sent", 0);
        List<long[]> photos = Photos.recent(context);
        photos.removeIf(p -> p[0] <= sent);
        photos.sort((a, b) -> Long.compare(a[0], b[0]));
        int count = 0;
        try {
            int n = Math.min(ONCE, photos.size());
            for (int i = 1; i <= n; i++) {
                long[] p = photos.get(i * photos.size() / n - 1);
                if (post(context, p[0], p[1])) count++;
                memory(context).edit().putLong("sent", p[0]).apply();
            }
        } catch (IOException e) {
            // 圏外やログイン前など。次のときに、ここから続ける。
            Log.w("Morning", e);
        }
        return count;
    }

    /** 開けない写真と、サイトが受け取れない写真は、飛ばして false を返す。届かなかったときは例外にする。 */
    private static boolean post(Context context, long id, long taken) throws IOException {
        byte[] jpeg;
        try {
            jpeg = Photos.read(context, String.valueOf(id));
        } catch (IOException | RuntimeException e) {
            Log.w("Morning", "photo " + id, e);
            return false;
        }
        HttpURLConnection http = connect(context, "/log/write/seen?id=" + id + "&taken=" + taken);
        http.setDoOutput(true);
        http.setRequestProperty("Content-Type", "image/jpeg");
        http.setFixedLengthStreamingMode(jpeg.length);
        try (OutputStream out = http.getOutputStream()) {
            out.write(jpeg);
        }
        int code = http.getResponseCode();
        if (code != 204 && code != 400) throw new IOException("seen " + code);
        return code == 204;
    }

    private static synchronized void check(Context context) {
        try {
            HttpURLConnection http = connect(context, "/log/write/notice");
            if (http.getResponseCode() != 200) return;
            ByteArrayOutputStream body = new ByteArrayOutputStream();
            try (InputStream in = http.getInputStream()) {
                FileUtils.copy(in, body);
            }
            JSONObject notice = new JSONObject(body.toString("UTF-8"));
            String key = notice.getString("key");
            if (key.equals(memory(context).getString("key", null))) return;
            if (notice.has("title")) show(context, notice);
            memory(context).edit().putString("key", key).apply();
        } catch (Exception e) {
            // 圏外など。次の一時間後にもう一度尋ねる。
            Log.w("Morning", e);
        }
    }

    private static void show(Context context, JSONObject notice) throws Exception {
        NotificationManager manager = context.getSystemService(NotificationManager.class);
        manager.createNotificationChannel(
                new NotificationChannel("morning", "朝の下書き", NotificationManager.IMPORTANCE_DEFAULT));
        Intent open = new Intent(context, Main.class)
                .setData(Uri.parse(context.getString(R.string.site) + notice.getString("url")));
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
