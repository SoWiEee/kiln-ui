<script setup lang="ts">
// Kiln Button: the look of Kiln on top of the UI SDK Button behavior.
// Behavior (pending, disabled, focus, keyboard) comes from @ui-sdk/vue/button.
// This file only adds variants and styles.
import { Button } from "@ui-sdk/vue/button"
import "../kiln-styled/material"
import "./button.css"

withDefaults(
  defineProps<{
    variant?: "primary" | "secondary" | "ghost" | "danger"
    size?: "sm" | "md"
  }>(),
  { variant: "primary", size: "md" },
)
</script>

<template>
  <Button class="k-button" data-kiln :data-variant="variant" :data-size="size">
    <slot />
  </Button>
</template>

