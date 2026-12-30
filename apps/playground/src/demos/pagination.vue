<script setup lang="ts">
import { ref } from "vue"
import {
  KPagination,
  KPaginationEllipsis,
  KPaginationItem,
  KPaginationLink,
  KPaginationList,
  KPaginationNext,
  KPaginationPrevious,
} from "@kiln/pagination"

const page = ref(3)
</script>

<template>
  <KPagination v-model:page="page" aria-label="文章分頁" :page-count="12" data-testid="pagination">
    <KPaginationList v-slot="{ state }">
      <KPaginationItem><KPaginationPrevious>上一頁</KPaginationPrevious></KPaginationItem>
      <KPaginationItem v-for="item in state.items" :key="item">
        <KPaginationLink v-if="typeof item === 'number'" :page="item" />
        <KPaginationEllipsis v-else />
      </KPaginationItem>
      <KPaginationItem><KPaginationNext>下一頁</KPaginationNext></KPaginationItem>
    </KPaginationList>
  </KPagination>
  <p class="muted" data-testid="page">第 {{ page }} 頁</p>
</template>
