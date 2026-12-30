<script setup lang="ts">
import { Field, FieldLabel } from "@ui-sdk/vue/field"
import {
  KPasswordInput,
  KPasswordInputCapsLock,
  KPasswordInputControl,
  KPasswordInputToggle,
} from "@kiln/password-input"
</script>

<template>
  <div class="stack form">
    <Field>
      <FieldLabel>密碼</FieldLabel>
      <KPasswordInput name="password" data-testid="password">
        <KPasswordInputControl data-testid="password-control" />
        <KPasswordInputToggle aria-label="顯示密碼" data-testid="password-toggle" />
      </KPasswordInput>
      <KPasswordInputCapsLock>大寫鎖定已開啟</KPasswordInputCapsLock>
    </Field>
  </div>
</template>
