<script setup lang="ts">
import KStat from "@kiln/stat/KStat.vue"
</script>

<template>
  <div class="row" style="align-items: stretch">
    <KStat label="本週註冊" :value="128" delta="12%" trend="up" note="較上週" data-testid="stat-up" />
    <KStat label="錯誤回報" :value="3" delta="2 件" trend="down" note="較上週" data-testid="stat-down" />
    <KStat label="完課率" value="64%" />
  </div>
</template>
