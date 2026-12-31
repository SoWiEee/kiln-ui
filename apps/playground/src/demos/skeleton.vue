<script setup lang="ts">
import { KSkeleton } from "@kiln/skeleton"
</script>

<template>
  <div class="stack form" aria-busy="true" data-testid="skeleton">
    <p>課程內容載入中</p>
    <KSkeleton data-shape="circle" />
    <KSkeleton />
    <KSkeleton style="width: 60%" />
    <KSkeleton data-shape="block" />
  </div>
</template>
