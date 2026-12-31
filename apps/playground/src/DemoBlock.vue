<script setup lang="ts">
// One component's entry: what it is, a live preview, the install command and
// the demo's own source. The source is the demo file itself, so it can't drift
// from what the preview runs; test ids are taken out of the shown copy.
import { computed, ref, type Component } from "vue"
import KButton from "@kiln/button/KButton.vue"
import KIconSwap from "@kiln/icon/KIconSwap.vue"
import { KBadge } from "@kiln/badge"
import { KCollapsible, KCollapsiblePanel, KCollapsibleTrigger } from "@kiln/collapsible"
import { type Entry, registryBase } from "./catalog"

const props = defineProps<{ entry: Entry; index: number; demo: Component; source: string }>()

const install = computed(
  () => `npx shadcn-vue@latest add ${props.entry.items.map((n) => `${registryBase}/${n}.json`).join(" ")}`,
)
const code = computed(() => props.source.replace(/\s+data-testid="[^"]*"/g, "").trim())
const number = computed(() => String(props.index + 1).padStart(2, "0"))

const copied = ref<"" | "install" | "code">("")
async function copy(what: "install" | "code") {
  await navigator.clipboard?.writeText(what === "install" ? install.value : code.value).catch(() => {})
  copied.value = what
  setTimeout(() => (copied.value = ""), 1600)
}
</script>

<template>
  <section :id="entry.id" class="doc">
    <header class="doc-header">
      <span class="doc-number" aria-hidden="true">{{ number }}</span>
      <div class="doc-heading">
        <h3 :lang="entry.lang">{{ entry.title }}</h3>
        <p class="doc-description">{{ entry.description }}</p>
        <div v-if="entry.items.length > 1 || entry.refined" class="doc-meta">
          <KBadge v-for="name in entry.items.length > 1 ? entry.items : []" :key="name" data-variant="outline">{{ name }}</KBadge>
          <KBadge v-if="entry.refined" title="版面來自 UI SDK 的 web.css，Kiln 只調整細節">refined</KBadge>
        </div>
      </div>
    </header>

    <div class="doc-preview">
      <component :is="demo" />
    </div>

    <div class="doc-install">
      <code class="doc-command">{{ install }}</code>
      <KButton variant="ghost" size="sm" :aria-label="`複製 ${entry.title} 的安裝指令`" @click="copy('install')">
        <KIconSwap from="copy" to="check" :swapped="copied === 'install'" />
        {{ copied === "install" ? "已複製" : "複製" }}
      </KButton>
    </div>

    <p class="visually-hidden" role="status">{{ copied ? `已複製 ${entry.title} 的${copied === "install" ? "安裝指令" : "程式碼"}` : "" }}</p>

    <KCollapsible class="doc-code">
      <KCollapsibleTrigger data-size="sm">程式碼</KCollapsibleTrigger>
      <KCollapsiblePanel>
        <div class="doc-source">
          <KButton class="doc-copy" variant="secondary" size="sm" :aria-label="`複製 ${entry.title} 的程式碼`" @click="copy('code')">
            <KIconSwap from="copy" to="check" :swapped="copied === 'code'" />
            {{ copied === "code" ? "已複製" : "複製" }}
          </KButton>
          <pre tabindex="0" :aria-label="`${entry.title} 範例原始碼`"><code>{{ code }}</code></pre>
        </div>
      </KCollapsiblePanel>
    </KCollapsible>
  </section>
</template>

<style scoped>
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.doc {
  scroll-margin-top: var(--kiln-space-l);
  padding-block: var(--kiln-space-xl) 0;
  border-top: 1px solid var(--kiln-color-border);
}
.doc-header {
  display: grid;
  grid-template-columns: 3rem minmax(0, 1fr);
  align-items: baseline;
  margin-bottom: var(--kiln-space-m);
}
/* Kiln's numeral face, the one signature on the page: each entry's place in the catalog. */
.doc-number {
  color: var(--kiln-color-fg-muted);
  font-family: var(--kiln-font-numeral);
  font-size: var(--kiln-text-subtitle);
  font-variant-numeric: tabular-nums;
}
.doc-heading h3 {
  margin: 0;
  font-family: var(--kiln-font-serif);
  font-size: var(--kiln-text-title);
  font-weight: 500;
  line-height: 1.3;
}
.doc-description {
  max-width: 40em;
  margin: var(--kiln-space-xs) 0 0;
  color: var(--kiln-color-fg-muted);
  line-height: 1.7;
}
.doc-meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--kiln-space-2xs);
  margin-top: var(--kiln-space-s);
}
.doc-preview {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--kiln-space-s);
  padding: var(--kiln-space-l);
  border: 1px solid var(--kiln-color-border);
  border-radius: var(--kiln-radius-card-lg) var(--kiln-radius-card-lg) 0 0;
  background: var(--kiln-color-surface);
}
.doc-preview > :deep(p) {
  margin: 0;
}
.doc-install {
  display: flex;
  align-items: center;
  gap: var(--kiln-space-s);
  padding: var(--kiln-space-xs) var(--kiln-space-xs) var(--kiln-space-xs) var(--kiln-space-m);
  border: 1px solid var(--kiln-color-border);
  border-top: 0;
  border-radius: 0 0 var(--kiln-radius-card-lg) var(--kiln-radius-card-lg);
  background: var(--kiln-color-surface-muted);
}
.doc-command {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  color: var(--kiln-color-fg-muted);
  font-family: var(--kiln-font-mono);
  font-size: var(--kiln-text-caption);
  text-overflow: ellipsis;
  white-space: nowrap;
}
.doc-code {
  margin-top: var(--kiln-space-s);
}
.doc-source {
  position: relative;
  margin-top: var(--kiln-space-xs);
}
.doc-copy {
  position: absolute;
  top: var(--kiln-space-xs);
  right: var(--kiln-space-xs);
}
.doc-source pre {
  max-height: 480px;
  margin: 0;
  overflow: auto;
  padding: var(--kiln-space-m);
  border-radius: var(--kiln-radius-card);
  background: var(--kiln-color-inverse-bg);
  color: var(--kiln-color-inverse-fg);
  font-family: var(--kiln-font-mono);
  font-size: var(--kiln-text-caption);
  line-height: 1.7;
  tab-size: 2;
}
.doc-source pre:focus-visible {
  outline: 2px solid var(--kiln-color-focus-ring);
  outline-offset: 2px;
}
</style>
