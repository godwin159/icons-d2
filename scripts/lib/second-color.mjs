// The generator's copy of packages/icons/src/second-color.ts, for packages whose markup is written out at build time
// (Svelte). `pnpm test:packages` checks that both give the same artwork.
const TWO_TONE = /-(?:line-dual|line-duotone|bold-duotone|duotone)$/
const KEEP_ORDER =
  /^(?:(?:wheel|history-2|phone|record-minimalistic)-line-(?:dual|duotone)|(?:book-bookmark-minimalistic|book-minimalistic|music-note-4)-bold-duotone)$/

const isSecond = ([, attrs]) => 'data-color' in attrs || 'opacity' in attrs

function paint(node, color, inherited, second, reorder) {
  const [tag, attrs, children] = node
  if (tag === 'defs' || tag === 'mask' || tag === 'clipPath') return node
  const now = { fill: attrs.fill ?? inherited.fill, stroke: attrs.stroke ?? inherited.stroke }
  const starts = !second && isSecond(node)
  const out = { ...attrs }
  if (second || starts) {
    delete out.opacity
    for (const key of ['fill', 'stroke']) if ((starts ? now[key] : attrs[key]) === 'currentColor') out[key] = color
  }
  return [tag, out, paintAll(children, color, now, second || starts, reorder)]
}

function paintAll(nodes, color, inherited, second, reorder) {
  const ordered = reorder && !second ? [...nodes.filter(isSecond), ...nodes.filter(n => !isSecond(n))] : nodes
  return ordered.map(n => paint(n, color, inherited, second, reorder))
}

/** An icon's elements with the second part painted `color` and moved behind the main one; unchanged for one-tone icons. */
export function withSecondColor(elements, name, color) {
  const hasSecond = nodes => nodes.some(n => isSecond(n) || hasSecond(n[2]))
  return TWO_TONE.test(name) && hasSecond(elements) ? paintAll(elements, color, {}, false, !KEEP_ORDER.test(name)) : elements
}
