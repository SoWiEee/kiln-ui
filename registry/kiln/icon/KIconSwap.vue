<script setup lang="ts">
// Kiln icon swap: shows `from`, and turns into `to` while `swapped` is true,
// with a short blur so the change reads as one icon becoming another (copy
// into check, sun into moon). Decorative by default, like KIcon: the control
// around it carries the name and the state (aria-pressed, a live label).
import KIcon from "./KIcon.vue"
import type { KIconName } from "./names"
import "../kiln-styled/icon.css"

defineProps<{ from: KIconName; to: KIconName; swapped: boolean }>()
</script>

<template>
  <span class="k-icon-swap" data-kiln :data-swapped="swapped ? '' : undefined" aria-hidden="true">
    <KIcon :name="from" />
    <KIcon :name="to" />
  </span>
</template>
