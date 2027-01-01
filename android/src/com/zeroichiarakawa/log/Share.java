package com.zeroichiarakawa.log;

import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Intent;
import android.net.Uri;
import android.provider.MediaStore.Images.Media;
import android.util.Base64;
import android.util.Log;
import android.webkit.JavascriptInterface;
import java.io.IOException;
import java.io.OutputStream;
import java.util.ArrayList;
import org.json.JSONArray;
import org.json.JSONException;

/**
 * ページ（ui/share.tsx）から受け取った文と画像を、ほかのアプリに渡すか、写しを取るか、写真として保存する。
 * 渡すときも、画像はいったん端末の Pictures/log に置く。DCIM の外なので、下書きの材料にはならない。
 */
final class Share {
    private final Activity activity;

    Share(Activity activity) {
        this.activity = activity;
    }

    @JavascriptInterface
    public void share(String text, String images) throws IOException, JSONException {
        ArrayList<Uri> files = store(images, "log");
        Intent send = new Intent(files.size() > 1 ? Intent.ACTION_SEND_MULTIPLE : Intent.ACTION_SEND)
                .setType(files.isEmpty() ? "text/plain" : "image/*")
                .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        if (!text.isEmpty()) send.putExtra(Intent.EXTRA_TEXT, text);
        if (files.size() > 1) send.putParcelableArrayListExtra(Intent.EXTRA_STREAM, files);
        else if (files.size() == 1) send.putExtra(Intent.EXTRA_STREAM, files.get(0));
        if (!files.isEmpty()) {
            ClipData clip = ClipData.newRawUri(null, files.get(0));
            for (Uri file : files.subList(1, files.size())) clip.addItem(new ClipData.Item(file));
            send.setClipData(clip);
        }
        activity.startActivity(Intent.createChooser(send, null));
    }

    @JavascriptInterface
    public void copy(String text) {
        activity.getSystemService(ClipboardManager.class)
                .setPrimaryClip(ClipData.newPlainText(null, text));
    }

    @JavascriptInterface
    public boolean save(String images, String name) {
        try {
            store(images, name);
            return true;
        } catch (IOException | JSONException | RuntimeException e) {
            Log.w("Share", e);
            return false;
        }
    }

    /** images は data: URL を並べた JSON。同じ名前があれば、Android が番号を付ける。 */
    private ArrayList<Uri> store(String images, String name) throws IOException, JSONException {
        ContentResolver resolver = activity.getContentResolver();
        ArrayList<Uri> files = new ArrayList<>();
        JSONArray all = new JSONArray(images);
        for (int i = 0; i < all.length(); i++) {
            String url = all.getString(i);
            String type = url.substring("data:".length(), url.indexOf(';'));
            ContentValues row = new ContentValues();
            row.put(Media.DISPLAY_NAME, name + (type.equals("image/png") ? ".png" : ".jpg"));
            row.put(Media.MIME_TYPE, type);
            row.put(Media.RELATIVE_PATH, "Pictures/log");
            Uri file = resolver.insert(Media.EXTERNAL_CONTENT_URI, row);
            if (file == null) throw new IOException("insert " + type);
            try (OutputStream out = resolver.openOutputStream(file)) {
                out.write(Base64.decode(url.substring(url.indexOf(',') + 1), Base64.DEFAULT));
            }
            files.add(file);
        }
        return files;
    }
}
