<script setup lang="ts">
import { KCalendar } from "@kiln/calendar"
</script>

<template>
  <KCalendar
    aria-label="上課日"
    default-value="2026-11-11"
    default-month="2026-11"
    :unavailable="['2026-11-20']"
    data-testid="calendar"
  />
</template>
