// What the playground shows, in order. Each entry is one file in ./demos and
// the registry items it demonstrates; titles and descriptions come from
// registry.json, so the page and `shadcn-vue add` never disagree.
import registry from "../../../registry.json"

type Item = { name: string; title: string; description: string; registryDependencies?: string[] }
const items = new Map((registry.items as Item[]).map((i) => [i.name, i]))

export type Entry = {
  id: string
  title: string
  description: string
  /** Registry items to install for this demo. */
  items: string[]
  /** Laid out by UI SDK's web.css underneath, with Kiln refinements on top. */
  refined: boolean
  /** Registry text is English; the playground's own text is Chinese. */
  lang: "en" | "zh-Hant"
}
export type Group = { title: string; entries: Entry[] }

function entry(id: string, extra: Partial<Entry> = {}): Entry {
  const names = extra.items ?? [id]
  const first = items.get(names[0])
  if (!first) throw new Error(`catalog: no registry item named ${names[0]}`)
  return {
    id,
    title: first.title,
    description: first.description,
    items: names,
    refined: names.some((n) => items.get(n)?.registryDependencies?.some((d) => d.includes("kiln-bridge"))),
    lang: extra.description ? "zh-Hant" : "en",
    ...extra,
  }
}

export const groups: Group[] = [
  {
    title: "基礎",
    entries: ["button", "icon", "badge", "card", "avatar", "separator", "label"].map((id) => entry(id)),
  },
  {
    title: "表單",
    entries: [
      entry("form", {
        title: "Field 與基本控制項",
        description:
          "一張完整的表單：Field 的標籤、說明與錯誤訊息，加上 Input、Textarea、Radio、Switch、Checkbox。錯誤一定附文字，不只靠顏色。",
        items: ["field", "input", "textarea", "radio", "switch", "checkbox"],
      }),
      ...[
        "select", "combobox", "autocomplete", "number-input", "password-input", "otp-input", "date-input",
        "time-input", "slider", "segmented-control", "toggle", "rating", "file-input", "token-input",
        "trigger-menu", "color-picker",
      ].map((id) => entry(id)),
    ],
  },
  {
    title: "浮層",
    entries: ["dialog", "alert-dialog", "popover", "drawer", "tooltip", "hover-card", "menu", "menubar", "command"].map(
      (id) => entry(id),
    ),
  },
  {
    title: "導覽與揭露",
    entries: ["navigation-menu", "tabs", "accordion", "collapsible", "pagination", "stepper", "toolbar", "tree", "listbox"].map(
      (id) => entry(id),
    ),
  },
  {
    title: "回饋",
    entries: ["toast", "callout", "progress", "meter"].map((id) => entry(id)),
  },
  {
    title: "長文與內容",
    entries: ["prose", "timeline", "scroll-area", "carousel"].map((id) => entry(id)),
  },
  {
    title: "日期與工具",
    entries: ["calendar", "date-picker", "resizable", "image-cropper", "waterfall"].map((id) => entry(id)),
  },
  {
    title: "主題",
    entries: [
      entry("kiln-bridge", {
        title: "直接使用 UI SDK",
        description:
          "沒有經過 Kiln 包裝的 UI SDK 元件，也會透過 kiln-bridge 拿到 Kiln 的顏色、圓角、字型與圖示。Calendar、Carousel 這類 refined 元件也是這樣排版的。",
      }),
    ],
  },
]

export const entries = groups.flatMap((g) => g.entries)
export const itemCount = (registry.items as Item[]).length
export const registryBase = "https://raw.githubusercontent.com/SoWiEee/kiln-ui/main/public/r"
