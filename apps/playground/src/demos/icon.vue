<script setup lang="ts">
import KButton from "@kiln/button/KButton.vue"
import KIcon from "@kiln/icon/KIcon.vue"
</script>

<template>
  <div class="row" data-testid="icons">
    <KIcon name="search" />
    <KIcon name="info" />
    <KIcon name="lightbulb" />
    <KIcon name="copy" />
    <KIcon name="external" />
    <KIcon name="sun" />
    <KIcon name="moon" label="深色模式" data-testid="icon-labelled" />
    <KButton variant="secondary"><KIcon name="arrow-right" />下一章</KButton>
  </div>
</template>
