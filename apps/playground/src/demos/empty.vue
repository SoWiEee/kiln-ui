<script setup lang="ts">
import KButton from "@kiln/button/KButton.vue"
import KIcon from "@kiln/icon/KIcon.vue"
import { KEmpty, KEmptyActions, KEmptyDescription, KEmptyIcon, KEmptyTitle } from "@kiln/empty"
</script>

<template>
  <KEmpty style="width: 100%" data-testid="empty">
    <KEmptyIcon><KIcon name="search" /></KEmptyIcon>
    <KEmptyTitle>還沒有任何課程</KEmptyTitle>
    <KEmptyDescription>建立第一門課之後，學生與作業都會出現在這裡。</KEmptyDescription>
    <KEmptyActions><KButton>建立課程</KButton></KEmptyActions>
  </KEmpty>
</template>
