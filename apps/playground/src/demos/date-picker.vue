<script setup lang="ts">
import { KField, KFieldLabel } from "@kiln/field"
import {
  KDatePicker,
  KDatePickerContent,
  KDatePickerHint,
  KDatePickerInput,
  KDatePickerTrigger,
} from "@kiln/date-picker"
</script>

<template>
  <KField>
    <KFieldLabel>截止日</KFieldLabel>
    <KDatePicker default-value="2026-11-30" locale="zh-TW" data-testid="date-picker">
      <div class="row tight">
        <KDatePickerInput data-testid="date-picker-input" />
        <KDatePickerTrigger aria-label="選擇日期" data-testid="date-picker-trigger" />
      </div>
      <KDatePickerHint />
      <KDatePickerContent data-testid="date-picker-content" />
    </KDatePicker>
  </KField>
</template>
