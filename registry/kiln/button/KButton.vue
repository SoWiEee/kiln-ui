<script setup lang="ts">
// Kiln Button: the look of Kiln on top of the UI SDK Button behavior.
// Behavior (pending, disabled, focus, keyboard) comes from @ui-sdk/vue/button.
// This file only adds variants and styles.
import { Button } from "@ui-sdk/vue/button"

withDefaults(
  defineProps<{
    variant?: "primary" | "secondary" | "ghost" | "danger"
    size?: "sm" | "md"
  }>(),
  { variant: "primary", size: "md" },
)
</script>

<template>
  <Button class="k-button" :data-variant="variant" :data-size="size">
    <slot />
  </Button>
</template>

<style>
@layer kiln.components {
  .k-button {
    --k-button-bg: var(--kiln-color-primary);
    --k-button-bg-hover: var(--kiln-color-primary-hover);
    --k-button-fg: var(--kiln-color-on-primary);
    --k-button-border: transparent;

    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--kiln-space-xs);
    min-height: 40px;
    padding: 0 var(--kiln-space-s);
    border: 1px solid var(--k-button-border);
    border-radius: var(--kiln-radius-control);
    background: var(--k-button-bg);
    color: var(--k-button-fg);
    font-family: var(--kiln-font-sans);
    font-size: var(--kiln-text-body);
    font-weight: 600;
    letter-spacing: 0.02em;
    line-height: 1;
    cursor: pointer;
    user-select: none;
    transition:
      transform var(--kiln-duration-snappy) var(--kiln-ease-snappy),
      background-color 150ms ease-out;
  }

  .k-button[data-size="sm"] {
    min-height: 32px;
    padding: 0 var(--kiln-space-sm);
    font-size: var(--kiln-text-caption);
  }

  .k-button[data-variant="secondary"] {
    --k-button-bg: var(--kiln-color-surface);
    --k-button-bg-hover: var(--kiln-color-surface-muted);
    --k-button-fg: var(--kiln-color-fg);
    --k-button-border: var(--kiln-color-border-strong);
  }

  .k-button[data-variant="ghost"] {
    --k-button-bg: transparent;
    --k-button-bg-hover: var(--kiln-color-surface-muted);
    --k-button-fg: var(--kiln-color-fg);
  }

  .k-button[data-variant="danger"] {
    --k-button-bg: var(--kiln-color-danger);
    --k-button-bg-hover: var(--kiln-color-danger);
    --k-button-fg: var(--kiln-color-on-danger);
  }

  .k-button:hover:not([data-disabled], [data-pending]) {
    background: var(--k-button-bg-hover);
  }

  /* Press feedback rides the snappy spring; reduced motion sets its duration to 0. */
  .k-button:active:not([data-disabled], [data-pending]) {
    transform: scale(0.96);
  }

  .k-button:focus-visible {
    outline: 2px solid var(--kiln-color-focus-ring);
    outline-offset: 2px;
  }

  .k-button[data-pending] {
    cursor: progress;
  }

  .k-button[data-disabled] {
    --k-button-bg: var(--kiln-color-disabled-bg);
    --k-button-fg: var(--kiln-color-disabled-fg);
    --k-button-border: transparent;
    cursor: not-allowed;
  }
}
</style>
