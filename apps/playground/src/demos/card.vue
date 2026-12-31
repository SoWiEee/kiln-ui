<script setup lang="ts">
import { KBadge } from "@kiln/badge"
import { KCard, KCardDescription, KCardFooter, KCardTitle } from "@kiln/card"
</script>

<template>
  <div class="cards">
    <KCard as="article" data-testid="card">
      <KCardTitle>讀書會</KCardTitle>
      <KCardDescription>每週四晚上，一次讀一章。</KCardDescription>
      <KCardFooter>
        <KBadge>12 人</KBadge>
        <KBadge data-variant="accent">報名中</KBadge>
      </KCardFooter>
    </KCard>
    <KCard as="article" texture="deckle" data-testid="card-deckle">
      <KCardTitle>工作坊</KCardTitle>
      <KCardDescription>手撕紙邊緣，只用在不會動的卡片上。</KCardDescription>
      <KCardFooter>
        <KBadge data-variant="danger">剩 2 位</KBadge>
        <KBadge data-variant="outline">線上</KBadge>
      </KCardFooter>
    </KCard>
  </div>
</template>

<style scoped>
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: var(--kiln-space-m);
  width: 100%;
}
</style>
