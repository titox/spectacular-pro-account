#!/bin/zsh
# Builds the published iOS and Android pages: showcase page plus API reference for each.
# Usage: platforms/tools/build_site.sh <out-dir> <hosting-base-path> [storybook-href]
#   [storybook-href] is the Storybook link from a platform page; default ../ (Storybook one level up).
#   <hosting-base-path> is where <out-dir> is served from, without slashes at the ends,
#   e.g. spectacular-pro-account (GitHub Pages) or ds-pipeline-poc/native (Bitbucket).
# Needs Xcode (DocC) and JDK 17 (Dokka, image diff). Writes <out-dir>/ios and <out-dir>/android.
set -euo pipefail
HERE=${0:A:h}; PL=${HERE:h}
OUT=${1:?out dir}; BASE=${2:?hosting base path}; SB=${3:-../}
JAVA_HOME=${JAVA_HOME:-/opt/homebrew/opt/openjdk@17}; export JAVA_HOME
rm -rf "$OUT/ios" "$OUT/android"; mkdir -p "$OUT/ios" "$OUT/android"

# iOS: DocC archive from the Swift package, made static for its sub-path
(cd "$PL/ios" && xcodebuild docbuild -scheme SDS -destination 'generic/platform=iOS' -derivedDataPath DerivedData -quiet 2>/dev/null)
xcrun docc process-archive transform-for-static-hosting "$PL/ios/DerivedData/Build/Products/Debug-iphoneos/SDS.doccarchive" \
  --output-path "$OUT/ios/api" --hosting-base-path "$BASE/ios/api"

# Android: Dokka HTML (relative links, no base path needed)
(cd "$PL/android" && ./gradlew :sds:dokkaGenerate -q 2>&1 | grep -v -e "SDK XML" -e "package-list" || true)
cp -R "$PL/android/sds/build/dokka/html" "$OUT/android/api"

for p in ios android; do python3 "$HERE/site_page.py" $p "$PL/compare" "$OUT/$p" "$JAVA_HOME/bin/java" "$SB"; done
