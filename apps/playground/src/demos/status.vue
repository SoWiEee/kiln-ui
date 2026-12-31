<script setup lang="ts">
import { KStatus } from "@kiln/status"
</script>

<template>
  <div class="row">
    <KStatus data-testid="status-neutral">尚未開始</KStatus>
    <KStatus data-tone="active" data-testid="status-active">運作中</KStatus>
    <KStatus data-tone="danger" data-testid="status-danger">服務中斷</KStatus>
  </div>
</template>
