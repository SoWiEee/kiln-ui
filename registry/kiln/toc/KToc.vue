<script setup lang="ts">
// Kiln Table of Contents: links to the sections of a long page, marking the one
// being read (aria-current="location").
//
// The sections are your own elements; give each the id named in `items`. A
// click scrolls there, moves focus to the section (so the next Tab starts from
// it) and updates the hash. Listen to `select` and call preventDefault() to do
// something else instead, like showing one section at a time.
//
// Below 64rem the list folds behind a button that shows the position (2/5).
// The component does not position itself: wrap it in a sticky box.
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from "vue"
import "./toc.css"

export type TocItem = { id: string; label: string }

const props = withDefaults(
  defineProps<{
    items: TocItem[]
    /** Names the navigation and heads the list. */
    title?: string
    /** The visible heading of the list, when it should say more than `title`. */
    heading?: string
    /** The narrow screen button's words, before the position. Defaults to `title`. */
    buttonLabel?: string
    /** How far below the top of the scrolling area a section counts as reached, in pixels. */
    offset?: number
  }>(),
  { title: "本頁目錄", offset: 96 },
)
const emit = defineEmits<{ select: [id: string, event: MouseEvent] }>()
const current = defineModel<string>("current", { default: "" })

const open = ref(false)
const button = ref<HTMLButtonElement | null>(null)
const root = ref<HTMLElement | null>(null)
const listId = useId()
const position = computed(() => Math.max(0, props.items.findIndex((i) => i.id === current.value)) + 1)

// After a click the chosen section stays current, even when the page is too
// short to bring it to the top. The reader's next scroll releases it.
let pinned = ""
let frame = 0

function scroller(el: Element): Element | null {
  for (let p = el.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) {
    if (/auto|scroll/.test(getComputedStyle(p).overflowY) && p.scrollHeight > p.clientHeight) return p
  }
  return null
}

function track() {
  frame = 0
  const shown = props.items
    .map((item) => document.getElementById(item.id))
    .filter((el): el is HTMLElement => !!el && el.getClientRects().length > 0)
  if (!shown.length) return
  if (pinned && shown.some((el) => el.id === pinned)) {
    current.value = pinned
    return
  }
  const box = scroller(shown[0])
  const line = (box ? box.getBoundingClientRect().top : 0) + props.offset
  const end = box ?? document.documentElement
  const atEnd = end.scrollTop > 0 && end.scrollTop + end.clientHeight >= end.scrollHeight - 2
  const reached = shown.filter((el) => el.getBoundingClientRect().top <= line)
  current.value = (atEnd ? shown[shown.length - 1] : (reached[reached.length - 1] ?? shown[0])).id
}
function schedule() {
  frame ||= requestAnimationFrame(track)
}
function release() {
  if (!pinned) return
  pinned = ""
  schedule()
}

async function select(id: string, event: MouseEvent) {
  // A modified click opens the link elsewhere, as any link would.
  if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  emit("select", id, event)
  const handled = event.defaultPrevented
  event.preventDefault()
  open.value = false
  pinned = id
  current.value = id
  if (handled) return
  await nextTick()
  const target = document.getElementById(id)
  if (!target) return
  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1")
  target.focus({ preventScroll: true })
  target.scrollIntoView({ block: "start" })
  history.replaceState(history.state, "", `#${id}`)
}

async function close() {
  if (!open.value) return
  open.value = false
  await nextTick()
  button.value?.focus()
}

const releasing = ["wheel", "touchmove", "keydown", "pointerdown"] as const
function onUser(event: Event) {
  if (!root.value?.contains(event.target as Node)) release()
}

onMounted(() => {
  // Capture, so a scrolling box around the sections is heard too.
  document.addEventListener("scroll", schedule, { capture: true, passive: true })
  window.addEventListener("resize", schedule, { passive: true })
  for (const type of releasing) document.addEventListener(type, onUser, { capture: true, passive: true })
  track()
})
onBeforeUnmount(() => {
  document.removeEventListener("scroll", schedule, { capture: true })
  window.removeEventListener("resize", schedule)
  for (const type of releasing) document.removeEventListener(type, onUser, { capture: true })
  cancelAnimationFrame(frame)
})
watch(() => props.items, () => nextTick(track), { deep: true })
</script>

<template>
  <nav ref="root" class="k-toc" data-kiln :aria-label="title" :data-open="open ? '' : undefined" @keydown.esc="close">
    <button ref="button" type="button" class="k-toc-button" :aria-expanded="open" :aria-controls="listId" @click="open = !open">
      {{ buttonLabel ?? title }}
      <span class="k-toc-position">{{ position }}/{{ items.length }}</span>
    </button>
    <div :id="listId" class="k-toc-panel">
      <p class="k-toc-title" aria-hidden="true">{{ heading ?? title }}</p>
      <ol class="k-toc-list">
        <li v-for="item in items" :key="item.id">
          <a
            class="k-toc-link"
            data-kiln
            :href="`#${item.id}`"
            :aria-current="current === item.id ? 'location' : undefined"
            @click="select(item.id, $event)"
          >
            {{ item.label }}
          </a>
        </li>
      </ol>
    </div>
  </nav>
</template>
