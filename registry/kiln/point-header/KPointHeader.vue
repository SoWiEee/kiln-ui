<script setup lang="ts">
// Kiln Point Header: a hand-drawn disc with a number over a torn paper banner.
// It opens a large part of a page. Number them in order, without gaps. The disc
// holds a short English word (the hand font has no Chinese) and is read as one
// phrase with the heading.
import "../kiln-styled/material"
import "./point-header.css"

withDefaults(
  defineProps<{
    number: number | string
    title: string
    subtitle?: string
    /** The small word over the number. */
    label?: string
    /** The heading element, to keep the page's outline right. */
    as?: "h1" | "h2" | "h3"
  }>(),
  { label: "Point", as: "h2" },
)
</script>

<template>
  <header class="k-point" data-kiln>
    <div class="k-point-disc" aria-hidden="true">
      <span>{{ label }}</span>
      <b>{{ number }}</b>
    </div>
    <div class="k-point-strip">
      <component :is="as" class="k-point-title">{{ title }}</component>
      <p v-if="subtitle" class="k-point-subtitle">{{ subtitle }}</p>
    </div>
  </header>
</template>
