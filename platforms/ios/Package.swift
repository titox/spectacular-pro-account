// swift-tools-version:5.9
// Swift package for the design system's native components, used for the DocC API reference.
// The demo app (DemoApp.swift, Fidelity.swift) is built separately by build.sh.
import PackageDescription

let package = Package(
    name: "SDS",
    platforms: [.iOS(.v17)],
    products: [.library(name: "SDS", targets: ["SDS"])],
    targets: [
        .target(
            name: "SDS",
            path: "SDSDemo",
            exclude: ["DemoApp.swift", "Fidelity.swift"]
        )
    ]
)
