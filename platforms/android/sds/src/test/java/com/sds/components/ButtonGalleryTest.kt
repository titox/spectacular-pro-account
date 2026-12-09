package com.sds.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import app.cash.paparazzi.DeviceConfig
import app.cash.paparazzi.Paparazzi
import com.android.resources.NightMode
import com.sds.R
import org.junit.Rule
import org.junit.Test

/** The same gallery as the iOS demo app: rows are states, columns are variants, per size. */
class ButtonGalleryTest {
    @get:Rule
    val paparazzi = Paparazzi(deviceConfig = DeviceConfig.PIXEL_5, theme = "android:Theme.Material.Light.NoActionBar")

    @Composable
    private fun Gallery(dark: Boolean) {
        val fg = if (dark) Color.White else Color.Black
        Column(
            Modifier.background(if (dark) Color.Black else Color.White).padding(12.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp),
        ) {
            Text("Button · Compose from the spec", color = fg, fontSize = 18.sp, fontWeight = FontWeight.Bold)
            for (size in ButtonSize.entries) {
                Text(size.name, color = fg, fontSize = 13.sp, fontWeight = FontWeight.Bold)
                for (st in ButtonState.entries) {
                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp), verticalAlignment = Alignment.CenterVertically) {
                        Text(st.name, color = fg, fontSize = 11.sp, modifier = Modifier.width(50.dp))
                        for (v in ButtonVariant.entries) SDSButton("Button", onClick = {}, variant = v, size = size, state = st)
                    }
                }
            }
            Text("With icons", color = fg, fontSize = 13.sp, fontWeight = FontWeight.Bold)
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                SDSButton("Save", onClick = {}, iconStart = R.drawable.star)
                SDSButton("Close", onClick = {}, variant = ButtonVariant.Subtle, iconEnd = R.drawable.x)
                SDSButton("Off", onClick = {}, enabled = false)
            }
        }
    }

    @Test fun light() = paparazzi.snapshot { Gallery(dark = false) }

    @Test fun dark() {
        paparazzi.unsafeUpdateConfig(DeviceConfig.PIXEL_5.copy(nightMode = NightMode.NIGHT))
        paparazzi.snapshot { Gallery(dark = true) }
    }
}
