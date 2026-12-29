// BetterAikoIcons: Better Aiko icons by Lucas Van De Weerd (MIT), drawn natively with Core Graphics and SwiftUI.
// The static members (`BetterAikoIcon.rocket`, ...) live in Generated/, written by
// scripts/targets/swift.mjs. Parsing and drawing are shared with the other icon modules (IconsD2Core).
import CoreGraphics
import Foundation
import IconsD2Core

/// One Better Aiko icon. Use the generated static members: `BetterAikoIcon.rocket`, `BetterAikoIcon.fileCode`, ...
///
/// Better Aiko icons are outlines expanded to filled shapes, so there is no stroke width to change. Nothing
/// is parsed until the icon is first drawn; parsed icons are kept in a small cache.
public struct BetterAikoIcon: Hashable, Sendable {
  /// The canvas: 24×24 points.
  public static let defaultSize: CGFloat = 24

  /// Icon name, for example `"rocket"` or `"file-code"`.
  public let name: String
  let data: StaticString

  /// Creates an icon from generated vector data. You normally use the generated static members instead; the data
  /// format is internal to this package and may change between versions.
  public init(name: String, data: StaticString) {
    self.name = name
    self.data = data
  }

  public static func == (lhs: BetterAikoIcon, rhs: BetterAikoIcon) -> Bool { lhs.name == rhs.name }
  public func hash(into hasher: inout Hasher) { hasher.combine(name) }

  private static let cache = IconNodeCache()

  /// Parsed drawing nodes (cached).
  var nodes: [IconNode] { BetterAikoIcon.cache.nodes(name: name, data: data) }
}

// MARK: - Core Graphics

extension BetterAikoIcon {
  /// Draws the icon into `rect` (scaled to fit, centered) of a context whose origin is top-left with y pointing down
  /// (UIKit contexts, flipped AppKit contexts). Clipped to the icon's 24×24 canvas.
  ///
  /// - Parameter color: Fill color.
  public func draw(in context: CGContext, rect: CGRect, color: CGColor) {
    IconRenderer.draw(nodes, in: context, rect: rect, color: color, strokeScale: 1)
  }

  /// Renders the icon to a bitmap of `size × scale` pixels.
  public func cgImage(
    size: CGFloat = BetterAikoIcon.defaultSize,
    scale: CGFloat = 1,
    color: CGColor = CGColor(red: 0, green: 0, blue: 0, alpha: 1)
  ) -> CGImage? {
    IconRenderer.cgImage(nodes, size: size, scale: scale, color: color, strokeScale: 1)
  }
}
