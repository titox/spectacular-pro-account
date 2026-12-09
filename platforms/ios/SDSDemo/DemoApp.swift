import SwiftUI

@main
struct DemoApp: App {
    init() {
        registerInter()
        if CommandLine.arguments.contains("-fidelity") { Fidelity.run() }
    }
    var body: some Scene { WindowGroup { Gallery() } }
}

struct Gallery: View {
    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 20) {
                Text("Button · SwiftUI from the spec").font(.headline)
                section("Light").environment(\.colorScheme, .light)
                section("Dark").environment(\.colorScheme, .dark)
                Text("Live (press, or disable)").font(.subheadline.bold())
                HStack(spacing: 12) {
                    SDSButton("Save", iconStart: "star") {}
                    SDSButton("Cancel", variant: .neutral) {}
                    SDSButton("Close", variant: .subtle, iconEnd: "x") {}
                }
                HStack(spacing: 12) { SDSButton("Off") {}.disabled(true) }
            }
            .padding(16)
        }
    }

    func section(_ title: String) -> some View {
        VStack(alignment: .leading, spacing: 10) {
            Text(title).font(.subheadline.bold())
            // Rows are states, columns are variants, so everything fits a phone width.
            ForEach(SDSButton.Size.allCases, id: \.self) { size in
                Text(size.rawValue).font(.caption.bold())
                Grid(alignment: .leading, horizontalSpacing: 10, verticalSpacing: 8) {
                    ForEach(SDSButton.State.allCases, id: \.self) { st in
                        GridRow {
                            Text(st.rawValue).font(.caption2).frame(width: 52, alignment: .leading)
                            ForEach(SDSButton.Variant.allCases, id: \.self) { v in
                                SDSButton("Button", variant: v, size: size, state: st)
                            }
                        }
                    }
                }.padding(.vertical, 3)
            }
        }
        .padding(10)
        .background(Color(uiColor: .systemBackground))
    }
}

/// Registers the bundled Inter font (assets/fonts/Inter-3.19-Variable.ttf, the version Storybook uses).
func registerInter() {
    guard let url = Bundle.main.url(forResource: "Inter-3.19-Variable", withExtension: "ttf") else { return }
    CTFontManagerRegisterFontsForURL(url as CFURL, .process, nil)
}
