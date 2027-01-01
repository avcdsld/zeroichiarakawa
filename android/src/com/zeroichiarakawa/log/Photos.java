package com.zeroichiarakawa.log;

import android.content.ContentUris;
import android.content.Context;
import android.database.Cursor;
import android.graphics.Bitmap;
import android.graphics.ImageDecoder;
import android.net.Uri;
import android.provider.MediaStore.Images.Media;
import android.util.Log;
import android.util.Size;
import android.webkit.WebResourceResponse;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import org.json.JSONArray;

/**
 * 端末の写真を、サイトの中にあるように見せる。
 *
 * /log/phone/photos       きのうと今日に撮った写真の番号
 * /log/phone/thumb/番号    一覧に並べる小さな画像
 * /log/phone/photo/番号    長辺 1600px の JPEG
 *
 * どれもサーバーには届かず、ここで答える。写真が端末の外へ出るのは、ページで選んで保存したときと、
 * Morning が人の写っていないものを下書きの材料として送るとき。どちらも縮小して描き直したもので、撮影場所は含まない。
 */
final class Photos {
    private static final int MANY = 24;

    static WebResourceResponse answer(Context context, String site, Uri url) {
        if (!url.toString().startsWith(site + "/log/phone/")) return null;
        List<String> path = url.getPathSegments();
        try {
            switch (path.get(2)) {
                case "photos":
                    JSONArray ids = new JSONArray();
                    for (long[] p : recent(context)) if (ids.length() < MANY) ids.put(String.valueOf(p[0]));
                    return reply(200, "application/json", ids.toString().getBytes(StandardCharsets.UTF_8));
                case "thumb":
                    return reply(200, "image/jpeg", jpeg(
                            context.getContentResolver().loadThumbnail(uri(path.get(3)), new Size(320, 320), null)));
                case "photo":
                    return reply(200, "image/jpeg", jpeg(read(context, path.get(3))));
            }
        } catch (IOException | RuntimeException e) {
            Log.w("Photos", url.toString(), e);
        }
        return reply(404, "text/plain", new byte[0]);
    }

    /** きのうと今日に撮った写真の、番号と撮った時刻。新しい順。許可がなければ、Android が空の一覧を返す。 */
    static List<long[]> recent(Context context) {
        long since = LocalDate.now().minusDays(1).atStartOfDay(ZoneId.systemDefault()).toInstant().toEpochMilli();
        List<long[]> photos = new ArrayList<>();
        try (Cursor c = context.getContentResolver().query(
                Media.EXTERNAL_CONTENT_URI,
                new String[] {Media._ID, Media.DATE_TAKEN},
                Media.DATE_TAKEN + " >= ? and " + Media.RELATIVE_PATH + " like 'DCIM/%' and "
                        + Media.RELATIVE_PATH + " not like '%screenshot%'",
                new String[] {String.valueOf(since)},
                Media.DATE_TAKEN + " desc")) {
            while (c != null && c.moveToNext()) photos.add(new long[] {c.getLong(0), c.getLong(1)});
        }
        return photos;
    }

    private static Uri uri(String id) {
        return ContentUris.withAppendedId(Media.EXTERNAL_CONTENT_URI, Long.parseLong(id));
    }

    /** 描き直すので、撮影場所などの付帯情報は残らない。ブラウザが読めない HEIC もここで JPEG になる。 */
    static Bitmap read(Context context, String id) throws IOException {
        return ImageDecoder.decodeBitmap(
                ImageDecoder.createSource(context.getContentResolver(), uri(id)),
                (decoder, info, source) -> {
                    Size size = info.getSize();
                    float k = Math.min(1, 1600f / Math.max(size.getWidth(), size.getHeight()));
                    decoder.setTargetSize(Math.round(size.getWidth() * k), Math.round(size.getHeight() * k));
                    decoder.setAllocator(ImageDecoder.ALLOCATOR_SOFTWARE);
                });
    }

    static byte[] jpeg(Bitmap image) {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        image.compress(Bitmap.CompressFormat.JPEG, 85, out);
        return out.toByteArray();
    }

    private static WebResourceResponse reply(int status, String type, byte[] body) {
        return new WebResourceResponse(
                type,
                type.equals("application/json") ? "utf-8" : null,
                status,
                status == 200 ? "OK" : "Not Found",
                Map.of("Cache-Control", "no-store"),
                new ByteArrayInputStream(body));
    }
}
