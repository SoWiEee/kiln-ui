<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, type Component } from "vue"
import KIcon from "@kiln/icon/KIcon.vue"
import KIconSwap from "@kiln/icon/KIconSwap.vue"
import KButton from "@kiln/button/KButton.vue"
import { KInput } from "@kiln/input"
import "@kiln/kiln-styled/texture.css"
import { KToast, KToastAction, KToastClose, KToastDescription, KToastRegion, KToastTitle } from "@kiln/toast"
import { KToggle } from "@kiln/toggle"
import { entries, groups, itemCount, registryBase } from "./catalog"
import DemoBlock from "./DemoBlock.vue"

const demos = import.meta.glob<Component>("./demos/*.vue", { eager: true, import: "default" })
const sources = import.meta.glob<string>("./demos/*.vue", { eager: true, query: "?raw", import: "default" })
const demo = (id: string) => demos[`./demos/${id}.vue`]
const source = (id: string) => sources[`./demos/${id}.vue`] ?? ""
for (const e of entries) if (!demo(e.id)) throw new Error(`playground: no demo file for ${e.id}`)

const dark = ref(false)
function setDark(value: boolean) {
  dark.value = value
  document.documentElement.dataset.theme = value ? "dark" : "light"
}

// Phones: the table of contents is folded until asked for, and folds again
// after a link is followed. On wide screens it is always shown (CSS).
const tocOpen = ref(false)
function closeTocOnLink(event: MouseEvent) {
  if ((event.target as Element).closest("a")) tocOpen.value = false
}

const query = ref("")
const shown = computed(() => {
  const q = query.value.trim().toLowerCase()
  return groups
    .map((g) => ({ ...g, entries: g.entries.filter((e) => !q || `${e.title} ${e.items.join(" ")}`.toLowerCase().includes(q)) }))
    .filter((g) => g.entries.length)
})

// The entry in view is marked in the sidebar with aria-current: the last
// section whose top has passed a line 30% down the window.
const current = ref("")
let frame = 0
function track() {
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(() => {
    const line = innerHeight * 0.3
    let id = ""
    for (const el of document.querySelectorAll<HTMLElement>(".doc")) {
      if (el.getBoundingClientRect().top <= line) id = el.id
      else break
    }
    current.value = id
  })
}
onMounted(() => {
  addEventListener("scroll", track, { passive: true })
  track()
})
onUnmounted(() => removeEventListener("scroll", track))

const themeInstall = `npx shadcn-vue@latest add ${registryBase}/kiln-theme.json`
</script>

<template>
  <a class="skip" href="#content">跳到內容</a>
  <div class="k-grain shell">
    <aside class="side">
      <div class="brand">
        <span class="wordmark">Kiln UI</span>
        <KToggle class="theme-toggle" :pressed="dark" aria-label="深色主題" data-size="sm" data-testid="theme" @pressed-change="setDark">
          <KIconSwap from="sun" to="moon" :swapped="dark" />
        </KToggle>
      </div>
      <KButton
        class="side-toggle"
        variant="secondary"
        :aria-expanded="tocOpen"
        aria-controls="toc"
        @click="tocOpen = !tocOpen"
      >
        元件目錄
        <KIconSwap from="plus" to="minus" :swapped="tocOpen" />
      </KButton>
      <div id="toc" class="side-body" :data-open="tocOpen || undefined" @click="closeTocOnLink">
      <KInput v-model="query" type="search" class="side-search" aria-label="篩選元件" placeholder="篩選元件" />
      <nav aria-label="元件目錄" class="side-nav">
        <div v-for="g in shown" :key="g.title" class="side-group">
          <p class="side-group-title">{{ g.title }}</p>
          <ul>
            <li v-for="e in g.entries" :key="e.id">
              <a :href="`#${e.id}`" :lang="e.lang" :aria-current="current === e.id ? 'location' : undefined">{{ e.title }}</a>
            </li>
          </ul>
        </div>
        <p v-if="!shown.length" class="side-empty">沒有符合的元件</p>
      </nav>
      </div>
    </aside>

    <main id="content" class="main" tabindex="-1">
      <header class="intro">
        <h1>Kiln UI</h1>
        <p class="lead">
          UI SDK 的行為與無障礙，配上 Kiln 窯色的紙、墨與彈簧動態。用 <span class="nowrap">shadcn-vue</span> 把原始碼複製進你的 Vue 專案，之後隨你改。
        </p>
        <p class="facts">{{ itemCount }} 個 registry 項目 · {{ entries.length }} 個示範 · UI SDK 0.1.0-beta.26</p>
        <p class="intro-step">先裝主題，再裝要用的元件：</p>
        <code class="intro-command">{{ themeInstall }}</code>
      </header>

      <template v-for="g in groups" :key="g.title">
        <h2 class="group-title">{{ g.title }}</h2>
        <DemoBlock
          v-for="e in g.entries"
          :key="e.id"
          :entry="e"
          :index="entries.indexOf(e)"
          :demo="demo(e.id)"
          :source="source(e.id)"
        />
      </template>
    </main>
  </div>

  <KToastRegion aria-label="通知">
    <KToast>
      <KToastTitle />
      <KToastDescription />
      <KToastAction />
      <KToastClose aria-label="關閉通知"><KIcon name="x" /></KToastClose>
    </KToast>
  </KToastRegion>
</template>

<style>
.shell {
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  min-height: 100vh;
}
.skip {
  position: absolute;
  top: var(--kiln-space-xs);
  left: var(--kiln-space-xs);
  z-index: 10;
  padding: var(--kiln-space-xs) var(--kiln-space-s);
  border-radius: var(--kiln-radius-control);
  background: var(--kiln-color-inverse-bg);
  color: var(--kiln-color-inverse-fg);
  translate: 0 -200%;
}
.skip:focus-visible {
  translate: 0 0;
  outline: 2px solid var(--kiln-color-focus-ring);
  outline-offset: 2px;
}

.side {
  position: sticky;
  top: 0;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: var(--kiln-space-s);
  height: 100vh;
  overflow-y: auto;
  padding: var(--kiln-space-m) var(--kiln-space-s);
  border-right: 1px solid var(--kiln-color-border);
  background: var(--kiln-color-surface);
}
.brand {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-inline: var(--kiln-space-xs);
}
.wordmark {
  font-family: var(--kiln-font-serif);
  font-size: var(--kiln-text-subtitle);
  font-weight: 700;
}
.side-search {
  min-height: 36px;
}
.side-nav {
  display: flex;
  flex-direction: column;
  gap: var(--kiln-space-m);
}
/* The sun turning into the moon already shows the state; a filled pressed
   toggle would be a second accent in the chrome (DIRECTION.md). */
.theme-toggle[data-pressed] {
  background: transparent;
  color: var(--kiln-color-fg);
}
.theme-toggle[data-pressed]:hover {
  background: color-mix(in srgb, var(--kiln-color-fg) var(--kiln-state-hover), transparent);
}
.side-group-title {
  margin: 0 0 var(--kiln-space-xs);
  padding-inline: var(--kiln-space-xs);
  color: var(--kiln-color-fg-muted);
  font-size: var(--kiln-text-caption);
  font-weight: 500;
}
.side-nav ul {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.side-nav a {
  display: flex;
  align-items: center;
  min-height: 32px;
  padding-inline: var(--kiln-space-xs);
  border-radius: var(--kiln-radius-control);
  color: var(--kiln-color-fg);
  text-decoration: none;
  transition: background-color var(--kiln-duration-snappy) var(--kiln-ease-snappy);
}
.side-nav a:hover {
  background: color-mix(in srgb, var(--kiln-color-fg) var(--kiln-state-hover), transparent);
}
.side-nav a[aria-current] {
  background: color-mix(in srgb, var(--kiln-color-fg) var(--kiln-state-press), transparent);
  font-weight: 500;
  box-shadow: inset 2px 0 0 var(--kiln-color-accent);
}
.side-nav a:focus-visible {
  outline: 2px solid var(--kiln-color-focus-ring);
  outline-offset: -2px;
}
.side-empty {
  margin: 0;
  padding-inline: var(--kiln-space-xs);
  color: var(--kiln-color-fg-muted);
}

.main {
  box-sizing: border-box;
  width: 100%;
  max-width: 960px;
  margin-inline: auto;
  padding: var(--kiln-space-xxl) var(--kiln-space-xl);
  outline: none;
}
.intro h1 {
  margin: 0;
  font-family: var(--kiln-font-serif);
  font-size: var(--kiln-text-display);
  line-height: 1.15;
}
.lead {
  max-width: 34em;
  margin: var(--kiln-space-s) 0 0;
  font-size: var(--kiln-text-subtitle);
  line-height: 1.7;
}
.facts {
  margin: var(--kiln-space-s) 0 0;
  color: var(--kiln-color-fg-muted);
  font-size: var(--kiln-text-caption);
  font-variant-numeric: tabular-nums;
}
.intro-step {
  margin: var(--kiln-space-l) 0 var(--kiln-space-xs);
  color: var(--kiln-color-fg-muted);
}
.intro-command {
  display: block;
  overflow-wrap: anywhere;
  padding: var(--kiln-space-s) var(--kiln-space-m);
  border-radius: var(--kiln-radius-control);
  background: var(--kiln-color-inverse-bg);
  color: var(--kiln-color-inverse-fg);
  font-family: var(--kiln-font-mono);
  font-size: var(--kiln-text-caption);
  line-height: 1.7;
}
.group-title {
  margin: var(--kiln-space-xxl) 0 0;
  padding-bottom: var(--kiln-space-xs);
  border-bottom: 2px solid var(--kiln-color-fg);
  color: var(--kiln-color-fg);
  font-family: var(--kiln-font-serif);
  font-size: var(--kiln-text-subtitle);
  font-weight: 500;
}
.group-title + .doc {
  border-top: 0;
}

/* Helpers the demos share. */
.row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--kiln-space-s);
  align-items: center;
}
.row.tight {
  gap: var(--kiln-space-2xs);
}
.stack {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--kiln-space-s);
}
.stack-tight {
  display: flex;
  flex-direction: column;
  gap: var(--kiln-space-xs);
}
.form {
  width: min(420px, 100%);
  align-items: stretch;
}
.w-wide {
  width: 100%;
}
.muted {
  color: var(--kiln-color-fg-muted);
}
.group-label {
  margin: 0;
  font-size: var(--kiln-text-caption);
  font-weight: 500;
}

.side-body {
  display: flex;
  flex-direction: column;
  gap: var(--kiln-space-s);
}
.side-toggle {
  display: none;
}
.nowrap {
  white-space: nowrap;
}
@media (max-width: 860px) {
  .shell {
    grid-template-columns: minmax(0, 1fr);
  }
  .side-toggle {
    display: inline-flex;
    width: 100%;
    justify-content: space-between;
  }
  .side-body:not([data-open]) {
    display: none;
  }
  .side {
    position: static;
    height: auto;
    border-right: 0;
    border-bottom: 1px solid var(--kiln-color-border);
  }
  .main {
    padding: var(--kiln-space-l) var(--kiln-space-m);
  }
}
</style>
