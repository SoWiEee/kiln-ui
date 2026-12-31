<script setup lang="ts">
import { Field, FieldLabel } from "@ui-sdk/vue/field"
import { KDateInput } from "@kiln/date-input"
</script>

<template>
  <Field>
    <FieldLabel>開課日期</FieldLabel>
    <KDateInput name="start" locale="zh-TW" default-value="2026-11-02" data-testid="date-input" />
  </Field>
</template>
