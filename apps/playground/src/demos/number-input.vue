<script setup lang="ts">
import { KField, KFieldLabel } from "@kiln/field"
import {
  KNumberInput,
  KNumberInputControl,
  KNumberInputDecrement,
  KNumberInputGroup,
  KNumberInputIncrement,
} from "@kiln/number-input"
</script>

<template>
  <KField>
    <KFieldLabel>每日分鐘數</KFieldLabel>
    <KNumberInput name="minutes" :default-value="20" :min="5" :max="60" :step="5" data-testid="number-input">
      <KNumberInputGroup>
        <KNumberInputDecrement aria-label="減少" data-testid="number-decrement" />
        <KNumberInputControl data-testid="number-control" />
        <KNumberInputIncrement aria-label="增加" data-testid="number-increment" />
      </KNumberInputGroup>
    </KNumberInput>
  </KField>
</template>
