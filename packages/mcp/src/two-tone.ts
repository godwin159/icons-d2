// Two-color icons, drawn only when get_icon is asked for a secondaryColor. Every other icon is plain currentColor.
import type { Icon } from './data.js'
import { withSecondColor } from './second-color.js'

type Element = [tag: string, attrs: Record<string, string>, children: Element[]]

const TWO_TONE_STYLES = new Set(['line-dual', 'line-duotone', 'bold-duotone', 'duotone'])

/** Whether the icon has a second part to color. A few icons in two-tone styles, such as Vadivam's `check-duotone`, don't. */
export const hasSecondPart = (icon: Icon) => TWO_TONE_STYLES.has(icon.style) && /\s(?:data-color|opacity)="/.test(icon.body)

/** Reads the generated bodies: tags and double-quoted attributes, no text. */
function parse(body: string): Element[] {
  const top: Element[] = []
  const stack = [top]
  for (const [, close, tag, attrs, selfClosing] of body.matchAll(/<(\/?)([a-zA-Z]+)((?:\s+[a-zA-Z][\w:-]*="[^"]*")*)\s*(\/?)>/g)) {
    if (close) {
      stack.pop()
      continue
    }
    const element: Element = [tag, Object.fromEntries([...attrs.matchAll(/([a-zA-Z][\w:-]*)="([^"]*)"/g)].map(a => [a[1], a[2]])), []]
    stack[stack.length - 1].push(element)
    if (!selfClosing) stack.push(element[2])
  }
  return top
}

type Painted = ReturnType<typeof withSecondColor>

const write = (nodes: Painted): string =>
  nodes
    .map(([tag, attrs, children]) => {
      const open = `<${tag}${Object.entries(attrs).map(([k, v]) => ` ${k}="${v}"`).join('')}`
      return children?.length ? `${open}>${write(children)}</${tag}>` : `${open}/>`
    })
    .join('')

/** The icon's markup with its second part in `color`, which must already be escaped for an attribute. */
export const twoColorBody = (icon: Icon, color: string) => write(withSecondColor(parse(icon.body), icon.name, color))
