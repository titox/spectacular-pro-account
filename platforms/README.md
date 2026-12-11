# Native platforms: Button on iOS and Android

A trial to answer one question: **can the platform-neutral specs feed iOS and Android, the way they already feed React and Web Components?**

**Answer: yes.** The Button was built in SwiftUI (iOS) and Jetpack Compose (Android) from `specs/components/button/*.yaml` alone, plus the shared tokens, icons and font. Both match the Figma baselines. A few things the spec did not carry had to be decided by hand; they are listed under [What the spec did not carry](#what-the-spec-did-not-carry).

To see the result, open [`compare/index.html`](compare/index.html) in a browser: Figma, iOS and Android side by side for every baseline, then full galleries.

## Results

| | iOS (SwiftUI) | Android (Compose) |
|---|---|---|
| Size against the 18 Figma baselines | heights exact, widths 0.5 pt narrower | all 18 exact |
| Pixel difference from Figma | 1.5 % to 5.3 % | 2.2 % to 8.5 % |
| Cause of the remaining difference | font smoothing, shifted by the half point | font smoothing (text position within 1 px) |
| Light and dark | yes, from the token themes | yes, from the token themes |
| Running on | iPhone simulator (iOS 27.2) | Pixel 8 emulator (Android 15) and Paparazzi renders |
| Live interaction | press shows Hover, disabled shows Disabled | press shows Hover, keyboard focus shows Focus, taps counted |

The 18 baselines are the Figma images in `testing/visual/figma/components/button`: 3 variants × Default, Disabled and Loading × 2 sizes. Hover and Focus have no Figma image, so they were checked by eye in the galleries.

## What is in this folder

| Path | What it is |
|---|---|
| `tools/tokens_from_css.py` | Turns `assets/cssvars/cssvars.css` into Swift or Kotlin tokens: 129 colours (light and dark) and 41 sizes. Automatic. |
| `tools/svg_to_vector.py` | Turns `assets/icons/*.svg` into Android vector drawables. Automatic. |
| `tools/FidelityDiff.java` | Compares native renders with the Figma baselines. Same metric on both platforms. |
| `tools/compare_page.py` | Builds `compare/index.html`. |
| `ios/SDSDemo/SDSButton.swift` | The SwiftUI Button, written by hand from the spec. |
| `ios/SDSDemo/Tokens.swift` | Generated tokens. Do not edit. |
| `ios/SDSDemo/DemoApp.swift` | Demo app: every state forced, light and dark, then live buttons. |
| `ios/SDSDemo/Fidelity.swift` | With `-fidelity`, renders the 18 configurations at 2× and writes them with `fidelity.json`. |
| `ios/build.sh` | Builds the demo app for the simulator. No Xcode project needed. |
| `android/sds/` | Android library: `SDSButton.kt` (Compose), generated `Tokens.kt`, the Inter font and icons. |
| `android/sds/src/test/` | Paparazzi tests: the 18 baseline configurations at 2× and the galleries. Renders land in `src/test/snapshots/images`. |
| `android/demo/` | Demo app for a phone or emulator: live buttons, then every state. |
| `compare/` | The comparison page and the images it shows. |

## One-time setup (macOS)

iOS needs Xcode (tested with 27.2) and nothing else.

Android needs Java 17, the Android SDK and, for the live demo, an emulator:

```bash
brew install openjdk@17
```

```bash
brew install --cask android-commandlinetools
```

```bash
export JAVA_HOME=/opt/homebrew/opt/openjdk@17 ANDROID_HOME=/opt/homebrew/share/android-commandlinetools
```

```bash
yes | sdkmanager --sdk_root=$ANDROID_HOME "platforms;android-35" "build-tools;35.0.0" "emulator" "system-images;android-35;google_apis;arm64-v8a"
```

```bash
echo no | avdmanager create avd -n sds_pixel -k "system-images;android-35;google_apis;arm64-v8a" -d pixel_8
```

Then create `android/local.properties` with one line, `sdk.dir=<your ANDROID_HOME>`. It is not committed because the path differs per machine.

## Running it

All commands run from `platforms/`. On Android, keep `JAVA_HOME` and `ANDROID_HOME` exported as above.

### iOS

Build the demo app:

```bash
ios/build.sh /tmp/sds-ios
```

Boot a simulator, then install and open the app:

```bash
xcrun simctl boot "iPhone 18 Pro"; open -a Simulator
```

```bash
xcrun simctl install booted /tmp/sds-ios/SDSDemo.app && xcrun simctl launch booted com.sds.demo
```

Fidelity check: launch with `-fidelity`. The renders and `fidelity.json` land in the app's Documents folder:

```bash
xcrun simctl launch booted com.sds.demo -fidelity
```

```bash
open "$(xcrun simctl get_app_container booted com.sds.demo data)/Documents"
```

### Android renders and fidelity check

Paparazzi renders with Android's own layout engine on the computer, without a phone:

```bash
cd android && ./gradlew :sds:recordPaparazziDebug
```

Compare the 18 renders with Figma:

```bash
java tools/FidelityDiff.java ../testing/visual/figma/components/button android/sds/src/test/snapshots/images
```

### Android on the emulator

Start the emulator:

```bash
$ANDROID_HOME/emulator/emulator -avd sds_pixel
```

In a second terminal, build, install and open the demo:

```bash
cd android && ./gradlew :demo:installDebug && adb shell am start -n com.sds.demo/.MainActivity
```

### Comparison page

Copy the renders into `compare/figma`, `compare/ios` and `compare/android`, one PNG per Figma node id (for example `4185-3779.png`), then:

```bash
python3 tools/compare_page.py compare /opt/homebrew/opt/openjdk@17/bin/java
```

## How the pieces are made

- **Tokens are automatic.** `tokens_from_css.py` reads the same CSS the web components use, follows every `var(--…)` reference to its final value, and writes one Swift or Kotlin constant per token. Light values come from `:root`, dark values from `[data-theme-color="sds-dark"]`. Re-run it after any token change; the iOS build script already does.
- **Icons are automatic.** iOS takes the SVGs straight into an asset catalogue as template images. Android needs vector drawables, which `svg_to_vector.py` writes. In both, a colour token tints the icon.
- **The component is written by hand.** `SDSButton.swift` and `SDSButton.kt` follow `variants.yaml` literally: start from `default`, then apply every matching configuration in file order. That order matters. For example, Neutral + Focus takes the 2 px outside ring from Focus and the red colour from Neutral + Focus.
- **Font:** Inter 3.19 (`assets/fonts/Inter-3.19-Variable.ttf`), the same file Storybook loads.

## What the spec did not carry

1. **Loading has no spinner.** The spec only hides the icon slots, but Figma shows a spinner icon before the label. React needed the same hand fix (`react/src/components/Button/component.tsx`).
2. **Icon Start is never connected.** The anatomy has one `container` element used on both sides of the label, and it is bound only to `iconEnd`. Taken literally, Icon End would show on both sides.
3. **The font version isn't recorded.** The typography token says "Inter", not which file. Inter 4 made every button 2 pt narrower; Inter 3.19 matches Figma.
4. **Hover and Focus are web states.** What they mean on a touch screen (pressed, keyboard focus) is a platform decision the spec cannot make.
5. **Figma sample text leaked into the spec.** The Focus and Loading configurations hard-code the content `x` and `Button`.
6. **Line height means the whole text box.** Figma's 16 px line height is the height of the text box. On both platforms the text box had to be fixed at 16, or the font's own spacing makes it taller. On Android it was 19.5 dp, making every button 3.5 dp too tall.

Gaps 1, 2 and 5 are spec defects that affect every platform, web included, so they are worth reporting to the CLI's support contact. Gaps 3, 4 and 6 need a small mapping file per platform: font file, state mapping and text-box rule.

## Traps found on the way

- **Android unit tests can't use Java's image classes** (`java.awt`, `javax.imageio`): the Android classpath hides them. That is why the diff is a separate Java program.
- **Paparazzi:** use `recordPaparazziDebug` to write images. `renderingMode = SHRINK` crops each render to the component, which makes it comparable with the Figma image.
- **Emulator screenshots are 1080 × 2400 pixels.** Tap coordinates for `adb shell input tap` are in those pixels, not in a scaled-down preview.
- **The Compose `Font` for a variable font** needs `FontVariation.weight(400)`, or Android may pick another weight.

## Publishing (recommendation, not done)

1. **Swift code: a Swift package in its own repository**, released with version numbers like 1.0.0. iOS apps add it by URL in Xcode. It needs its own repository because a Swift package must sit at the top of one.
2. **Android code: a library on GitHub Packages** (Maven), with the same version numbers.
3. **Reference documentation: DocC** (Apple's documentation tool) for Swift and Dokka for Kotlin. Both build static sites from code comments and can sit on GitHub Pages next to Storybook.
4. **Design documentation: an iOS and an Android tab on each component's Docusaurus page.** Each tab holds usage, a code snippet, the Figma-versus-native images and a link to the reference documentation. Both documentation sites should hold the same data.
5. **Visual catalogue: the demo apps**, shared through TestFlight (needs an Apple Developer account) and as an Android APK.

## Next steps

- Fix gaps 1, 2 and 5 in Figma or report them to the CLI's support contact, then regenerate the spec.
- Write the per-platform mapping file (gaps 3, 4 and 6).
- Generate the component code (spec to SwiftUI and Compose) instead of writing it by hand. This trial shows the spec has enough information once the gaps are fixed. The next component to try should have nested parts, such as Input Field.
