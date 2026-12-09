// Button, written by hand from specs/components/button/{api,variants,styling}.yaml.
// Same resolution order as the SwiftUI version: default, then matching configurations in file order.
// Spec gaps are marked "GAP".
package com.sds.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.focusable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsFocusedAsState
import androidx.compose.foundation.interaction.collectIsHoveredAsState
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.wrapContentHeight
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.ExperimentalTextApi
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.PlatformTextStyle
import androidx.compose.ui.text.style.LineHeightStyle
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontVariation
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.sds.R
import com.sds.tokens.SDSColors
import com.sds.tokens.SDSSize

enum class ButtonVariant { Primary, Neutral, Subtle }
enum class ButtonState { Default, Hover, Disabled, Focus, Loading }
enum class ButtonSize { Medium, Small }

/** Single Line/Body Base: Inter 3.19, 400, 16/16. */
@OptIn(ExperimentalTextApi::class)
private val BodyBase = TextStyle(
    fontFamily = FontFamily(Font(R.font.inter_3_19, FontWeight.Normal,
        variationSettings = FontVariation.Settings(FontVariation.weight(400)))),
    fontWeight = FontWeight.Normal, fontSize = 16.sp, lineHeight = 16.sp,
    // Figma line height is the whole box: no font padding, trim the extra leading.
    platformStyle = PlatformTextStyle(includeFontPadding = false),
    lineHeightStyle = LineHeightStyle(LineHeightStyle.Alignment.Center, LineHeightStyle.Trim.Both),
)

private data class ButtonLook(
    val background: Color?, val stroke: Color?, val strokeWidth: Dp, val strokeOutside: Boolean,
    val padding: Dp, val icon: Color, val text: Color,
)

private fun resolve(c: SDSColors, v: ButtonVariant, st: ButtonState, size: ButtonSize): ButtonLook {
    var l = ButtonLook(c.backgroundBrandDefault, c.borderBrandDefault, SDSSize.strokeBorder, false,
        SDSSize.space300, c.iconBrandOnBrand, c.textBrandOnBrand)
    fun disabled() = l.copy(stroke = c.borderDisabledDefault, background = c.backgroundDisabledDefault,
        icon = c.iconDisabledOnDisabled, text = c.textDisabledOnDisabled)
    fun focusRing() = l.copy(stroke = c.borderFocusDefault, strokeOutside = true, strokeWidth = SDSSize.strokeFocusRing)

    if (size == ButtonSize.Small) l = l.copy(padding = SDSSize.space200)
    if (st == ButtonState.Hover) l = l.copy(background = c.backgroundBrandHover)
    if (st == ButtonState.Disabled) l = disabled()
    if (st == ButtonState.Focus) l = focusRing()
    if (v == ButtonVariant.Neutral) l = l.copy(stroke = c.borderNeutralSecondary, background = c.backgroundNeutralTertiary,
        icon = c.iconDefaultDefault, text = c.textDefaultDefault)
    if (v == ButtonVariant.Subtle) l = l.copy(stroke = null, strokeOutside = false, strokeWidth = SDSSize.strokeBorder,
        background = null, icon = c.iconDefaultDefault, text = c.textNeutralDefault)
    if (v == ButtonVariant.Neutral && st == ButtonState.Hover) l = l.copy(background = c.backgroundNeutralTertiaryHover)
    if (v == ButtonVariant.Neutral && st == ButtonState.Disabled) l = disabled()
    if (v == ButtonVariant.Neutral && st == ButtonState.Focus) l = l.copy(stroke = c.borderFocusDefault)
    if (v == ButtonVariant.Subtle && st == ButtonState.Hover) l = l.copy(stroke = c.borderDefaultDefault,
        strokeWidth = SDSSize.strokeBorder, text = c.textDefaultDefault)
    if (v == ButtonVariant.Subtle && st == ButtonState.Disabled) l = disabled().copy(strokeWidth = SDSSize.strokeBorder)
    if (v == ButtonVariant.Subtle && st == ButtonState.Focus) l = focusRing()
    return l
}

/**
 * @param state forces a state for galleries and tests. When null the state follows the real
 * interaction: pressed or pointer hover shows Hover, focus shows Focus, enabled = false shows Disabled.
 * @param iconStart, iconEnd drawable resource ids (glyphs from assets/icons).
 */
@Composable
fun SDSButton(
    label: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    variant: ButtonVariant = ButtonVariant.Primary,
    size: ButtonSize = ButtonSize.Medium,
    enabled: Boolean = true,
    state: ButtonState? = null,
    iconStart: Int? = null,
    iconEnd: Int? = null,
) {
    val source = remember { MutableInteractionSource() }
    val pressed by source.collectIsPressedAsState()
    val hovered by source.collectIsHoveredAsState()
    val focused by source.collectIsFocusedAsState()
    val st = state ?: when {
        !enabled -> ButtonState.Disabled
        focused -> ButtonState.Focus
        pressed || hovered -> ButtonState.Hover
        else -> ButtonState.Default
    }
    val l = resolve(SDSColors(isSystemInDarkTheme()), variant, st, size)
    val shape = RoundedCornerShape(SDSSize.radius200)
    val interactive = enabled && st != ButtonState.Disabled && st != ButtonState.Loading

    var m = modifier
    // Outside stroke (focus ring) is drawn around the shape; inside stroke within it.
    if (l.stroke != null && l.strokeOutside) m = m.border(BorderStroke(l.strokeWidth, l.stroke),
        RoundedCornerShape(SDSSize.radius200 + l.strokeWidth)).padding(l.strokeWidth)
    m = m.clip(shape)
    if (l.background != null) m = m.background(l.background, shape)
    if (l.stroke != null && !l.strokeOutside) m = m.border(BorderStroke(l.strokeWidth, l.stroke), shape)
    m = m.clickable(interactionSource = source, indication = null, enabled = interactive,
        role = Role.Button, onClick = onClick).focusable(interactive, source).padding(l.padding)

    Row(m, horizontalArrangement = Arrangement.spacedBy(SDSSize.space200), verticalAlignment = Alignment.CenterVertically) {
        if (st == ButtonState.Loading) {
            // GAP: the spec hides both icon slots while loading; Figma shows a loader before the label.
            Glyph(R.drawable.loader, l.icon)
        } else if (iconStart != null) Glyph(iconStart, l.icon)
        Text(if (st == ButtonState.Loading) "Button" else label, style = BodyBase, color = l.text, maxLines = 1,
            // Single Line/Body Base: the box is exactly the 16 px line height, as in Figma.
            modifier = Modifier.height(16.dp).wrapContentHeight(Alignment.CenterVertically, unbounded = true))
        if (st != ButtonState.Loading && iconEnd != null) Glyph(iconEnd, l.icon)
    }
}

@Composable
private fun Glyph(id: Int, tint: Color) =
    Icon(painterResource(id), contentDescription = null, tint = tint, modifier = Modifier.size(16.dp))
