import SwiftUI

/// Renders each Button configuration at 2x (the Figma export scale), compares it with the
/// bundled Figma baseline (testing/visual/figma/components/button) and writes
/// Documents/fidelity.json plus the renders. Runs when launched with -fidelity.
enum Fidelity {
    // Figma node -> configuration (worked out by looking at the baselines).
    static let cases: [(String, SDSButton.Variant, SDSButton.State, SDSButton.Size, String?)] = [
        ("4185-3779", .primary, .default, .medium, nil), ("4185-3787", .primary, .disabled, .medium, nil),
        ("4185-3791", .neutral, .default, .medium, nil), ("4185-3799", .neutral, .disabled, .medium, nil),
        ("4185-3803", .subtle, .default, .medium, nil), ("4185-3811", .subtle, .disabled, .medium, nil),
        ("4185-3815", .primary, .default, .small, nil), ("4185-3823", .primary, .disabled, .small, nil),
        ("4185-3827", .neutral, .default, .small, nil), ("4185-3835", .neutral, .disabled, .small, nil),
        ("4185-3839", .subtle, .default, .small, nil), ("4185-3847", .subtle, .disabled, .small, nil),
        ("3065-15695", .primary, .loading, .medium, nil), ("3065-15702", .neutral, .loading, .medium, nil),
        ("3065-15709", .subtle, .loading, .medium, nil), ("3065-15716", .primary, .loading, .small, nil),
        ("3065-15723", .neutral, .loading, .small, nil), ("3065-15730", .subtle, .loading, .small, nil),
    ]

    @MainActor static func run() {
        let docs = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0]
        var rows: [[String: Any]] = []
        for (id, v, st, size, _) in cases {
            let view = SDSButton("Button", variant: v, size: size, state: st).environment(\.colorScheme, .light)
            let r = ImageRenderer(content: view)
            r.scale = 2
            guard let mine = r.cgImage,
                  let url = Bundle.main.url(forResource: id, withExtension: "png"),
                  let figma = UIImage(contentsOfFile: url.path)?.cgImage else { continue }
            try? UIImage(cgImage: mine).pngData()?.write(to: docs.appendingPathComponent("swift-\(id).png"))
            let (pct, sameSize) = diff(mine, figma)
            rows.append(["id": id, "variant": v.rawValue, "state": st.rawValue, "size": size.rawValue,
                         "swift": "\(mine.width)x\(mine.height)", "figma": "\(figma.width)x\(figma.height)",
                         "sameSize": sameSize, "diffPercent": (pct * 100).rounded() / 100])
        }
        let data = try! JSONSerialization.data(withJSONObject: rows, options: [.prettyPrinted, .sortedKeys])
        try? data.write(to: docs.appendingPathComponent("fidelity.json"))
    }

    /// Share of pixels whose RGBA (on white) differs by more than 16/255 on any channel,
    /// over the larger of the two canvases.
    static func diff(_ a: CGImage, _ b: CGImage) -> (Double, Bool) {
        let w = max(a.width, b.width), h = max(a.height, b.height)
        func px(_ img: CGImage) -> [UInt8] {
            var buf = [UInt8](repeating: 0, count: w * h * 4)
            let ctx = CGContext(data: &buf, width: w, height: h, bitsPerComponent: 8, bytesPerRow: w * 4,
                                space: CGColorSpace(name: CGColorSpace.sRGB)!,
                                bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
            ctx.setFillColor(UIColor.white.cgColor); ctx.fill(CGRect(x: 0, y: 0, width: w, height: h))
            ctx.draw(img, in: CGRect(x: 0, y: h - img.height, width: img.width, height: img.height))
            return buf
        }
        let pa = px(a), pb = px(b)
        var bad = 0
        for i in stride(from: 0, to: pa.count, by: 4) {
            for c in 0..<3 where abs(Int(pa[i + c]) - Int(pb[i + c])) > 16 { bad += 1; break }
        }
        return (Double(bad) / Double(w * h) * 100, a.width == b.width && a.height == b.height)
    }
}
