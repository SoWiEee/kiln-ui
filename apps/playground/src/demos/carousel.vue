<script setup lang="ts">
import {
  KCarousel,
  KCarouselContent,
  KCarouselIndicator,
  KCarouselIndicatorGroup,
  KCarouselItem,
  KCarouselNext,
  KCarouselPrevious,
  KCarouselViewport,
} from "@kiln/carousel"

const slides = ["作品一：茶器", "作品二：陶盤", "作品三：花器"]
</script>

<template>
  <KCarousel aria-label="精選作品" data-testid="carousel">
    <KCarouselViewport>
      <KCarouselContent>
        <KCarouselItem v-for="s in slides" :key="s" class="slide">{{ s }}</KCarouselItem>
      </KCarouselContent>
    </KCarouselViewport>
    <KCarouselPrevious aria-label="上一張" data-testid="carousel-prev" />
    <KCarouselNext aria-label="下一張" data-testid="carousel-next" />
    <KCarouselIndicatorGroup aria-label="選擇作品">
      <KCarouselIndicator v-for="(s, i) in slides" :key="s" :index="i" :aria-label="s" />
    </KCarouselIndicatorGroup>
  </KCarousel>
</template>

<style scoped>
.slide {
  display: grid;
  place-items: center;
  height: 160px;
  background: var(--kiln-color-surface-muted);
  font-family: var(--kiln-font-serif);
  font-size: var(--kiln-text-subtitle);
}
</style>
