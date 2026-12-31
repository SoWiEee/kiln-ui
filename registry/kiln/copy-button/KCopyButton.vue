<script setup lang="ts">
// Kiln Copy Button: copies `value`, turns the copy mark into a check and says so
// to screen readers. When the clipboard refuses (no permission, not https), it
// says it failed instead of pretending.
import { onBeforeUnmount, ref } from "vue"
import KButton from "../button/KButton.vue"
import KIconSwap from "../icon/KIconSwap.vue"
import "./copy-button.css"

// Attributes go to the button: the live region next to it is not the caller's.
defineOptions({ inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    value: string
    label?: string
    copiedLabel?: string
    failedLabel?: string
    variant?: "primary" | "secondary" | "ghost"
    size?: "sm" | "md"
  }>(),
  { label: "複製", copiedLabel: "已複製", failedLabel: "複製失敗", variant: "secondary", size: "sm" },
)
const emit = defineEmits<{ copy: [value: string]; error: [error: unknown] }>()

const state = ref<"idle" | "copied" | "failed">("idle")
let timer: ReturnType<typeof setTimeout> | undefined

async function copy() {
  clearTimeout(timer)
  try {
    await navigator.clipboard.writeText(props.value)
    state.value = "copied"
    emit("copy", props.value)
  } catch (error) {
    state.value = "failed"
    emit("error", error)
  }
  timer = setTimeout(() => (state.value = "idle"), 2000)
}
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <KButton v-bind="$attrs" class="k-copy-button" :variant="variant" :size="size" :data-state="state" @click="copy">
    <KIconSwap from="copy" to="check" :swapped="state === 'copied'" />
    {{ state === "copied" ? copiedLabel : state === "failed" ? failedLabel : label }}
  </KButton>
  <span class="k-copy-status" role="status">{{ state === "copied" ? copiedLabel : state === "failed" ? failedLabel : "" }}</span>
</template>
