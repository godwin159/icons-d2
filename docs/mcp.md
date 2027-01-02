# MCP server

`@icons-d2/mcp` is an [MCP](https://modelcontextprotocol.io) server that gives AI agents the whole icons-d2 library.
An agent can search the 18,838 icons, then get one as SVG or as code for the platform you work on, written the same
way as the examples in [Platforms](platforms.md).

It runs locally over stdio with the icon data bundled. No network, no account.

## Set up

Claude Code:

```bash
claude mcp add icons-d2 -- npx -y @icons-d2/mcp
```

Claude Desktop, Cursor and most other clients take the same JSON entry:

```json
{
  "mcpServers": {
    "icons-d2": {
      "command": "npx",
      "args": ["-y", "@icons-d2/mcp"]
    }
  }
}
```

## Tools

- `list_icon_sets`: the sets, their styles, icon counts, categories and licences.
- `search_icons`: `query`, plus optional `set`, `style`, `category` and `limit`. One row per shape, best match first,
  with the icon name of each style. Whole-word name matches come first, then related words: "email" also finds `letter`
  and `inbox`. It searches words, not what an icon looks like.
- `get_icon`: `name`, plus optional `set`, `platform`, `size`, `color`, `secondaryColor`, `strokeWidth` and
  `label`. Returns the install
  line, the usage code, the SVG, the shape's other styles, a note when `@icons-d2/animated` has a motion for it, and
  the licence credit.
- `list_animations`: the motions in [`@icons-d2/animated`](animated.md) and how to play or bake one.

Platforms for `get_icon`: `svg`, `react`, `react-native`, `vue`, `svelte`, `angular`, `astro`, `swift`, `flutter`,
`android` and `html-sprite`.

Some options don't apply everywhere, and `get_icon` says so in `notes`:

- Sticker icons keep their own colors, so `color` is left out.
- Filled styles (Solar Outline, Bold, Bold Duotone, Pixelarticons, Vadivam Solid) ignore `strokeWidth`.
- Astro, Android and sprites keep each set's stroke width fixed.
- Swift, Flutter and Android convert `#rrggbb` colors. Other color syntaxes are left out there.

## Color

Icons come in one color, `currentColor`, which follows your text color. The server tells the agent to keep that default,
to pass `color` only when you name one, and to use plain styles (Solar Linear or Bold) unless you ask for another.
Only Sticker icons are multicolor.

For a two-color icon, ask for one. The agent then passes `secondaryColor`, which colors the second part of a two-tone icon:
Solar Line Dual, Line Duotone and Bold Duotone, and Vadivam Duotone. React, Vue, Svelte and Angular get it as a prop. On
other platforms, `get_icon` returns the two-color icon as SVG.

## Small sizes

At 16px and below, a 1.5 stroke looks thin. `get_icon` then returns Solar and Vadivam icons with `strokeWidth` 2, unless you
ask for another width. Astro, Android and sprites can't change the stroke, so `get_icon` says so and returns the heavier
icon as SVG.

## Mixing sets

Solar and Vadivam draw at a stroke width of 1.5, Sticker at 2. The server tells the agent to pass one `strokeWidth` for
every stroked icon when a project mixes sets: the width the project already uses, or 1.5 (2 at 16px and below). It also asks the agent not to
mix Pixelarticons or Sticker with other sets unless you ask. This is guidance, so check the result.

## Licence credit

Solar is CC BY 4.0, so a project that ships Solar icons must credit 480 Design. `get_icon` returns the credit line
with every icon, and the server's instructions tell the agent to keep it. See [License](license.md).
