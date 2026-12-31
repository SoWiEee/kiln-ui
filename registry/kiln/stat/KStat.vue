<script setup lang="ts">
// Kiln Stat: one number with its name, for dashboards. The change is written in
// words and marked with an arrow, never by color: whether a rise is good depends
// on the number (sign-ups versus errors), so it takes no good or bad color.
import KIcon from "../icon/KIcon.vue"
import "./stat.css"

withDefaults(
  defineProps<{
    label: string
    value: string | number
    /** How much it changed, like "12%". */
    delta?: string
    trend?: "up" | "down"
    /** Read before the delta, so the direction doesn't rest on the arrow. */
    upLabel?: string
    downLabel?: string
    /** What the change is measured against, like 較上週. */
    note?: string
  }>(),
  { upLabel: "增加", downLabel: "減少" },
)
</script>

<template>
  <dl class="k-stat" data-kiln>
    <dt class="k-stat-label">{{ label }}</dt>
    <dd class="k-stat-value">{{ value }}</dd>
    <dd v-if="delta || note" class="k-stat-note">
      <span v-if="delta" class="k-stat-delta" :data-trend="trend">
        <KIcon v-if="trend" name="arrow-right" class="k-stat-arrow" />
        {{ trend === "up" ? upLabel : trend === "down" ? downLabel : "" }} {{ delta }}
      </span>
      {{ note }}
    </dd>
  </dl>
</template>
