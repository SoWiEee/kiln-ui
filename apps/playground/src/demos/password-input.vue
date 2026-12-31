<script setup lang="ts">
import { KField, KFieldLabel } from "@kiln/field"
import {
  KPasswordInput,
  KPasswordInputCapsLock,
  KPasswordInputControl,
  KPasswordInputToggle,
} from "@kiln/password-input"
</script>

<template>
  <div class="stack form">
    <KField>
      <KFieldLabel>密碼</KFieldLabel>
      <KPasswordInput name="password" data-testid="password">
        <KPasswordInputControl data-testid="password-control" />
        <KPasswordInputToggle aria-label="顯示密碼" data-testid="password-toggle" />
      </KPasswordInput>
      <KPasswordInputCapsLock>大寫鎖定已開啟</KPasswordInputCapsLock>
    </KField>
  </div>
</template>
