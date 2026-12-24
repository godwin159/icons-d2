// Better Aiko icons by Lucas Van De Weerd (MIT). Icon data lives in better_aiko_icons.dart and better_aiko/ (generated).
import 'package:flutter/widgets.dart';
import 'package:flutter_svg/flutter_svg.dart';

/// Vector data for one Better Aiko icon. Use the constants on `BetterAikoIcons`, for example `BetterAikoIcons.rocket`.
@immutable
class BetterAikoIconData {
  /// Creates icon data from an SVG document that paints with `currentColor`.
  const BetterAikoIconData(this.name, this.svg);

  /// Icon name, for example `rocket` or `file-code`.
  final String name;

  /// SVG document (24×24 viewBox) that paints with `currentColor`.
  final String svg;

  @override
  bool operator ==(Object other) => other is BetterAikoIconData && other.name == name;

  @override
  int get hashCode => name.hashCode;

  @override
  String toString() => 'BetterAikoIconData($name)';
}

/// The icon's SVG document with `currentColor` set to [color] (alpha ignored). Useful with other SVG APIs;
/// [BetterAikoIcon] uses it internally.
String betterAikoIconSvg(BetterAikoIconData icon, {Color color = const Color(0xFF000000)}) {
  final int rgb = color.toARGB32() & 0xFFFFFF;
  return icon.svg.replaceAll('currentColor', '#${rgb.toRadixString(16).padLeft(6, '0')}');
}

/// A Better Aiko icon widget.
///
/// ```dart
/// const BetterAikoIcon(BetterAikoIcons.rocket)
/// BetterAikoIcon(BetterAikoIcons.fileCode, size: 48, color: Colors.white, semanticLabel: 'Source file')
/// ```
///
/// Like Flutter's `Icon`, size and color default to the ambient `IconTheme` (24 and the theme's icon color).
/// Better Aiko icons are filled shapes: there is no stroke width to change.
/// Without [semanticLabel] the icon is excluded from semantics.
class BetterAikoIcon extends StatelessWidget {
  /// Creates a Better Aiko icon widget.
  const BetterAikoIcon(
    this.icon, {
    super.key,
    this.size,
    this.color,
    this.semanticLabel,
  });

  /// The canvas size.
  static const double defaultSize = 24;

  /// The icon to draw, for example `BetterAikoIcons.fileCode`.
  final BetterAikoIconData icon;

  /// Width and height in logical pixels. Defaults to `IconTheme.of(context).size`, then 24.
  final double? size;

  /// Icon color. Defaults to `IconTheme.of(context).color`, then black.
  final Color? color;

  /// Accessible label. With one the icon is announced as an image; without one it is excluded from semantics.
  final String? semanticLabel;

  @override
  Widget build(BuildContext context) {
    final IconThemeData iconTheme = IconTheme.of(context);
    final double iconSize = size ?? iconTheme.size ?? defaultSize;
    final Color iconColor = color ?? iconTheme.color ?? const Color(0xFF000000);
    final int alpha = (iconColor.toARGB32() >> 24) & 0xFF;

    Widget result = SvgPicture.string(
      betterAikoIconSvg(icon, color: iconColor),
      width: iconSize,
      height: iconSize,
      excludeFromSemantics: true,
    );
    if (alpha < 0xFF) {
      result = Opacity(opacity: alpha / 255.0, child: result);
    }
    result = SizedBox(width: iconSize, height: iconSize, child: result);

    final String? label = semanticLabel;
    if (label == null) {
      return ExcludeSemantics(child: result);
    }
    return Semantics(
      label: label,
      image: true,
      child: ExcludeSemantics(child: result),
    );
  }
}
