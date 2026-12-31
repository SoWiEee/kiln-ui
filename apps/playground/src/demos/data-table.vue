<script setup lang="ts">
import { ref } from "vue"
import KDataTable, { type DataTableSort } from "@kiln/data-table/KDataTable.vue"
import { KStatus } from "@kiln/status"

const columns = [
  { key: "name", label: "學生", sortable: true },
  { key: "week", label: "進度", sortable: true },
  { key: "score", label: "分數", sortable: true, align: "end" as const },
  { key: "state", label: "狀態" },
]
const rows = [
  { id: "a", name: "陳怡君", week: "第 10 週", score: 92, state: "已繳交" },
  { id: "b", name: "林志豪", week: "第 2 週", score: null, state: "逾期" },
  { id: "c", name: "王小美", week: "第 9 週", score: 78, state: "已繳交" },
]
const sort = ref<DataTableSort | null>(null)
const selected = ref<string[]>([])
</script>

<template>
  <div class="stack" style="width: 100%">
    <KDataTable v-model:sort="sort" v-model:selected="selected" caption="作業繳交" row-key="id" :columns="columns" :rows="rows" selectable>
      <template #cell-score="{ value }">{{ value ?? "未評分" }}</template>
      <template #cell-state="{ value }">
        <KStatus :data-tone="value === '逾期' ? 'danger' : 'active'">{{ value }}</KStatus>
      </template>
    </KDataTable>
    <p data-testid="data-table-selected">已選 {{ selected.length }} 位</p>
  </div>
</template>
