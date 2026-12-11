package com.sds.demo

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.background
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawingPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Text
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.sds.R
import com.sds.components.ButtonSize
import com.sds.components.ButtonState
import com.sds.components.ButtonVariant
import com.sds.components.SDSButton

/** Button gallery: every state forced, then live buttons. Follows the phone's light or dark setting. */
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            val dark = isSystemInDarkTheme()
            val fg = if (dark) Color.White else Color.Black
            var taps by remember { mutableIntStateOf(0) }
            Column(
                Modifier.fillMaxSize().background(if (dark) Color.Black else Color.White)
                    .safeDrawingPadding().verticalScroll(rememberScrollState()).padding(12.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                Text("Button · Compose from the spec", color = fg, fontSize = 18.sp, fontWeight = FontWeight.Bold)
                Text("Live: press, focus with a keyboard (Tab)", color = fg, fontSize = 13.sp, fontWeight = FontWeight.Bold)
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    SDSButton("Save", onClick = { taps++ }, iconStart = R.drawable.star)
                    SDSButton("Cancel", onClick = { taps++ }, variant = ButtonVariant.Neutral)
                    SDSButton("Close", onClick = { taps++ }, variant = ButtonVariant.Subtle, iconEnd = R.drawable.x)
                }
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
                    SDSButton("Off", onClick = {}, enabled = false)
                    Text("Taps: $taps", color = fg, fontSize = 13.sp)
                }
                for (size in ButtonSize.entries) {
                    Text(size.name, color = fg, fontSize = 13.sp, fontWeight = FontWeight.Bold)
                    for (st in ButtonState.entries) {
                        Row(horizontalArrangement = Arrangement.spacedBy(6.dp), verticalAlignment = Alignment.CenterVertically) {
                            Text(st.name, color = fg, fontSize = 11.sp, modifier = Modifier.width(50.dp))
                            for (v in ButtonVariant.entries) SDSButton("Button", onClick = {}, variant = v, size = size, state = st)
                        }
                    }
                }
            }
        }
    }
}
