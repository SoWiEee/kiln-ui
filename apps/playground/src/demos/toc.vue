<script setup lang="ts">
import KToc from "@kiln/toc/KToc.vue"

const items = [
  { id: "toc-clay", label: "揉土" },
  { id: "toc-throw", label: "拉坯" },
  { id: "toc-glaze", label: "上釉" },
]
</script>

<template>
  <div class="row" style="width: 100%; align-items: flex-start" data-testid="toc">
    <KToc :items="items" title="本章段落" heading="陶藝入門" :offset="24" />
    <div
      tabindex="0"
      role="region"
      aria-label="章節內文"
      data-testid="toc-body"
      style="flex: 1; min-width: 12rem; height: 12rem; overflow: auto"
    >
      <section v-for="item in items" :id="item.id" :key="item.id" style="min-height: 11rem">
        <h4 style="margin: 0">{{ item.label }}</h4>
        <p>{{ item.label }}的重點：慢一點，手比眼睛先知道土的狀態。</p>
      </section>
    </div>
  </div>
</template>
