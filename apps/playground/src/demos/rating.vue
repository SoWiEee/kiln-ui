<script setup lang="ts">
import { ref } from "vue"
import { KLabel } from "@kiln/label"
import { KRating } from "@kiln/rating"

const rating = ref(3.5)
</script>

<template>
  <div class="stack">
    <div class="row">
      <KLabel id="rating-label">這堂課</KLabel>
      <KRating
        v-model:value="rating"
        :max="5"
        :step="0.5"
        :get-value-label="(v: number) => `${v} 顆星`"
        aria-labelledby="rating-label"
        name="rating"
        data-testid="rating"
      />
      <span class="muted" data-testid="rating-value">{{ rating }}</span>
    </div>
    <KRating
      :default-value="4.2"
      read-only
      :get-value-label="(v: number) => `平均 ${v} 顆星`"
      data-testid="rating-readonly"
    />
  </div>
</template>
