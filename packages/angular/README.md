<div align="center">

<a href="https://icons.d2studio.dev"><img src="https://icons.d2studio.dev/readme-assets/logo.png" alt="D2 icons" width="100%" /></a>

<br/>

### D2 icons – 18,800+ open-source icons for Angular

[![npm](https://img.shields.io/npm/v/@icons-d2/angular?style=flat-square&label=%40icons-d2%2Fangular&color=785CFF)](https://www.npmjs.com/package/@icons-d2/angular)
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

18,838 icons from four open-source sets, drawn by one standalone `<solar-icon>` component. Icons are plain data objects,
so your bundle only gets the ones you import. Works with server-side rendering.

## Installation

```bash
npm install @icons-d2/angular
# or
pnpm add @icons-d2/angular
# or
yarn add @icons-d2/angular
```

## Quick Start

Requires Angular 17.1 or later (signal inputs).

```ts
import { Component } from '@angular/core'
import { BellLinear, HomeBold, SolarIcon } from '@icons-d2/angular'

@Component({
  selector: 'app-example',
  imports: [SolarIcon],
  template: `
    <solar-icon [icon]="BellLinear" />
    <solar-icon [icon]="HomeBold" [size]="20" title="Home" />
    <solar-icon [icon]="BellLinear" size="1.5rem" [strokeWidth]="2" label="Notifications" />
  `,
})
export class Example {
  protected readonly BellLinear = BellLinear
  protected readonly HomeBold = HomeBold
}
```

On Angular 17 and 18, also add `standalone: true` to the component.

## Options & Props

| Input         | Type               | Default          | Notes                                                       |
| ------------- | ------------------ | ---------------- | ----------------------------------------------------------- |
| `icon`        | `SolarIconData`    | (required)       | Any icon export of any set, e.g. `BellLinear`, `MugSolid`   |
| `size`        | `number \| string` | `24`             | Width and height                                            |
| `color`       | `string`           | `'currentColor'` | Any CSS color                                               |
| `secondaryColor` | `string` | — | Second part of two-tone icons: Solar Line Dual, Line Duotone, Bold Duotone; Vadivam Duotone |
| `strokeWidth` | `number \| string` | set's native     | Stroked styles only. Solar `1.5`, Sticker `2`, Vadivam `1.5`  |
| `title`       | `string`           | —                | Accessible name as `<title>` (also shows as a tooltip)      |
| `label`       | `string`           | —                | Accessible name as `aria-label`, no tooltip                 |

With a `title` or `label` the `<svg>` gets `role="img"`; without one it is `aria-hidden`. The host `<solar-icon>`
element is `display: inline-flex`; put classes and styles on it, and the icon follows its text color.

Deep imports work too: `import { BellLinear } from '@icons-d2/angular/icons/bell-linear'`.

## Icon Sets

| Set | Import from | Icons | Styles | License |
| --- | --- | --- | --- | --- |
| [Solar](https://icon-sets.iconify.design/solar/) | `@icons-d2/angular` | 10,157 | Linear, Line Duotone, Line Dual, Broken, Outline, Bold, Bold Duotone | CC BY 4.0 |
| [Pixelarticons](https://icon-sets.iconify.design/pixelarticons/) | `@icons-d2/angular/pixelarticons` | 1,036 | Regular, Sharp, Solid | MIT |
| [withicons Sticker](https://icon-sets.iconify.design/withicons-sticker/) | `@icons-d2/angular/sticker` | 1,000 | Sticker (multicolor) | MIT |
| [Vadivam](https://vadivam.praveenjuge.com) | `@icons-d2/angular/vadivam` | 6,645 | Outline, Solid, Duotone | MIT |

Names can repeat across sets, so each set has its own entry point.

### Pixelarticons

[Pixelarticons](https://icon-sets.iconify.design/pixelarticons/) by Gerrit Halfmann (1,036 icons: 652 shapes in three
styles) live at the `/pixelarticons` subpath, with the same props as Solar. Names can repeat across sets, so each set
has its own entry point.

```ts
import { Component } from '@angular/core'
import { Home, MugSolid, SolarIcon } from '@icons-d2/angular/pixelarticons'

@Component({
  selector: 'app-coffee',
  imports: [SolarIcon],
  template: `
    <solar-icon [icon]="Home" />
    <solar-icon [icon]="MugSolid" [size]="48" color="#ffb575" title="Coffee" />
  `,
})
export class Coffee {
  protected readonly Home = Home
  protected readonly MugSolid = MugSolid
}
```

Deep imports: `import { Home } from '@icons-d2/angular/pixelarticons/icons/home'`.

Regular has no name suffix (`home` → `Home`); Sharp adds `-sharp` (332 icons, `HomeSharp`) and Solid adds `-solid` (53
icons, `MugSolid`). The icons are filled shapes on a 24-unit pixel grid, so `strokeWidth` does nothing; sizes that are
multiples of 24 keep every pixel crisp. They paint in `currentColor`, so `color` works as for Solar.

### withicons Sticker

[withicons Sticker](https://icon-sets.iconify.design/withicons-sticker/) by Evergrow (1,000 icons in one style) lives at
the `/sticker` subpath.

```ts
import { Component } from '@angular/core'
import { Home, SolarIcon } from '@icons-d2/angular/sticker'

@Component({
  selector: 'app-home-tab',
  imports: [SolarIcon],
  template: `<solar-icon [icon]="Home" [size]="48" [strokeWidth]="2.5" title="Home" />`,
})
export class HomeTab {
  protected readonly Home = Home
}
```

Deep imports: `import { Home } from '@icons-d2/angular/sticker/icons/home'`. Each Sticker data object carries
`baseStrokeWidth: 2`.

Names have no suffix (`home` → `Home`). The icons are multicolor: each keeps its own palette (dark outline, colored
line, white fill, shine, soft shadow, sparkles), so `color` has no effect. `strokeWidth` defaults to `2`, the colored
line; the outline (3.1) and shine (0.64) scale with it, so `[strokeWidth]="3"` thickens every stroke by the same ratio.

### Vadivam

[Vadivam](https://vadivam.praveenjuge.com) by Praveen Juge (6,645 icons: 2,215 shapes in three styles) lives at the
`/vadivam` subpath.

```ts
import { Component } from '@angular/core'
import { Bell, SolarIcon } from '@icons-d2/angular/vadivam'

@Component({
  selector: 'app-notifications',
  imports: [SolarIcon],
  template: `<solar-icon [icon]="Bell" [size]="48" color="#ffb575" [strokeWidth]="2.5" title="Notifications" />`,
})
export class Notifications {
  protected readonly Bell = Bell
}
```

Deep imports: `import { Bell } from '@icons-d2/angular/vadivam/icons/bell'`.

Outline has no name suffix (`bell` → `Bell`); Solid adds `-solid` (`BellSolid`) and Duotone `-duotone` (`BellDuotone`).
The icons are painted in `currentColor`, so `color` works as for Solar. Outline and Duotone are strokes with round caps,
and `strokeWidth` defaults to `1.5`, as in Solar; Solid is filled shapes, so `strokeWidth` does nothing. For a
second color in Duotone, pass `secondaryColor`.

## Other Platforms

| Platform | Package | Install from |
| --- | --- | --- |
| React | [`@icons-d2/react`](https://www.npmjs.com/package/@icons-d2/react) | npm |
| React Native | [`@icons-d2/react-native`](https://www.npmjs.com/package/@icons-d2/react-native) | npm |
| Vue | [`@icons-d2/vue`](https://www.npmjs.com/package/@icons-d2/vue) | npm |
| Svelte | [`@icons-d2/svelte`](https://www.npmjs.com/package/@icons-d2/svelte) | npm |
| SVG files | [`@icons-d2/svg`](https://www.npmjs.com/package/@icons-d2/svg) | npm |
| Animated icons | [`@icons-d2/animated`](https://www.npmjs.com/package/@icons-d2/animated) | npm |
| AI agents (MCP) | [`@icons-d2/mcp`](https://www.npmjs.com/package/@icons-d2/mcp) | npm |
| SwiftUI, UIKit, AppKit | [Setup guide](https://github.com/godwin159/icons-d2/tree/main/packages/swift#readme) | Swift Package Manager |
| Flutter | [Setup guide](https://github.com/godwin159/icons-d2/tree/main/packages/flutter#readme) | git |
| Android | [Setup guide](https://github.com/godwin159/icons-d2/tree/main/packages/android#readme) | JitPack |

## License

- Code: MIT (`LICENSE`).
- Icons (`LICENSE-ICONS.md`):
  - **Solar by 480 Design, CC BY 4.0** (package root). Credit the authors when you share the icons.
  - **Pixelarticons by Gerrit Halfmann, MIT** (`/pixelarticons`). Keep the copyright and permission notice with copies
    of the icons; no visible credit is required.
  - **withicons Sticker by Evergrow, MIT** (`/sticker`). Keep the copyright and permission notice with copies of the
    icons; no visible credit is required.
  - **Vadivam by Praveen Juge, MIT** (`/vadivam`). Keep the copyright and permission notice with copies of the icons;
    no visible credit is required.
