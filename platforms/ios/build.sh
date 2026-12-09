#!/bin/zsh
# Builds SDSDemo.app for the iOS simulator without an Xcode project.
# Usage: platforms/ios/build.sh <out-dir>
set -euo pipefail
HERE=${0:A:h}
WS=${HERE:h:h}
OUT=${1:?out dir}
APP=$OUT/SDSDemo.app
SDK=$(xcrun --sdk iphonesimulator --show-sdk-path)
rm -rf "$OUT" && mkdir -p "$APP" "$OUT/xcassets/Assets.xcassets"

python3 "$WS/platforms/tools/tokens_from_css.py" "$WS/assets/cssvars/cssvars.css" swift "$HERE/SDSDemo/Tokens.swift"

# Icons: one vector imageset per glyph, template rendering so colour tokens tint them.
CAT=$OUT/xcassets/Assets.xcassets
echo '{"info":{"version":1,"author":"xcode"}}' > "$CAT/Contents.json"
for g in star x loader; do
  mkdir -p "$CAT/$g.imageset"
  cp "$WS/assets/icons/$g.svg" "$CAT/$g.imageset/$g.svg"
  cat > "$CAT/$g.imageset/Contents.json" <<EOF
{"images":[{"filename":"$g.svg","idiom":"universal"}],"info":{"version":1,"author":"xcode"},
 "properties":{"preserves-vector-representation":true,"template-rendering-intent":"template"}}
EOF
done
xcrun actool "$CAT" --compile "$APP" --platform iphonesimulator --minimum-deployment-target 18.0 \
  --target-device iphone --output-partial-info-plist "$OUT/assets.plist" >/dev/null

cp "$WS/assets/fonts/Inter-3.19-Variable.ttf" "$APP/"
cp "$WS"/testing/visual/figma/components/button/*.png "$APP/"

cat > "$APP/Info.plist" <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>CFBundleIdentifier</key><string>com.sds.demo</string>
<key>CFBundleName</key><string>SDSDemo</string>
<key>CFBundleExecutable</key><string>SDSDemo</string>
<key>CFBundlePackageType</key><string>APPL</string>
<key>CFBundleShortVersionString</key><string>0.1</string>
<key>CFBundleVersion</key><string>1</string>
<key>MinimumOSVersion</key><string>18.0</string>
<key>UIDeviceFamily</key><array><integer>1</integer></array>
<key>UILaunchScreen</key><dict/>
<key>UIApplicationSceneManifest</key><dict><key>UIApplicationSupportsMultipleScenes</key><false/></dict>
</dict></plist>
EOF

xcrun --sdk iphonesimulator swiftc -parse-as-library -O \
  -target arm64-apple-ios18.0-simulator -sdk "$SDK" \
  -o "$APP/SDSDemo" "$HERE"/SDSDemo/*.swift
codesign -s - --force "$APP" >/dev/null 2>&1
echo "$APP"
