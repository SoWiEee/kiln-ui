<script setup lang="ts">
import { KHoverCard, KHoverCardContent, KHoverCardTrigger } from "@kiln/hover-card"
</script>

<template>
  <p>
    本課由
    <KHoverCard>
      <KHoverCardTrigger href="#hover-card" data-testid="hover-trigger">林老師</KHoverCardTrigger>
      <KHoverCardContent data-testid="hover-card">
        <p><strong>林老師</strong></p>
        <p>諮商心理師，帶過十二梯情緒課。</p>
      </KHoverCardContent>
    </KHoverCard>
    帶領。
  </p>
</template>
