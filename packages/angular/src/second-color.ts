// The same file lives in packages/icons, packages/vue and packages/angular, which share no runtime. Keep them identical:
// `pnpm test:packages` compares them, and packages/svelte's output, against each other.

type Node = readonly [tag: string, attrs: Readonly<Record<string, string>>, children?: readonly Node[]]
type Paint = { fill?: string; stroke?: string }

/** Styles drawn in two tones, by the end of the icon name. */
const TWO_TONE = /-(?:line-dual|line-duotone|bold-duotone|duotone)$/
/** Icons whose main shape would cover most of the second part if that part moved behind it. */
const KEEP_ORDER =
  /^(?:(?:wheel|history-2|phone|record-minimalistic)-line-(?:dual|duotone)|(?:book-bookmark-minimalistic|book-minimalistic|music-note-4)-bold-duotone)$/

const isSecond = ([, attrs]: Node) => 'data-color' in attrs || 'opacity' in attrs

function paint(node: Node, color: string, inherited: Paint, second: boolean, reorder: boolean): Node {
  const [tag, attrs, children] = node
  // Masks and clip paths are shapes, not paint.
  if (tag === 'defs' || tag === 'mask' || tag === 'clipPath') return node
  const now: Paint = { fill: attrs.fill ?? inherited.fill, stroke: attrs.stroke ?? inherited.stroke }
  const starts = !second && isSecond(node)
  let out = attrs
  if (second || starts) {
    const { opacity: _, ...rest } = attrs
    out = rest
    // The second part often inherits its paint from a group it shares with the main part, so it needs its own.
    for (const key of ['fill', 'stroke'] as const) if ((starts ? now[key] : attrs[key]) === 'currentColor') out = { ...out, [key]: color }
  }
  return children ? [tag, out, paintAll(children, color, now, second || starts, reorder)] : [tag, out]
}

function paintAll(nodes: readonly Node[], color: string, inherited: Paint, second: boolean, reorder: boolean): Node[] {
  const ordered = reorder && !second ? [...nodes.filter(isSecond), ...nodes.filter(n => !isSecond(n))] : nodes
  return ordered.map(n => paint(n, color, inherited, second, reorder))
}

/**
 * A two-tone icon's nodes with its second part in `color`: at full strength, and behind the main part so the main
 * outline stays whole. Icons in other styles come back unchanged.
 */
export function withSecondColor(nodes: readonly Node[], iconName: string, color: string | undefined): readonly Node[] {
  return color && TWO_TONE.test(iconName) ? paintAll(nodes, color, {}, false, !KEEP_ORDER.test(iconName)) : nodes
}
