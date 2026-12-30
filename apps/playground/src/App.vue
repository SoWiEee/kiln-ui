<script setup lang="ts">
import { ref } from "vue"
import KButton from "@kiln/button/KButton.vue"
import "@kiln/kiln-styled/texture.css"
import {
  KToast,
  KToastAction,
  KToastClose,
  KToastDescription,
  KToastRegion,
  KToastTitle,
} from "@kiln/toast"
import ButtonSection from "./sections/ButtonSection.vue"
import DialogSection from "./sections/DialogSection.vue"
import FeedbackSection from "./sections/FeedbackSection.vue"
import FormSection from "./sections/FormSection.vue"
import SelectSection from "./sections/SelectSection.vue"
import BridgeSection from "./sections/BridgeSection.vue"
import ComboboxSection from "./sections/ComboboxSection.vue"
import ContentSection from "./sections/ContentSection.vue"
import DisclosureSection from "./sections/DisclosureSection.vue"
import OverlaySection from "./sections/OverlaySection.vue"

const theme = ref<"light" | "dark">("light")

function toggleTheme() {
  theme.value = theme.value === "light" ? "dark" : "light"
  document.documentElement.dataset.theme = theme.value
}
</script>

<template>
  <div class="k-grain shell">
  <main class="page">
    <h1>Kiln UI</h1>
    <ButtonSection />
    <DialogSection />
    <SelectSection />
    <FormSection />
    <FeedbackSection />
    <ComboboxSection />
    <DisclosureSection />
    <OverlaySection />
    <ContentSection />
    <BridgeSection />

    <KButton variant="secondary" data-testid="theme" @click="toggleTheme">
      切換為{{ theme === "light" ? "深色" : "淺色" }}
    </KButton>
  </main>
  </div>

  <KToastRegion aria-label="通知">
    <KToast>
      <KToastTitle />
      <KToastDescription />
      <KToastAction />
      <KToastClose aria-label="關閉通知">✕</KToastClose>
    </KToast>
  </KToastRegion>
</template>

<style>
.shell {
  min-height: 100vh;
}
.page {
  max-width: 960px;
  margin: 0 auto;
  padding: var(--kiln-space-xl) var(--kiln-space-m);
}
.page h1 {
  font-family: var(--kiln-font-serif);
  font-size: var(--kiln-text-display);
  letter-spacing: 0.06em;
}
.page section {
  margin-bottom: var(--kiln-space-l);
}
.row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--kiln-space-s);
  align-items: center;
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
  max-width: 420px;
  align-items: stretch;
}
.group-label {
  margin: 0;
  font-size: var(--kiln-text-caption);
  font-weight: 600;
  letter-spacing: 0.04em;
}
</style>
