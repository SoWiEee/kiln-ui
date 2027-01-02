// What the playground shows, in order. Each entry is one file in ./demos and
// the registry items it demonstrates. Titles come from registry.json, so the
// page and `shadcn-vue add` name things the same way; registry descriptions are
// English for the CLI, so the page writes its own in Chinese (zh below).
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
  /** The title's language: registry titles are English component names. */
  lang: "en" | "zh-Hant"
}
export type Group = { title: string; entries: Entry[] }

const zh: Record<string, string> = {
  button: "主要、次要、文字與危險四種樣式，兩種尺寸。按下時微微下沉，送出中會擋住重複點擊。",
  icon: "Keyline 線條圖示，用 CSS mask 畫，顏色跟著文字走。純裝飾時對輔助技術隱藏。",
  badge: "標示狀態或分類的小標籤。顏色只是輔助，文字本身要說清楚。",
  card: "放一段相關內容的紙面，圓角與陰影都來自 Kiln 的語意變數。",
  avatar: "頭像。圖片載入失敗時改顯示名字縮寫，三種尺寸。",
  separator: "1px 細線，水平或垂直，會告訴輔助技術方向。",
  label: "幫控制項命名。點標籤等於點到它的控制項。",
  select: "從固定選項中選一個。鍵盤可以打字跳到選項，清單開在觸發按鈕下方。",
  combobox: "邊打字邊篩選再選一個。焦點留在輸入框，用方向鍵移動。",
  autocomplete: "打字時給建議，也接受清單以外的自由文字。",
  "number-input": "數字輸入，方向鍵加減，Shift 一次跳一大步，失焦時夾回範圍內。",
  "password-input": "密碼欄位附顯示與隱藏切換，偵測到大寫鎖定時會提醒。",
  "otp-input": "一次性驗證碼。逐格輸入，貼上整串也會自動填滿。",
  "date-input": "以年、月、日分段輸入日期，順序跟著語系，每段都能用方向鍵調整。",
  "time-input": "以時段、時、分分段輸入時間，方向鍵調整並循環。",
  slider: "拖曳或用方向鍵選一個數值，填色是 accent。",
  "segmented-control": "少數互斥選項的切換，選取框以 snappy 彈簧滑動。",
  toggle: "按下與彈起兩種狀態的按鈕；放進群組時整組只佔一個 Tab 停留點。",
  rating: "星等評分，可以半顆星。唯讀時整組是一張有名字的圖。",
  "file-input": "點選或拖放檔案，列出檔名與大小，可以逐一移除。",
  "token-input": "可以插入標記的多行輸入，例如輸入 @ 標記同學。Backspace 刪掉整個標記。",
  "password-strength": "新密碼的強度條與檢查清單。依 NIST SP 800-63B 看長度與常見密碼，不要求大小寫和符號。",
  "data-table": "可排序、可勾選列的表格。數字照數值排，文字照語系排，空值永遠在最後。",
  stat: "儀表板上的一個數字。增減寫成文字加箭頭，不用紅綠色評好壞。",
  status: "用形狀加文字表示狀態，顏色只是輔助。",
  empty: "還沒有資料時的畫面，說明缺什麼並給下一步。",
  skeleton: "載入中的靜止佔位，不閃爍。",
  kbd: "鍵盤按鍵與快捷鍵。",
  header: "網站頂部的一列：標誌、分頁籤，尾端放一個動作。",
  toc: "長文的段落目錄，標出正在讀的段落；窄螢幕收成一個按鈕。",
  section: "十種色調的毛氈區塊與撕邊紙卡。文字放在紙卡上。",
  "point-header": "手繪圓章加撕紙橫幅，開啟一個大段落。",
  "speech-card": "上半是生活裡的說法，下半是它的名稱。",
  breadcrumb: "麵包屑導覽，標出目前所在的頁面。",
  "copy-button": "複製文字到剪貼簿，成功或失敗都會說出來。",
  "trigger-menu": "在輸入框打出觸發字元（例如 #）就跳出選單，選了會插入文字。",
  "color-picker": "色域、色相滑桿、色碼與預設色，全部可以用鍵盤操作。",
  dialog: "強制回應的對話框。焦點鎖在框內，Esc 關閉後回到觸發的按鈕。",
  "alert-dialog": "需要確認的危險操作，例如刪除。焦點先落在取消。",
  popover: "非強制的浮層，點外面或按 Esc 關閉，適合放簡短表單。",
  drawer: "從畫面邊緣滑出的面板，可以拖曳關閉，動態由彈簧驅動。",
  tooltip: "游標停留或鍵盤聚焦時出現的簡短說明，只放補充資訊。",
  "hover-card": "游標停在連結上時預覽更多內容，例如作者介紹。",
  menu: "動作選單，支援方向鍵、打字跳轉與勾選項目。",
  menubar: "桌面應用程式式的選單列，左右鍵切換選單，上下鍵進入。",
  command: "指令面板。打字篩選，Enter 執行，可以分組並顯示快捷鍵。",
  "navigation-menu": "網站主選單，游標停留或按 Enter 展開子選單，底線指出目前的項目。",
  tabs: "分頁。底線以 snappy 彈簧滑動，方向鍵切換。",
  accordion: "多段可展開的內容，高度以 gentle 彈簧展開。",
  collapsible: "單一段落的展開與收合，例如課程介紹。",
  pagination: "分頁導覽，頁數多時用省略號收起中間。",
  stepper: "多步驟流程，完成的步驟顯示勾號。",
  toolbar: "一排工具按鈕，整排只佔一個 Tab 停留點，方向鍵在其中移動。",
  tree: "樹狀清單，例如檔案。右鍵展開、左鍵收合或回到上一層。",
  listbox: "常駐顯示的選項清單，可以多選。",
  toast: "短暫的通知。一般通知是中性色，只有錯誤會上色。",
  callout: "文章裡的提示框，分為資訊、提醒與警告，每種都附圖示與文字，不只靠顏色。",
  progress: "任務進度條，也支援未知進度的靜止條紋。",
  meter: "已知範圍內的量，例如儲存空間用量。",
  prose: "長文排版：標題、段落、清單、引言與程式碼，行高照中文調整。",
  timeline: "依時間排列的事件，標出已完成與目前的項目。",
  "scroll-area": "自訂捲軸的捲動區，內容被截斷的那一側會淡出。",
  carousel: "一次顯示一張的輪播，箭頭與圓點都能用鍵盤操作，不會自動播放。",
  calendar: "月曆。方向鍵移動日期，PageUp 與 PageDown 換月，不可選的日子會告知輔助技術。",
  "date-picker": "可以打字也可以從月曆選的日期欄位。",
  resizable: "可以拖曳調整寬度的分割面板，鍵盤也能調整。",
  "image-cropper": "固定比例的圖片裁切，可以拖曳角落或用方向鍵移動選取框。",
  waterfall: "共用時間軸的請求瀑布圖，名稱用等寬字。",
}

function entry(id: string, extra: Partial<Entry> = {}): Entry {
  const names = extra.items ?? [id]
  const first = items.get(names[0])
  if (!first) throw new Error(`catalog: no registry item named ${names[0]}`)
  return {
    id,
    title: first.title,
    description: zh[id] ?? first.description,
    items: names,
    refined: names.some((n) => items.get(n)?.registryDependencies?.some((d) => d.includes("kiln-bridge"))),
    lang: extra.title ? "zh-Hant" : "en",
    ...extra,
  }
}

export const groups: Group[] = [
  {
    title: "基礎",
    entries: ["button", "icon", "badge", "card", "avatar", "separator", "label", "kbd"].map((id) => entry(id)),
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
        "trigger-menu", "color-picker", "password-strength",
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
    entries: ["navigation-menu", "tabs", "accordion", "collapsible", "header", "toc", "breadcrumb", "pagination", "stepper", "toolbar", "tree", "listbox"].map(
      (id) => entry(id),
    ),
  },
  {
    title: "回饋",
    entries: ["toast", "callout", "progress", "meter", "skeleton", "empty"].map((id) => entry(id)),
  },
  {
    title: "資料展示",
    entries: ["data-table", "stat", "status", "copy-button"].map((id) => entry(id)),
  },
  {
    title: "紙張版面",
    entries: ["section", "point-header", "speech-card"].map((id) => entry(id)),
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
