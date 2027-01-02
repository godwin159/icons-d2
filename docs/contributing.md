# Contributing

How icons-d2 is built and how to change it.

## Repository layout

```text
icons-d2/
├─ packages/
│  ├─ icons/                  the React package (@icons-d2/react)
│  │  └─ src/create-icon.ts   the shared component factory (hand-written)
│  ├─ react-native/, vue/, svelte/, angular/, svg/
│  ├─ swift/, flutter/, android/
│  ├─ animated/               @icons-d2/animated (one file per icon in src/icons/)
│  └─ mcp/                    @icons-d2/mcp, the MCP server (data/ is generated)
├─ icons/<set>/               static icons drawn for this library, merged into that set
├─ scripts/
│  ├─ generate-icons.mjs      icon data (all four sets) → package modules
│  ├─ lib/                    icon set definitions (icon-sets.mjs) and shared helpers
│  └─ targets/                one generator per platform
├─ docs/
├─ Package.swift              SwiftPM manifest for packages/swift
└─ LICENSE, LICENSE-ICONS.md
```

## Develop

```bash
git clone https://github.com/godwin159/icons-d2
cd icons-d2
pnpm install
pnpm build        # generates icons and builds the packages
pnpm check        # build + typecheck + lint
```

Root scripts:

- `pnpm generate`: runs `scripts/generate-icons.mjs`.
- `pnpm build:icons`: `pnpm generate`, then builds every package in `packages/`.
- `pnpm build`: same as `pnpm build:icons`.
- `pnpm typecheck`: type-checks every package.
- `pnpm lint`: runs oxlint.
- `pnpm check:packages`: checks every built npm package: icon counts, exports, tarball contents, README header.
- `pnpm check`: build, typecheck, lint and `check:packages`.
- `pnpm test:packages`: checks `secondaryColor` in React, Vue, Svelte and the MCP server, then runs the Angular and MCP
  tests.

To generate only some platforms, name their targets:

```bash
node scripts/generate-icons.mjs react vue
```

## Add an icon

Both kinds are one file drop. The generator finds the file, and the exports, types, manifests, MCP data and package
builds follow from it. There is no list to update.

### Static

1. Save the drawing as `icons/<set>/<name>.svg`, where `<set>` is `solar`, `pixelarticons`, `withicons-sticker` or
   `vadivam`. For example `icons/solar/rocket-launch-linear.svg`.
   - One `<svg>` with `viewBox="0 0 24 24"`, drawn in `currentColor` (Sticker icons keep their own colors).
   - The name is kebab-case and unused in that set. Solar names end in their style: `-linear`, `-line-duotone`,
     `-line-dual`, `-broken`, `-outline`, `-bold` or `-bold-duotone`. Vadivam's Solid and Duotone names end in `-solid`
     and `-duotone`.
   - Optional: `data-category="Astronomy"` on the `<svg>` sets its category. Without it the category is `Other`.
2. Run `pnpm check`. The icon is now in every package: `RocketLaunchLinear` in `@icons-d2/react`,
   `svg/rocket-launch-linear.svg` in `@icons-d2/svg`, and so on.

### Animated

1. Add `packages/animated/src/icons/<id>.ts`. `<id>` is the Solar icon's name, plus a variant when that icon already has
   a motion: `bell-linear`, `arrow-right-linear-nudge`.

   ```ts
   import { blink, EASE_IN_OUT, move, partsOf } from '../lib/motion.js'
   import { defineMotion } from '../types.js'

   export default defineMotion({
     label: 'Tip',
     trigger: 'hover', // or 'press', 'toggle', 'hold'
     play(svg, { reduced }) {
       if (reduced) return blink(svg)
       const [body] = partsOf(svg)
       return [move(body, [0, 12, 0].map(d => ({ transform: `rotate(${d}deg)` })), { duration: 500, easing: EASE_IN_OUT })]
     },
   })
   ```

2. Only when the motion needs shapes the Solar icon doesn't have, or there is no such Solar icon, add the artwork next to
   it as `<id>.svg`.
3. Run `pnpm check`. The icon is exported as `<Id>Animated`, importable from `@icons-d2/animated/icons/<id>`, and listed
   in `MOTIONS`, the README table and the MCP server.

### Release

Bump `version` in the `package.json` of each package that changed, then follow
[Publish to npm](../README.md#publish-to-npm). `@icons-d2/mcp` also states its version in `src/server.ts`.

## Where the icons come from

`scripts/generate-icons.mjs` reads each set from Iconify's [icon-sets](https://github.com/iconify/icon-sets) data
(`@iconify-json/solar`, `@iconify-json/pixelarticons` and `@iconify-json/withicons-sticker`) or, for Vadivam, from the
author's `vadivam` npm package, all pinned in the root `package.json`, and writes every platform's modules. Each file in
`scripts/targets/` generates one platform. Sets are defined in `scripts/lib/icon-sets.mjs`.

1. To update a set, bump its data package, run `pnpm build:icons`, and check the generator's output count. To add a
   set, add it to `icon-sets.mjs`, plus its section in `LICENSE-ICONS.md`.
2. Missing icon or a drawing bug? Report it to the set's authors
   ([480 Design](https://www.figma.com/community/file/1166831539721848736),
   [Gerrit Halfmann](https://github.com/halfmage/pixelarticons),
   [Evergrow](https://github.com/withevergrow/withicons),
   [Praveen Juge](https://github.com/praveenjuge/vadivam)) or to
   [Iconify](https://github.com/iconify/icon-sets/issues).
3. Changes to the component API go in `create-icon.ts` and the generator together.

## Pull requests

- Run `pnpm check` before opening a PR.
- Keep generated files out of commits. The exception is the Swift, Flutter and Android sources: SwiftPM, pub and
  Gradle read them from git, so they are committed.
- Keep each set's license notice intact in the packages and in `LICENSE-ICONS.md`.
