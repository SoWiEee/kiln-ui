// Kiln Resizable: UI SDK Resizable (panels with handles you drag or move with
// arrow keys, Home and End, Enter to collapse; layouts saved by key) with Kiln
// refinements. See @ui-sdk/vue/docs/components/resizable.md.
//
// A refined component: web.css lays it out in Kiln colors. Kiln gives the frame
// the card radius and the handle a grip and a focus ring. Load kiln-bridge/web.css first.
import { Resizable, ResizableHandle, ResizablePanel } from "@ui-sdk/vue/resizable"
import { refined } from "../kiln-styled/styled"
import "./resizable.css"

export { resizableStorageKey } from "@ui-sdk/vue/resizable"
export const KResizable = refined(Resizable, "k-resizable")
export const KResizablePanel = refined(ResizablePanel, "k-resizable-panel")
/** Give it an aria-label, like 調整側欄寬度. */
export const KResizableHandle = refined(ResizableHandle, "k-resizable-handle")
