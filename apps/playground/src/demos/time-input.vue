<script setup lang="ts">
import { Field, FieldLabel } from "@ui-sdk/vue/field"
import { KTimeInput } from "@kiln/time-input"
</script>

<template>
  <Field>
    <FieldLabel>提醒時間</FieldLabel>
    <KTimeInput name="at" locale="zh-TW" default-value="21:30" data-testid="time-input" />
  </Field>
</template>
