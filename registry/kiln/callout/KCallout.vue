<script setup lang="ts">
// Kiln Callout: a note set apart from the text around it, for tutorials and docs.
//
// Only danger has a color. Note, tip and warning share the neutral look and are
// told apart by their icon and title, the same choice as Toast: in Kiln's warm
// palette a color for every type would dilute the one that matters, and the words
// already say which kind it is. The title always shows, so the type never depends
// on color or on the icon alone.
//
// The body is prose: links, code and lists inside take the KProse styles.
import { computed } from "vue"
import KIcon from "../icon/KIcon.vue"
import type { KIconName } from "../icon/names"
import "../prose/prose.css"
import "./callout.css"

const props = withDefaults(
  defineProps<{
    type?: "note" | "tip" | "warning" | "danger"
    /** Shown in bold before the text. Defaults to the type's name in Traditional Chinese. */
    title?: string
  }>(),
  { type: "note" },
)

const defaults: Record<string, { icon: KIconName; title: string }> = {
  note: { icon: "info", title: "註記" },
  tip: { icon: "lightbulb", title: "提示" },
  warning: { icon: "alert", title: "注意" },
  danger: { icon: "alert", title: "危險" },
}
const icon = computed(() => defaults[props.type].icon)
const heading = computed(() => props.title ?? defaults[props.type].title)
</script>

<template>
  <div class="k-callout" data-kiln role="note" :data-type="type">
    <KIcon :name="icon" class="k-callout-icon" />
    <div class="k-callout-body k-prose">
      <p class="k-callout-title">{{ heading }}</p>
      <slot />
    </div>
  </div>
</template>
