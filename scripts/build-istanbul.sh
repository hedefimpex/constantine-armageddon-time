#!/usr/bin/env bash
set -euo pipefail
root=$(cd "$(dirname "$0")/.." && pwd)
sdk=${ANDROID_HOME:-${ANDROID_SDK_ROOT:-}}
: "${sdk:?Android SDK dizinini ANDROID_HOME ile belirtin}"
build="$sdk/build-tools/35.0.0"
platform="$sdk/platforms/android-35/android.jar"
# APP: kaynak klasörü, NAME: çıktı adı (ör. APP=openworld NAME=acik-dunya)
src="$root/${APP:-istanbul}"
name=${NAME:-istanbul-kosusu}
mkdir -p "$root/build"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
mkdir -p "$tmp/classes" "$tmp/dex"
"$build/aapt2" link -I "$platform" --manifest "$src/AndroidManifest.xml" -A "$src/www" -o "$tmp/base.apk"
javac --release 8 -classpath "$platform" -d "$tmp/classes" $(find "$src/src" -name '*.java')
jar cf "$tmp/app.jar" -C "$tmp/classes" .
"$build/d8" --min-api 28 --lib "$platform" --output "$tmp/dex" "$tmp/app.jar"
(cd "$tmp/dex" && zip -q -0 "$tmp/base.apk" classes.dex)
"$build/zipalign" -f 4 "$tmp/base.apk" "$tmp/aligned.apk"
# KEYSTORE verilmezse geçici bir test anahtarı üretilir.
ks=${KEYSTORE:-$tmp/debug.jks}
[ -f "$ks" ] || keytool -genkeypair -keystore "$ks" -storepass android -keypass android \
  -alias androiddebugkey -keyalg RSA -keysize 2048 -validity 3650 -dname 'CN=Istanbul Test'
"$build/apksigner" sign --ks "$ks" --ks-pass pass:android --out "$root/build/$name.apk" "$tmp/aligned.apk"
"$build/apksigner" verify "$root/build/$name.apk"
echo "$root/build/$name.apk"
