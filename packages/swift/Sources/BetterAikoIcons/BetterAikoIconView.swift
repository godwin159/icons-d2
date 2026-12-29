#if canImport(SwiftUI)
import IconsD2Core
import SwiftUI

/// A Better Aiko icon as a SwiftUI view, drawn as vectors at any size.
///
/// ```swift
/// BetterAikoIconView(.rocket)                                  // 24 pt, current foreground style
/// BetterAikoIconView(.fileCode, size: 48, color: .orange, label: "Source file")
/// ```
///
/// Without `color` the icon uses the current foreground style (`.foregroundStyle(...)`, `.tint` in buttons, ...).
/// Without `label` it is hidden from VoiceOver, like a decorative image.
public struct BetterAikoIconView: View {
  let icon: BetterAikoIcon
  let size: CGFloat
  let color: Color?
  let label: String?

  /// - Parameters:
  ///   - icon: The icon, for example `.rocket` or `.fileCode`.
  ///   - size: Width and height in points. Default 24.
  ///   - color: Icon color. Default `nil`: the current foreground style.
  ///   - label: Accessibility label. With one the icon is an accessibility image; without, it is hidden.
  public init(_ icon: BetterAikoIcon, size: CGFloat = BetterAikoIcon.defaultSize, color: Color? = nil, label: String? = nil) {
    self.icon = icon
    self.size = size
    self.color = color
    self.label = label
  }

  public var body: some View {
    IconCanvasView(nodes: icon.nodes, size: size, color: color, strokeScale: 1, label: label)
  }
}

extension Image {
  /// A Better Aiko icon as a template `Image`, for APIs that need an `Image` (tab items, `Label`, toolbars, menus).
  /// It is rendered once to a 3× bitmap and tints like an SF Symbol; prefer `BetterAikoIconView` elsewhere.
  ///
  /// - Parameters:
  ///   - size: Point size. Default 24.
  ///   - label: Accessibility label. Without one the image is decorative.
  public init(betterAiko icon: BetterAikoIcon, size: CGFloat = BetterAikoIcon.defaultSize, label: String? = nil) {
    let scale: CGFloat = 3
    self = IconRenderer.templateImage(icon.cgImage(size: size, scale: scale), scale: scale, label: label)
  }
}
#endif
