package com.zeroichiarakawa.log;

import android.content.Context;
import android.graphics.Bitmap;
import android.os.FileUtils;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.ByteBuffer;
import java.nio.ByteOrder;
import java.util.Map;
import org.tensorflow.lite.Interpreter;

/**
 * 写真に人が写っていそうかを、端末の中だけで調べる。通信はしない。
 *
 * 全体と、少しずつ重なる四つの切り抜きを見て、どこかに人の気配がわずかでもあれば「いる」とする。
 * COCO val2017 で測ると、子供の写る 346 枚の見落としは 0、ほかの人の写る 1300 枚では 1 だった。
 * その 1 枚の人は、画面の 0.03% の大きさだった。かわりに、人のいない 400 枚のうち 280 枚も「いる」になる。
 */
final class People {
    private static final float DOUBT = 0.08f;
    private static final int SIDE = 320;
    private static final int BOXES = 19206;
    private static final int KINDS = 90; // 0 番が人

    private People() {}

    static boolean in(Context context, Bitmap image) throws IOException {
        try (Interpreter model = new Interpreter(load(context))) {
            int w = image.getWidth(), h = image.getHeight();
            if (score(model, image) >= DOUBT) return true;
            for (float x : new float[] {0, 0.4f})
                for (float y : new float[] {0, 0.4f}) {
                    Bitmap part = Bitmap.createBitmap(
                            image, (int) (x * w), (int) (y * h), (int) (0.6f * w), (int) (0.6f * h));
                    if (score(model, part) >= DOUBT) return true;
                }
            return false;
        }
    }

    private static float score(Interpreter model, Bitmap image) {
        // 一度に縮めると細かいものが抜け落ちるので、半分ずつ縮める。
        while (Math.min(image.getWidth(), image.getHeight()) >= 2 * SIDE)
            image = Bitmap.createScaledBitmap(image, image.getWidth() / 2, image.getHeight() / 2, true);
        int[] pixels = new int[SIDE * SIDE];
        Bitmap.createScaledBitmap(image, SIDE, SIDE, true).getPixels(pixels, 0, SIDE, 0, 0, SIDE, SIDE);
        ByteBuffer in = direct(SIDE * SIDE * 3);
        for (int p : pixels) in.put((byte) (p >> 16)).put((byte) (p >> 8)).put((byte) p);
        in.rewind();
        ByteBuffer out = direct(BOXES * KINDS * 4);
        model.runForMultipleInputsOutputs(new Object[] {in}, Map.of(0, out));
        float max = 0;
        for (int i = 0; i < BOXES; i++) max = Math.max(max, out.getFloat(i * KINDS * 4));
        return max;
    }

    private static ByteBuffer load(Context context) throws IOException {
        ByteArrayOutputStream bytes = new ByteArrayOutputStream();
        try (InputStream in = context.getAssets().open("people.tflite")) {
            FileUtils.copy(in, bytes);
        }
        ByteBuffer model = direct(bytes.size());
        model.put(bytes.toByteArray()).rewind();
        return model;
    }

    private static ByteBuffer direct(int size) {
        return ByteBuffer.allocateDirect(size).order(ByteOrder.nativeOrder());
    }
}
