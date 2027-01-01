#!/bin/sh
# log アプリの APK を作る。要るのは JDK と、Android SDK の build-tools と platform だけ。
# 写真に人がいるかを調べる部品は、初めに一度 android/lib へ取ってくる。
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

# 名前、中身の SHA-256、取ってくる場所
fetch() {
  [ -f "lib/$1" ] || curl -sSfL --create-dirs -o "lib/$1" "$3"
  echo "$2  lib/$1" | shasum -a 256 -c - > /dev/null
}
google=https://dl.google.com/android/maven2/com/google/ai/edge/litert
fetch litert.aar 815ef39f7d40f579adda1c7bcb7ce090685fb286777ffd8283f33202f67da1b4 \
  $google/litert/1.4.1/litert-1.4.1.aar
fetch litert-api.aar ce5f6cc1924f0b9eb0fc339e0d3a3e6c9d041b9deb5e99f800fd6a42150f1875 \
  $google/litert-api/1.4.1/litert-api-1.4.1.aar
fetch people.tflite 0720bf247bd76e6594ea28fa9c6f7c5242be774818997dbbeffc4da460c723bb \
  https://storage.googleapis.com/mediapipe-models/object_detector/efficientdet_lite0/int8/latest/efficientdet_lite0.tflite

rm -rf out
mkdir -p out/java out/classes out/assets out/lib
unzip -qp lib/litert.aar classes.jar > out/litert.jar
unzip -qp lib/litert-api.aar classes.jar > out/litert-api.jar
cp lib/people.tflite out/assets/
for abi in ${ABIS:-arm64-v8a armeabi-v7a}; do
  unzip -q lib/litert.aar "jni/$abi/*" -d out && mv "out/jni/$abi" out/lib/
done
"$tools/aapt2" compile --dir res -o out/res.zip
"$tools/aapt2" link -I "$jar" --manifest AndroidManifest.xml --java out/java -o out/app.zip out/res.zip
javac -encoding UTF-8 --release 17 -cp "$jar:out/litert.jar:out/litert-api.jar" -d out/classes $(find src out/java -name '*.java')
"$tools/d8" --release --min-api 29 --lib "$jar" --output out \
  $(find out/classes -name '*.class') out/litert.jar out/litert-api.jar
(cd out && jar uf app.zip classes.dex assets lib)
"$tools/zipalign" -f 4 out/app.zip out/aligned.apk

[ -f key.jks ] || keytool -genkeypair -keystore key.jks -storepass android -alias log \
  -keyalg RSA -keysize 3072 -validity 20000 -dname CN=log
"$tools/apksigner" sign --ks key.jks --ks-pass pass:android --out out/log.apk out/aligned.apk
echo "android/out/log.apk"
