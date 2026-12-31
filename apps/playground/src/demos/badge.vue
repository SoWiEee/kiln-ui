<script setup lang="ts">
import { KBadge } from "@kiln/badge"
</script>

<template>
  <div class="row">
    <KBadge>草稿</KBadge>
    <KBadge data-variant="accent">已發布</KBadge>
    <KBadge data-variant="danger">逾期 3 天</KBadge>
    <KBadge data-variant="outline">選修</KBadge>
  </div>
</template>
