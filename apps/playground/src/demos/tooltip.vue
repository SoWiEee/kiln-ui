<script setup lang="ts">
import { KTooltip, KTooltipContent, KTooltipTrigger } from "@kiln/tooltip"
</script>

<template>
  <KTooltip>
    <KTooltipTrigger class="k-button" data-variant="ghost" data-testid="tooltip-trigger">分享連結</KTooltipTrigger>
    <KTooltipContent data-testid="tooltip">知道連結的人都能檢視</KTooltipContent>
  </KTooltip>
</template>
