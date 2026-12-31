<script setup lang="ts">
import { ref } from "vue"
import { KField, KFieldLabel } from "@kiln/field"
import { KPasswordInput, KPasswordInputControl, KPasswordInputToggle } from "@kiln/password-input"
import KPasswordStrength from "@kiln/password-strength/KPasswordStrength.vue"

const password = ref("")
</script>

<template>
  <div class="stack form" data-testid="password-strength">
    <KField>
      <KFieldLabel>設定新密碼</KFieldLabel>
      <KPasswordInput v-model:value="password" name="new-password">
        <KPasswordInputControl autocomplete="new-password" />
        <KPasswordInputToggle aria-label="顯示新密碼" />
      </KPasswordInput>
    </KField>
    <KPasswordStrength :value="password" />
  </div>
</template>
