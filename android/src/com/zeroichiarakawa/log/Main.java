package com.zeroichiarakawa.log;

import android.Manifest;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.webkit.CookieManager;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

/** サイトの /log/write をそのまま開く。ここで足すのは、端末の写真、朝の通知、ほかのアプリへの共有だけ。 */
public class Main extends Activity {
    private String site;
    private WebView view;
    private ValueCallback<Uri[]> waiting;

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        site = getString(R.string.site);
        view = new WebView(this);
        view.setBackgroundColor(getColor(R.color.night));
        setContentView(view);

        WebSettings settings = view.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        // ページの側は、この印を見て端末の写真を並べる。
        settings.setUserAgentString(settings.getUserAgentString() + " LogApp/1");

        view.addJavascriptInterface(new Share(this), "LogApp");
        view.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest request) {
                // 一覧を求めてくるのは、ログインして書く画面が開いたとき。材料の写真もここで送る。
                if (request.getUrl().toString().equals(site + "/log/phone/photos")) send();
                return Photos.answer(Main.this, site, request.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest request) {
                if (isHome(request.getUrl())) return false;
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, request.getUrl()));
                } catch (ActivityNotFoundException e) {
                    // 開けるアプリがなければ、何もしない。
                }
                return true;
            }

            /** 裏にいる間に端末がページを止めることがある。閉じておき、次に開いたとき読み直す。 */
            @Override
            public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail detail) {
                finish();
                return true;
            }
        });
        view.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> done, FileChooserParams params) {
                answer(null);
                waiting = done;
                startActivityForResult(
                        params.createIntent().putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true), 0);
                return true;
            }
        });

        Morning.schedule(this);
        askOnce();
        open(getIntent());
    }

    /** 許可済みのものは尋ねられない。写真を「一部だけ」にした人に、開くたびに選び直させない。 */
    private void askOnce() {
        if (Build.VERSION.SDK_INT < 33) {
            requestPermissions(new String[] {Manifest.permission.READ_EXTERNAL_STORAGE}, 0);
        } else if (checkSelfPermission(Manifest.permission.READ_MEDIA_VISUAL_USER_SELECTED)
                != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[] {
                Manifest.permission.READ_MEDIA_IMAGES, Manifest.permission.POST_NOTIFICATIONS
            }, 0);
        }
    }

    private boolean isHome(Uri url) {
        return url.toString().startsWith(site + "/");
    }

    private void open(Intent intent) {
        Uri url = intent.getData();
        view.loadUrl(url != null && isHome(url) ? url.toString() : site + "/log/write");
    }

    @Override
    protected void onNewIntent(Intent intent) {
        // アイコンから戻っただけのときは、書きかけをそのまま残す。
        if (intent.getData() != null) open(intent);
    }

    @Override
    protected void onResume() {
        super.onResume();
        tellPage();
    }

    @Override
    protected void onPause() {
        super.onPause();
        // ログインした印を確かに残し、まだ一度も尋ねていなければ、ここでサイトに尋ねる。
        CookieManager.getInstance().flush();
        Morning.first(this);
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] names, int[] results) {
        tellPage();
    }

    private void send() {
        new Thread(() -> {
            if (Morning.send(this) > 0) runOnUiThread(this::tellPage);
        }).start();
    }

    /** 戻ってきたことをページに伝える。撮ったばかりの写真がここで並ぶ。 */
    private void tellPage() {
        view.evaluateJavascript("window.dispatchEvent(new Event('focus'))", null);
    }

    @Override
    protected void onActivityResult(int code, int result, Intent data) {
        if (result != RESULT_OK || data == null) {
            answer(null);
            return;
        }
        ClipData many = data.getClipData();
        if (many == null) {
            answer(data.getData() == null ? null : new Uri[] {data.getData()});
            return;
        }
        Uri[] all = new Uri[many.getItemCount()];
        for (int i = 0; i < all.length; i++) all[i] = many.getItemAt(i).getUri();
        answer(all);
    }

    private void answer(Uri[] files) {
        if (waiting != null) waiting.onReceiveValue(files);
        waiting = null;
    }

    @Override
    public void onBackPressed() {
        if (view.canGoBack()) view.goBack();
        else super.onBackPressed();
    }
}
