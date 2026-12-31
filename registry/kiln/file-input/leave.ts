// A removed file fades out and then closes its gap, instead of the list
// jumping. UI SDK removes the file at once and has no exit state for list
// items, so Kiln holds the removal: its listener runs before UI SDK's, cancels
// it with preventDefault() (which UI SDK honours), plays the leave transition
// in file-input.css, then replays the same press or key for UI SDK to handle.
// With reduced motion the transitions are 0ms and the file goes at once.

const replaying = new WeakSet<EventTarget>()

function longestTransition(el: Element): number {
  const style = getComputedStyle(el)
  const seconds = (list: string) => list.split(",").map((v) => parseFloat(v) || 0)
  const durations = seconds(style.transitionDuration)
  const delays = seconds(style.transitionDelay)
  return Math.max(0, ...durations.map((d, i) => d + (delays[i % delays.length] ?? 0))) * 1000
}

function leave(item: HTMLElement, remove: () => void) {
  // Height can't transition from auto: pin the current height first.
  // The computed height is the one `height` sets, whatever the box-sizing.
  item.style.height = getComputedStyle(item).height
  void item.offsetHeight
  item.setAttribute("data-leaving", "")
  const done = () => {
    remove()
    // If the element stays (the removal was canceled, or the framework reuses
    // the node for another file), it must not keep the leaving state.
    requestAnimationFrame(() => {
      if (!item.isConnected) return
      item.removeAttribute("data-leaving")
      item.style.removeProperty("height")
    })
  }
  const ms = longestTransition(item)
  if (ms === 0) done()
  else setTimeout(done, ms)
}

const itemOf = (el: Element) => el.closest<HTMLElement>('[data-slot="file-input-item"]')

/** On KFileInputItemRemove: hold the press until the row has left. */
export function onRemoveClick(event: MouseEvent) {
  const button = event.currentTarget as HTMLElement
  if (replaying.delete(button)) return
  const item = itemOf(button)
  if (!item) return
  event.preventDefault()
  if (item.hasAttribute("data-leaving")) return
  leave(item, () => {
    replaying.add(button)
    button.click()
  })
}

/** On KFileInputItem: Delete and Backspace remove too, so they leave the same way. */
export function onItemKeydown(event: KeyboardEvent) {
  if (event.key !== "Delete" && event.key !== "Backspace") return
  const item = event.currentTarget as HTMLElement
  if (replaying.delete(item)) return
  event.preventDefault()
  if (item.hasAttribute("data-leaving")) return
  const key = event.key
  leave(item, () => {
    replaying.add(item)
    item.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }))
  })
}
