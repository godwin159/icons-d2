<div align="center">

<br/>

<a href="https://icons.d2studio.dev"><img src="https://icons.d2studio.dev/readme-assets/logo.png" alt="D2 icons" width="240" /></a>

<br/>

### D2 icons – 14,200+ open-source icons as plain SVG files and sprites

[![npm](https://img.shields.io/npm/v/@icons-d2/svg?style=flat-square&label=%40icons-d2%2Fsvg&color=785CFF)](https://www.npmjs.com/package/@icons-d2/svg)
[![Docs](https://img.shields.io/badge/Docs-icons.d2studio.dev-785CFF?style=flat-square)](https://icons.d2studio.dev/docs/installation)
[![License](https://img.shields.io/badge/License-MIT%20%2B%20CC%20BY%204.0-785CFF?style=flat-square)](https://github.com/godwin159/icons-d2/blob/main/LICENSE-ICONS.md)

</div>

<br/>

[Solar](https://icon-sets.iconify.design/solar/), [Pixelarticons](https://icon-sets.iconify.design/pixelarticons/),
[withicons Sticker](https://icon-sets.iconify.design/withicons-sticker/) and [Vadivam](https://icon-sets.iconify.design/vadivam/)
icons as plain SVG files and per-style sprites, for stacks without a component package: plain HTML, server templates,
CSS, Rails, Django, Laravel, Astro, design tools.

```bash
npm i @icons-d2/svg
```

## Files

- `svg/<name>.svg` — one file per icon, e.g. `svg/bell-linear.svg`. 24×24 viewBox, drawn in `currentColor`.
- `sprite/<style>.svg` — one sprite per style (`linear`, `line-duotone`, `broken`, `outline`, `bold`, `bold-duotone`),
  with a `<symbol id="<shape>">` per icon.
- `manifest.json` — every icon's name, shape, style and category.

Solar is at the package root. The other sets have the same layout (`svg/`, `sprite/`, `manifest.json`) in their own
folder, because names can repeat across sets:

| Set | Folder | Sprites |
| --- | ------ | ------- |
| [Pixelarticons](#pixelarticons) (1,036 icons) | `pixelarticons/` | `regular`, `sharp`, `solid` |
| [withicons Sticker](#withicons-sticker) (1,000 icons) | `sticker/` | `sticker` |
| [Vadivam](#vadivam) (2,070 icons) | `vadivam/` | `outline` |

## Usage

Inline the file, or reference a sprite symbol:

```html
<svg width="24" height="24" aria-hidden="true"><use href="/icons/linear.svg#bell" /></svg>
```

Icons use `currentColor` (except withicons Sticker), so set `color` on the icon or its parent. Copy the sprite you
need into your static assets; browsers only resolve `<use href>` for same-origin files.

## Pixelarticons

`pixelarticons/svg/<name>.svg` (`home.svg`, `home-sharp.svg`, `mug-solid.svg`) and `pixelarticons/sprite/<style>.svg`.
Regular has no name suffix; Sharp (332 icons) adds `-sharp` and Solid (53 icons) `-solid`. The icons are filled pixel
shapes in `currentColor`, with no strokes; sizes that are multiples of 24 keep every pixel crisp.

## withicons Sticker

`sticker/svg/<name>.svg` (`home.svg`, `search.svg`, no suffix) and one sprite, `sticker/sprite/sticker.svg`. These icons
are multicolor: each file keeps its own palette (dark outline, colored line, white fill, shine, soft shadow, sparkles)
instead of `currentColor`, so CSS `color` does not change them. The colored line is drawn at stroke width 2, the outline
at 3.1 and the shine at 0.64.

## Vadivam

`vadivam/svg/<name>.svg` (`bell.svg`, `mail-check.svg`, no suffix) and one sprite, `vadivam/sprite/outline.svg`. The
icons are single-color strokes with round caps in `currentColor`, drawn at stroke width 2.

## License

- Code and tooling: MIT (`LICENSE`).
- Icons (`LICENSE-ICONS.md`):
  - **Solar by 480 Design, CC BY 4.0** (package root). Credit the authors when you share the icons.
  - **Pixelarticons by Gerrit Halfmann, MIT** (`pixelarticons/`), **withicons Sticker by Evergrow, MIT** (`sticker/`)
    and **Vadivam by Praveen Juge, MIT** (`vadivam/`). Keep each set's copyright and permission notice with copies of
    the icons; no visible credit is required.
