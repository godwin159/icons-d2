<div align="center">

<a href="https://icons.d2studio.dev"><img src="https://icons.d2studio.dev/readme-assets/logo.png" alt="D2 icons" width="100%" /></a>

<br/>

### D2 icons – 18,800+ open-source icons for your AI agent

[![npm](https://img.shields.io/npm/v/@icons-d2/mcp?style=flat-square&label=%40icons-d2%2Fmcp&color=785CFF)](https://www.npmjs.com/package/@icons-d2/mcp)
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

An [MCP](https://modelcontextprotocol.io) server for D2 icons. It lets an AI agent (Claude Code, Codex, Cursor,
GitHub Copilot, Gemini, Grok, Windsurf, Claude Desktop, or any MCP client) search 18,838 icons and get them as SVG or as ready-to-paste code for your platform.

It runs on your machine over stdio. The icon data ships inside the package, so it needs no network and no account.

## Installation

Requires Node 20 or later.

### From the terminal

Claude Code, Codex and Grok take the same command:

```bash
claude mcp add icons-d2 -- npx -y @icons-d2/mcp
codex mcp add icons-d2 -- npx -y @icons-d2/mcp
grok mcp add icons-d2 -- npx -y @icons-d2/mcp
```

Claude Code adds it to the current project; put `--scope user` before the name for every project. Codex saves it
in `~/.codex/config.toml` and Grok in `~/.grok/config.toml`, so both work in every project.

Gemini CLI takes the command without `--` (with it, Gemini fails with "Not enough non-option arguments"):

```bash
gemini mcp add icons-d2 npx -y @icons-d2/mcp
```

It adds the server to the current project once you trust the folder. Put `--scope user` before the name for every
project.

### In a config file

Cursor, Windsurf, Claude Desktop and most other clients read this entry:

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

| Client         | File                                                                         |
| -------------- | ---------------------------------------------------------------------------- |
| Cursor         | `.cursor/mcp.json` in the project, or `~/.cursor/mcp.json` for every project |
| Windsurf       | `~/.codeium/windsurf/mcp_config.json` (Manage MCPs, View raw config)         |
| Claude Desktop | `claude_desktop_config.json` (Settings, Developer, Edit Config)              |

If the file already lists servers, add the `icons-d2` entry next to them. Restart Claude Desktop, or press refresh in
Windsurf, after saving.

GitHub Copilot reads `.mcp.json` at the workspace root (or `~/.copilot/mcp-config.json` for every workspace) and
also needs a type and a tool list:

```json
{
  "mcpServers": {
    "icons-d2": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@icons-d2/mcp"],
      "tools": ["*"]
    }
  }
}
```

Browser-based builders such as v0, Lovable and Bolt only connect to remote MCP servers by URL, so they can't run
this one yet.

## Tools

| Tool | What it does |
| --- | --- |
| `list_icon_sets` | The four sets with their styles, icon counts, categories and licences. |
| `search_icons` | Searches names, aliases, categories and related words ("email" also finds `letter` and `inbox`), best match first. Returns one row per shape with the icon name for each style. Filters: `set`, `style`, `category`, `limit`. |
| `get_icon` | One icon as SVG plus install and usage code for a platform, other styles of the same shape, and the licence credit. Options: `set`, `platform`, `size`, `color`, `secondaryColor`, `strokeWidth`, `label`. |
| `list_animations` | The micro-animations in [`@icons-d2/animated`](../animated) and how to play one. |

`get_icon` platforms: `svg` (default), `react`, `react-native`, `vue`, `svelte`, `angular`, `astro`, `swift`,
`flutter`, `android`, `html-sprite`. The code matches each package's API in [Platforms](../../docs/platforms.md).

Ask your agent things like:

- "Add a bell icon to the notifications button" (it searches, picks a style and writes the import).
- "Give me the Solar trash icon in bold, 20px, as SwiftUI."
- "Which icons-d2 icons have animations?"

When a project mixes sets, the server tells the agent to give every stroked icon the same `strokeWidth` (Solar and Vadivam
default to 1.5, Sticker to 2).

At 16px and below, Solar and Vadivam icons come with `strokeWidth` 2, because 1.5 looks thin there. A width you ask for wins.

### Color

Icons come in one color, `currentColor`, so they follow your text color. The server tells the agent to keep that default
and not to pick colors itself. Only Sticker icons are multicolor.

For a two-color icon, ask for one: "Give me the Solar archive icon in bold duotone, blue and orange, for React." The agent
then passes `color` and `secondaryColor`. React, Vue, Svelte and Angular get them as props, other platforms as SVG.

## Icon sets and licences

| Set | Styles | License |
| --- | --- | --- |
| Solar (default) | Linear, Line Duotone, Line Dual, Broken, Outline, Bold, Bold Duotone | CC BY 4.0, credit required |
| Pixelarticons | Regular, Sharp, Solid | MIT |
| withicons Sticker | Sticker (multicolor) | MIT |
| Vadivam | Outline, Solid, Duotone | MIT |

Solar needs a credit line wherever you ship it. `get_icon` returns it, and the server tells the agent to pass it on.
See [LICENSE-ICONS.md](./LICENSE-ICONS.md).

## Other Platforms

| Platform | Package | Install from |
| --- | --- | --- |
| React | [`@icons-d2/react`](https://www.npmjs.com/package/@icons-d2/react) | npm |
| React Native | [`@icons-d2/react-native`](https://www.npmjs.com/package/@icons-d2/react-native) | npm |
| Vue | [`@icons-d2/vue`](https://www.npmjs.com/package/@icons-d2/vue) | npm |
| Svelte | [`@icons-d2/svelte`](https://www.npmjs.com/package/@icons-d2/svelte) | npm |
| Angular | [`@icons-d2/angular`](https://www.npmjs.com/package/@icons-d2/angular) | npm |
| SVG files | [`@icons-d2/svg`](https://www.npmjs.com/package/@icons-d2/svg) | npm |
| Animated icons | [`@icons-d2/animated`](https://www.npmjs.com/package/@icons-d2/animated) | npm |
| SwiftUI, UIKit, AppKit | [Setup guide](https://github.com/godwin159/icons-d2/tree/main/packages/swift#readme) | Swift Package Manager |
| Flutter | [Setup guide](https://github.com/godwin159/icons-d2/tree/main/packages/flutter#readme) | git |
| Android | [Setup guide](https://github.com/godwin159/icons-d2/tree/main/packages/android#readme) | JitPack |

## Develop

From the repo root, `pnpm build` generates `data/icons.json` (from the same icon data as every other package) and
builds the server. `pnpm --filter @icons-d2/mcp test` starts the built server over stdio and calls every tool.

To try your local build in Claude Code:

```bash
claude mcp add icons-d2-dev -- node /path/to/icons-d2/packages/mcp/dist/cli.js
```

The server is also a library: `import { createServer, loadSets, search, snippet } from '@icons-d2/mcp'`.
