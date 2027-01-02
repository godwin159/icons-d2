<div align="center">

<a href="https://icons.d2studio.dev"><img src="https://icons.d2studio.dev/readme-assets/logo.png" alt="D2 icons" width="100%" /></a>

<br/>

### D2 icons – 18,800+ open-source icons as plain SVG files and sprites

[![npm](https://img.shields.io/npm/v/@icons-d2/svg?style=flat-square&label=%40icons-d2%2Fsvg&color=785CFF)](https://www.npmjs.com/package/@icons-d2/svg)
[![Docs](https://img.shields.io/badge/Docs-icons.d2studio.dev-785CFF?style=flat-square)](https://icons.d2studio.dev/docs/installation)
[![License](https://img.shields.io/badge/License-MIT%20%2B%20CC%20BY%204.0-785CFF?style=flat-square)](https://github.com/godwin159/icons-d2/blob/main/LICENSE-ICONS.md)

<br/>

<img src="https://cdn.jsdelivr.net/npm/@icons-d2/svg@0.1.0/sticker/svg/home.svg" alt="" width="36" height="36" />&nbsp;
<img src="https://cdn.jsdelivr.net/npm/@icons-d2/svg@0.1.0/sticker/svg/search.svg" alt="" width="36" height="36" />&nbsp;
<img src="https://cdn.jsdelivr.net/npm/@icons-d2/svg@0.1.0/sticker/svg/heart.svg" alt="" width="36" height="36" />&nbsp;
<img src="https://cdn.jsdelivr.net/npm/@icons-d2/svg@0.1.0/sticker/svg/star.svg" alt="" width="36" height="36" />&nbsp;
<img src="https://cdn.jsdelivr.net/npm/@icons-d2/svg@0.1.0/sticker/svg/bell.svg" alt="" width="36" height="36" />&nbsp;
<img src="https://cdn.jsdelivr.net/npm/@icons-d2/svg@0.1.0/sticker/svg/camera.svg" alt="" width="36" height="36" />&nbsp;
<img src="https://cdn.jsdelivr.net/npm/@icons-d2/svg@0.1.0/sticker/svg/calendar.svg" alt="" width="36" height="36" />&nbsp;
<img src="https://cdn.jsdelivr.net/npm/@icons-d2/svg@0.1.0/sticker/svg/gift.svg" alt="" width="36" height="36" />&nbsp;
<img src="https://cdn.jsdelivr.net/npm/@icons-d2/svg@0.1.0/sticker/svg/rocket.svg" alt="" width="36" height="36" />&nbsp;
<img src="https://cdn.jsdelivr.net/npm/@icons-d2/svg@0.1.0/sticker/svg/cloud.svg" alt="" width="36" height="36" />&nbsp;

</div>

<br/>

18,838 icons from four open-source sets as SVG files and per-style sprites, for stacks without a component package: plain
HTML, CSS, server templates, Rails, Django, Laravel, Astro, design tools.

## Installation

```bash
npm install @icons-d2/svg
# or
pnpm add @icons-d2/svg
# or
yarn add @icons-d2/svg
```

## Quick Start

Copy the files you need into your static assets, then use an icon as an image, inline its markup, or reference a sprite
symbol:

```html
<img src="/icons/bell-linear.svg" width="24" height="24" alt="" />

<svg width="24" height="24" aria-hidden="true"><use href="/icons/linear.svg#bell" /></svg>
```

Icons use `currentColor` (except withicons Sticker), so set `color` on an inlined or sprite icon, or on its parent.
Browsers only resolve `<use href>` for same-origin files.

### CDN / HTML

No install or build step:

```html
<img src="https://cdn.jsdelivr.net/npm/@icons-d2/svg@0.2.0/svg/bell-linear.svg" width="24" height="24" alt="" />
```

## Files

- `svg/<name>.svg` — one file per icon, e.g. `svg/bell-linear.svg`. 24×24 viewBox, drawn in `currentColor`.
- `sprite/<style>.svg` — one sprite per style (`linear`, `line-duotone`, `broken`, `outline`, `bold`, `bold-duotone`),
  with a `<symbol id="<shape>">` per icon.
- `manifest.json` — every icon's name, shape, style and category.

## Icon Sets

| Set | Folder | Icons | Styles | License |
| --- | --- | --- | --- | --- |
| [Solar](https://icon-sets.iconify.design/solar/) | package root | 10,157 | Linear, Line Duotone, Line Dual, Broken, Outline, Bold, Bold Duotone | CC BY 4.0 |
| [Pixelarticons](https://icon-sets.iconify.design/pixelarticons/) | `pixelarticons/` | 1,036 | Regular, Sharp, Solid | MIT |
| [withicons Sticker](https://icon-sets.iconify.design/withicons-sticker/) | `sticker/` | 1,000 | Sticker (multicolor) | MIT |
| [Vadivam](https://vadivam.praveenjuge.com) | `vadivam/` | 6,645 | Outline, Solid, Duotone | MIT |

Names can repeat across sets, so each set has its own folder.

### Pixelarticons

`pixelarticons/svg/<name>.svg` (`home.svg`, `home-sharp.svg`, `mug-solid.svg`) and `pixelarticons/sprite/<style>.svg`.
Regular has no name suffix; Sharp (332 icons) adds `-sharp` and Solid (53 icons) `-solid`. The icons are filled pixel
shapes in `currentColor`, with no strokes; sizes that are multiples of 24 keep every pixel crisp.

### withicons Sticker

`sticker/svg/<name>.svg` (`home.svg`, `search.svg`, no suffix) and one sprite, `sticker/sprite/sticker.svg`. These icons
are multicolor: each file keeps its own palette (dark outline, colored line, white fill, shine, soft shadow, sparkles)
instead of `currentColor`, so CSS `color` does not change them. The colored line is drawn at stroke width 2, the outline
at 3.1 and the shine at 0.64.

### Vadivam

`vadivam/svg/<name>.svg` (`bell.svg`, `bell-solid.svg`, `bell-duotone.svg`) and `vadivam/sprite/<style>.svg`. Outline
has no name suffix; Solid adds `-solid` and Duotone `-duotone`. The icons are drawn in `currentColor`: Outline and
Duotone as strokes with round caps at stroke width 1.5, Solid as filled shapes.

## Other Platforms

| Platform | Package | Install from |
| --- | --- | --- |
| React | [`@icons-d2/react`](https://www.npmjs.com/package/@icons-d2/react) | npm |
| React Native | [`@icons-d2/react-native`](https://www.npmjs.com/package/@icons-d2/react-native) | npm |
| Vue | [`@icons-d2/vue`](https://www.npmjs.com/package/@icons-d2/vue) | npm |
| Svelte | [`@icons-d2/svelte`](https://www.npmjs.com/package/@icons-d2/svelte) | npm |
| Angular | [`@icons-d2/angular`](https://www.npmjs.com/package/@icons-d2/angular) | npm |
| Animated icons | [`@icons-d2/animated`](https://www.npmjs.com/package/@icons-d2/animated) | npm |
| AI agents (MCP) | [`@icons-d2/mcp`](https://www.npmjs.com/package/@icons-d2/mcp) | npm |
| SwiftUI, UIKit, AppKit | [Setup guide](https://github.com/godwin159/icons-d2/tree/main/packages/swift#readme) | Swift Package Manager |
| Flutter | [Setup guide](https://github.com/godwin159/icons-d2/tree/main/packages/flutter#readme) | git |
| Android | [Setup guide](https://github.com/godwin159/icons-d2/tree/main/packages/android#readme) | JitPack |

## License

- Code and tooling: MIT (`LICENSE`).
- Icons (`LICENSE-ICONS.md`):
  - **Solar by 480 Design, CC BY 4.0** (package root). Credit the authors when you share the icons.
  - **Pixelarticons by Gerrit Halfmann, MIT** (`pixelarticons/`), **withicons Sticker by Evergrow, MIT** (`sticker/`)
    and **Vadivam by Praveen Juge, MIT** (`vadivam/`). Keep each set's copyright and permission notice with copies of
    the icons; no visible credit is required.
