<script setup lang="ts">
import { KField, KFieldLabel } from "@kiln/field"
import { KTimeInput } from "@kiln/time-input"
</script>

<template>
  <KField>
    <KFieldLabel>提醒時間</KFieldLabel>
    <KTimeInput name="at" locale="zh-TW" default-value="21:30" data-testid="time-input" />
  </KField>
</template>
