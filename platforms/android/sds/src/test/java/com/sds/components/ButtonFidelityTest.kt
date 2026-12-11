package com.sds.components

import app.cash.paparazzi.DeviceConfig
import app.cash.paparazzi.Paparazzi
import com.android.ide.common.rendering.api.SessionParams
import com.android.resources.Density
import org.junit.Rule
import org.junit.Test

/**
 * Renders every configuration that has a Figma baseline at 2x (XHIGH, 320 dpi, the Figma export
 * scale) with Android's own renderer (layoutlib, through Paparazzi). Run `./gradlew recordPaparazziDebug`;
 * the images land in sds/src/test/snapshots/images and platforms/tools/FidelityDiff.java compares them.
 */
class ButtonFidelityTest {
    private data class Case(val id: String, val v: ButtonVariant, val st: ButtonState, val size: ButtonSize)

    private val cases = listOf(
        Case("4185-3779", ButtonVariant.Primary, ButtonState.Default, ButtonSize.Medium),
        Case("4185-3787", ButtonVariant.Primary, ButtonState.Disabled, ButtonSize.Medium),
        Case("4185-3791", ButtonVariant.Neutral, ButtonState.Default, ButtonSize.Medium),
        Case("4185-3799", ButtonVariant.Neutral, ButtonState.Disabled, ButtonSize.Medium),
        Case("4185-3803", ButtonVariant.Subtle, ButtonState.Default, ButtonSize.Medium),
        Case("4185-3811", ButtonVariant.Subtle, ButtonState.Disabled, ButtonSize.Medium),
        Case("4185-3815", ButtonVariant.Primary, ButtonState.Default, ButtonSize.Small),
        Case("4185-3823", ButtonVariant.Primary, ButtonState.Disabled, ButtonSize.Small),
        Case("4185-3827", ButtonVariant.Neutral, ButtonState.Default, ButtonSize.Small),
        Case("4185-3835", ButtonVariant.Neutral, ButtonState.Disabled, ButtonSize.Small),
        Case("4185-3839", ButtonVariant.Subtle, ButtonState.Default, ButtonSize.Small),
        Case("4185-3847", ButtonVariant.Subtle, ButtonState.Disabled, ButtonSize.Small),
        Case("3065-15695", ButtonVariant.Primary, ButtonState.Loading, ButtonSize.Medium),
        Case("3065-15702", ButtonVariant.Neutral, ButtonState.Loading, ButtonSize.Medium),
        Case("3065-15709", ButtonVariant.Subtle, ButtonState.Loading, ButtonSize.Medium),
        Case("3065-15716", ButtonVariant.Primary, ButtonState.Loading, ButtonSize.Small),
        Case("3065-15723", ButtonVariant.Neutral, ButtonState.Loading, ButtonSize.Small),
        Case("3065-15730", ButtonVariant.Subtle, ButtonState.Loading, ButtonSize.Small),
    )

    @get:Rule
    val paparazzi = Paparazzi(
        deviceConfig = DeviceConfig.PIXEL_5.copy(density = Density.XHIGH, softButtons = false),
        renderingMode = SessionParams.RenderingMode.SHRINK,
        showSystemUi = false,
        theme = "android:Theme.Translucent.NoTitleBar",
    )

    @Test fun allBaselines() {
        for (c in cases) paparazzi.snapshot(name = c.id) {
            SDSButton("Button", onClick = {}, variant = c.v, size = c.size, state = c.st)
        }
    }
}
