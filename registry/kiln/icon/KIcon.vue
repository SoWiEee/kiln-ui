<script setup lang="ts">
// Kiln line icon: 48px grid, 3.5px round stroke, in the text color.
// The shapes live in the tokens (--kiln-icon-<name>), the same ones the
// kiln-bridge item hands to UI SDK's own components.
// Decorative by default (hidden from screen readers). Pass `label` when the
// icon carries meaning on its own, such as an icon-only status.
import "../kiln-styled/icon.css"
import type { KIconName } from "./names"

defineProps<{ name: KIconName; label?: string }>()
</script>

<template>
  <span
    class="k-icon"
    data-kiln
    :style="{ '--k-icon': `var(--kiln-icon-${name})` }"
    :role="label ? 'img' : undefined"
    :aria-label="label"
    :aria-hidden="label ? undefined : 'true'"
  />
</template>
