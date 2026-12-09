// Button, written by hand from specs/components/button/{api,variants,styling}.yaml.
// Spec gaps found while writing it are marked "GAP".
import SwiftUI

public struct SDSButton: View {
    public enum Variant: String, CaseIterable { case primary = "Primary", neutral = "Neutral", subtle = "Subtle" }
    public enum State: String, CaseIterable { case `default` = "Default", hover = "Hover", disabled = "Disabled", focus = "Focus", loading = "Loading" }
    public enum Size: String, CaseIterable { case medium = "Medium", small = "Small" }

    let label: String
    let variant: Variant
    let size: Size
    /// Forces a state for galleries and tests. When nil the state follows the real
    /// interaction: pressed shows Hover, keyboard focus shows Focus, `.disabled()` shows Disabled.
    let forcedState: State?
    let iconStart: String?
    let iconEnd: String?
    let action: () -> Void

    public init(_ label: String, variant: Variant = .primary, size: Size = .medium, state: State? = nil,
                iconStart: String? = nil, iconEnd: String? = nil, action: @escaping () -> Void = {}) {
        self.label = label; self.variant = variant; self.size = size; self.forcedState = state
        self.iconStart = iconStart; self.iconEnd = iconEnd; self.action = action
    }

    @Environment(\.isEnabled) private var isEnabled
    @FocusState private var focused: Bool

    public var body: some View {
        Button(action: action) { EmptyView() }
            .buttonStyle(Style(owner: self, focused: focused, enabled: isEnabled))
            .focused($focused)
            .disabled(forcedState == .disabled || forcedState == .loading)
            .accessibilityLabel(label)
    }

    struct Style: ButtonStyle {
        let owner: SDSButton
        let focused: Bool
        let enabled: Bool

        func makeBody(configuration: Configuration) -> some View {
            let state: State = owner.forcedState
                ?? (!enabled ? .disabled : focused ? .focus : configuration.isPressed ? .hover : .default)
            let s = ButtonLook.resolve(variant: owner.variant, state: state, size: owner.size)
            let shape = RoundedRectangle(cornerRadius: SDSSize.radius200, style: .continuous)
            return HStack(spacing: SDSSize.space200) {
                if state == .loading {
                    // GAP: the spec hides both icon slots while loading; Figma shows a loader before the label.
                    Glyph(name: "loader", color: s.icon)
                } else {
                    if let i = owner.iconStart { Glyph(name: i, color: s.icon) }
                }
                Text(state == .loading ? "Button" : owner.label)
                    .font(.custom("Inter", fixedSize: 16))
                    .lineSpacing(0)
                    .frame(height: 16) // Single Line/Body Base: 16 px line height
                    .foregroundStyle(s.text)
                    .fixedSize()
                if state != .loading, let i = owner.iconEnd { Glyph(name: i, color: s.icon) }
            }
            .padding(s.padding)
            .background(s.background.map { AnyShapeStyle($0) } ?? AnyShapeStyle(.clear), in: shape)
            .overlay {
                if let c = s.stroke {
                    if s.strokeOutside {
                        shape.inset(by: -s.strokeWidth / 2).stroke(c, lineWidth: s.strokeWidth)
                    } else {
                        shape.inset(by: s.strokeWidth / 2).stroke(c, lineWidth: s.strokeWidth)
                    }
                }
            }
            .contentShape(shape)
        }
    }
}

/// The resolved look of one variant/state/size, built in the same order as variants.yaml:
/// default first, then every matching configuration in file order.
struct ButtonLook {
    var background: Color? = SDSColor.backgroundBrandDefault
    var stroke: Color? = SDSColor.borderBrandDefault
    var strokeWidth: CGFloat = SDSSize.strokeBorder
    var strokeOutside = false
    var padding: CGFloat = SDSSize.space300
    var icon: Color = SDSColor.iconBrandOnBrand
    var text: Color = SDSColor.textBrandOnBrand

    static func resolve(variant v: SDSButton.Variant, state st: SDSButton.State, size: SDSButton.Size) -> ButtonLook {
        var l = ButtonLook()
        func disabledLook() {
            l.stroke = SDSColor.borderDisabledDefault; l.background = SDSColor.backgroundDisabledDefault
            l.icon = SDSColor.iconDisabledOnDisabled; l.text = SDSColor.textDisabledOnDisabled
        }
        func focusRing() { l.stroke = SDSColor.borderFocusDefault; l.strokeOutside = true; l.strokeWidth = SDSSize.strokeFocusRing }

        if size == .small { l.padding = SDSSize.space200 }
        if st == .hover { l.background = SDSColor.backgroundBrandHover }
        if st == .disabled { disabledLook() }
        if st == .focus { focusRing() }
        // Loading: the spec only hides the icon slots (see GAP in the view).
        if v == .neutral {
            l.stroke = SDSColor.borderNeutralSecondary; l.background = SDSColor.backgroundNeutralTertiary
            l.icon = SDSColor.iconDefaultDefault; l.text = SDSColor.textDefaultDefault
        }
        if v == .subtle {
            l.stroke = nil; l.strokeOutside = false; l.strokeWidth = SDSSize.strokeBorder; l.background = nil
            l.icon = SDSColor.iconDefaultDefault; l.text = SDSColor.textNeutralDefault
        }
        if v == .neutral && st == .hover { l.background = SDSColor.backgroundNeutralTertiaryHover }
        if v == .neutral && st == .disabled { disabledLook() }
        if v == .neutral && st == .focus { l.stroke = SDSColor.borderFocusDefault }
        if v == .subtle && st == .hover {
            l.stroke = SDSColor.borderDefaultDefault; l.strokeWidth = SDSSize.strokeBorder; l.text = SDSColor.textDefaultDefault
        }
        if v == .subtle && st == .disabled { disabledLook(); l.strokeWidth = SDSSize.strokeBorder }
        if v == .subtle && st == .focus { focusRing() }
        return l
    }
}

/// A 16 × 16 glyph from the asset catalogue (built from assets/icons/*.svg), tinted.
struct Glyph: View {
    let name: String
    let color: Color
    var body: some View {
        Image(name).renderingMode(.template).resizable().frame(width: 16, height: 16).foregroundStyle(color)
    }
}
