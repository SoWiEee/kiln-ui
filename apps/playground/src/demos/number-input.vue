<script setup lang="ts">
import { Field, FieldLabel } from "@ui-sdk/vue/field"
import {
  KNumberInput,
  KNumberInputControl,
  KNumberInputDecrement,
  KNumberInputGroup,
  KNumberInputIncrement,
} from "@kiln/number-input"
</script>

<template>
  <Field>
    <FieldLabel>每日分鐘數</FieldLabel>
    <KNumberInput name="minutes" :default-value="20" :min="5" :max="60" :step="5" data-testid="number-input">
      <KNumberInputGroup>
        <KNumberInputDecrement aria-label="減少" data-testid="number-decrement" />
        <KNumberInputControl data-testid="number-control" />
        <KNumberInputIncrement aria-label="增加" data-testid="number-increment" />
      </KNumberInputGroup>
    </KNumberInput>
  </Field>
</template>
