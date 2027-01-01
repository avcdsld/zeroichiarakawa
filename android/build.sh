#!/bin/sh
# 記録アプリの APK を作る。要るのは JDK と、Android SDK の build-tools と platform だけ。
#
#   ANDROID_HOME=~/Library/Android/sdk sh android/build.sh
#
# 署名の鍵は android/key.jks。なければ作る。同じ鍵で署名した APK だけが上書きで入るので、
# なくすと、一度アプリを消してから入れ直すことになる。公開のリポジトリには入れない。
set -eu
cd "$(dirname "$0")"
: "${ANDROID_HOME:?Android SDK の場所を ANDROID_HOME に入れてください}"
tools=$(ls -d "$ANDROID_HOME"/build-tools/* | sort -V | tail -1)
jar=$(ls -d "$ANDROID_HOME"/platforms/android-* | sort -V | tail -1)/android.jar

rm -rf out
mkdir -p out/java out/classes
"$tools/aapt2" compile --dir res -o out/res.zip
"$tools/aapt2" link -I "$jar" --manifest AndroidManifest.xml --java out/java -o out/app.zip out/res.zip
javac -encoding UTF-8 --release 17 -cp "$jar" -d out/classes $(find src out/java -name '*.java')
"$tools/d8" --release --min-api 29 --lib "$jar" --output out $(find out/classes -name '*.class')
(cd out && jar uf app.zip classes.dex)
"$tools/zipalign" -f 4 out/app.zip out/aligned.apk

[ -f key.jks ] || keytool -genkeypair -keystore key.jks -storepass android -alias log \
  -keyalg RSA -keysize 3072 -validity 20000 -dname CN=log
"$tools/apksigner" sign --ks key.jks --ks-pass pass:android --out out/kiroku.apk out/aligned.apk
echo "android/out/kiroku.apk"
