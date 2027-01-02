<div align="center">

<a href="https://icons.d2studio.dev"><img src="https://icons.d2studio.dev/readme-assets/logo.png" alt="D2 icons" width="100%" /></a>

<br/>

### D2 icons – 18,800+ open-source icons for React Native

[![npm](https://img.shields.io/npm/v/@icons-d2/react-native?style=flat-square&label=%40icons-d2%2Freact-native&color=785CFF)](https://www.npmjs.com/package/@icons-d2/react-native)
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

18,838 icons from four open-source sets as typed components built on
[react-native-svg](https://github.com/software-mansion/react-native-svg). Works with Expo and react-native-web.

## Installation

```bash
npm install @icons-d2/react-native react-native-svg
# or
pnpm add @icons-d2/react-native react-native-svg
# or
yarn add @icons-d2/react-native react-native-svg
```

With Expo, add the peer dependency with `npx expo install react-native-svg`.

## Quick Start

```tsx
import HomeLinear from '@icons-d2/react-native/icons/home-linear'
import StarBold from '@icons-d2/react-native/icons/star-bold'

export function Example() {
  return (
    <>
      <HomeLinear />
      <StarBold size={20} strokeWidth={2} title="Favorite" />
    </>
  )
}
```

Named imports work too (`import { HomeLinear, StarBold } from '@icons-d2/react-native'`), but Metro does not
tree-shake, so the barrel pulls every icon into your bundle. Prefer the deep imports above:
`import HomeLinear from '@icons-d2/react-native/icons/home-linear'`.

## Options & Props

| Prop          | Type               | Default          | Notes                                                                   |
| ------------- | ------------------ | ---------------- | ----------------------------------------------------------------------- |
| `size`        | `number \| string` | `24`             | Width and height                                                        |
| `color`       | `ColorValue`       | `'currentColor'` | Any React Native color                                                  |
| `strokeWidth` | `number \| string` | set's native     | Stroked styles only. Solar `1.5`, Sticker `2`, Vadivam `1.5`              |
| `title`       | `string`           | —                | Accessibility label; without it the icon is hidden from screen readers |

Other props (`style`, `onPress`, `testID`, accessibility props, …) go to react-native-svg's `<Svg>`, and `ref` gives you
the `Svg` instance. With a `title` or `accessibilityLabel` the icon is `accessible` with role `image`; otherwise it is
excluded from the accessibility tree. Each component also has a static `iconName` (`HomeLinear.iconName === 'home-linear'`).

## Icon Sets

| Set | Import from | Icons | Styles | License |
| --- | --- | --- | --- | --- |
| [Solar](https://icon-sets.iconify.design/solar/) | `@icons-d2/react-native` | 10,157 | Linear, Line Duotone, Line Dual, Broken, Outline, Bold, Bold Duotone | CC BY 4.0 |
| [Pixelarticons](https://icon-sets.iconify.design/pixelarticons/) | `@icons-d2/react-native/pixelarticons` | 1,036 | Regular, Sharp, Solid | MIT |
| [withicons Sticker](https://icon-sets.iconify.design/withicons-sticker/) | `@icons-d2/react-native/sticker` | 1,000 | Sticker (multicolor) | MIT |
| [Vadivam](https://vadivam.praveenjuge.com) | `@icons-d2/react-native/vadivam` | 6,645 | Outline, Solid, Duotone | MIT |

Names can repeat across sets, so each set has its own entry point.

### Pixelarticons

[Pixelarticons](https://icon-sets.iconify.design/pixelarticons/) by Gerrit Halfmann (1,036 icons: 652 shapes in three
styles) live at the `/pixelarticons` subpath, with the same props as Solar. Names can repeat across sets, so each set
has its own entry point.

```tsx
import Home from '@icons-d2/react-native/pixelarticons/icons/home'
import MugSolid from '@icons-d2/react-native/pixelarticons/icons/mug-solid'

export function Coffee() {
  return (
    <>
      <Home />
      <MugSolid size={48} color="#ffb575" title="Coffee" />
    </>
  )
}
```

The barrel works too (`import { Home, HomeSharp, MugSolid } from '@icons-d2/react-native/pixelarticons'`); prefer deep
imports for the same Metro reason.

Regular has no name suffix (`home` → `Home`); Sharp adds `-sharp` (332 icons, `HomeSharp`) and Solid adds `-solid` (53
icons, `MugSolid`). The icons are filled shapes on a 24-unit pixel grid, so `strokeWidth` does nothing; sizes that are
multiples of 24 keep every pixel crisp. They paint in `currentColor`, so `color` works as for Solar.

### withicons Sticker

[withicons Sticker](https://icon-sets.iconify.design/withicons-sticker/) by Evergrow (1,000 icons in one style) lives at
the `/sticker` subpath.

```tsx
import Home from '@icons-d2/react-native/sticker/icons/home'

export function HomeTab() {
  return <Home size={48} strokeWidth={2.5} title="Home" />
}
```

The barrel is `@icons-d2/react-native/sticker`; prefer deep imports.

Names have no suffix (`home` → `Home`). The icons are multicolor: each keeps its own palette (dark outline, colored
line, white fill, shine, soft shadow, sparkles), so `color` has no effect. `strokeWidth` defaults to `2`, the colored
line; the outline (3.1) and shine (0.64) scale with it, so `strokeWidth={3}` thickens every stroke by the same ratio.

### Vadivam

[Vadivam](https://vadivam.praveenjuge.com) by Praveen Juge (6,645 icons: 2,215 shapes in three styles) lives at the
`/vadivam` subpath.

```tsx
import Bell from '@icons-d2/react-native/vadivam/icons/bell'

export function Notifications() {
  return <Bell size={48} color="#ffb575" strokeWidth={2.5} title="Notifications" />
}
```

The barrel is `@icons-d2/react-native/vadivam`; prefer deep imports.

Outline has no name suffix (`bell` → `Bell`); Solid adds `-solid` (`BellSolid`) and Duotone `-duotone` (`BellDuotone`).
The icons are painted in `currentColor`, so `color` works as for Solar. Outline and Duotone are strokes with round caps,
and `strokeWidth` defaults to `1.5`, as in Solar; Solid is filled shapes, so `strokeWidth` does nothing.

## Other Platforms

| Platform | Package | Install from |
| --- | --- | --- |
| React | [`@icons-d2/react`](https://www.npmjs.com/package/@icons-d2/react) | npm |
| Vue | [`@icons-d2/vue`](https://www.npmjs.com/package/@icons-d2/vue) | npm |
| Svelte | [`@icons-d2/svelte`](https://www.npmjs.com/package/@icons-d2/svelte) | npm |
| Angular | [`@icons-d2/angular`](https://www.npmjs.com/package/@icons-d2/angular) | npm |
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
