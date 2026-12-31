<script setup lang="ts">
import { KField, KFieldLabel } from "@kiln/field"
import { KDateInput } from "@kiln/date-input"
</script>

<template>
  <KField>
    <KFieldLabel>開課日期</KFieldLabel>
    <KDateInput name="start" locale="zh-TW" default-value="2026-11-02" data-testid="date-input" />
  </KField>
</template>
