# Sizing and color

24px grid, 20px live area. Examples use the React package, `@icons-d2/react`.

## The grid

Solar icons sit on a 24 × 24 canvas with 2px padding on each side, leaving a 20px live area. Icons line up with text
without extra margins. The default size fits 16px text. `size` scales the whole canvas, padding included.

## Pairing with text

| Icon size | Text size | Where |
| --- | --- | --- |
| 16px | 12–13px | Dense tables, inputs, inline labels |
| 20px | 14–15px | Buttons, menus, navigation |
| 24px (default) | 16px | Toolbars, list rows, standalone actions |
| 32px and up | Headings | Empty states, feature tiles, marketing |

To match the font size, pass `size="1em"` (or `1.25em` for a bit larger).

## Stroke at small sizes

Solar's line styles and Vadivam's Outline and Duotone draw at 1.5 units: 1px at 16px, 3px at 48px. At 16px and below, use
`strokeWidth={2}`; the components don't change it for you. Above 40px, try `1.25`. All strokes in an icon scale together.

## Color

- Icons use `currentColor`, so they match the text. Set `color` on a parent, use `text-*`, or pass `color`.
- Duotone styles draw the second layer in the same color, fainter: 50% opacity in Solar, 15% or 30% in Vadivam.
- For a second color, pass `secondaryColor` to a two-tone icon in React, Vue, Svelte or Angular. Without it the icon
  stays one color. On other platforms, use a two-color SVG: copy one from https://icons.d2studio.dev/icons, or ask
  `get_icon` in the [MCP server](mcp.md) for one.
