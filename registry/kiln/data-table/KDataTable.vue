<script setup lang="ts" generic="Row extends Record<string, unknown>">
// Kiln Data Table: a real <table> with sortable columns and row selection.
//
// Sorting is local and stable; numbers sort by value, text by the locale's
// collation with digits as numbers (第 2 週 before 第 10 週), empty cells last in
// both directions. Selection keeps row keys, so it survives sorting. The header
// checkbox covers the rows given to the table: to page, pass one page of rows.
//
// Not included: column resizing, filtering, server sorting, virtual scrolling.
// Fill a cell with the slot cell-<column key>.
import { computed, useId } from "vue"
import { KCheckbox, KCheckboxIndicator } from "../checkbox"
import "./data-table.css"

export type DataTableColumn = { key: string; label: string; sortable?: boolean; align?: "start" | "end" }
export type DataTableSort = { key: string; direction: "ascending" | "descending" }

const props = withDefaults(
  defineProps<{
    columns: DataTableColumn[]
    rows: Row[]
    /** Which field names a row: it must be unique. */
    rowKey: string
    /** Names the table; shown above it. */
    caption: string
    selectable?: boolean
    /** The field read out as a row's checkbox name. Defaults to the first column. */
    rowLabel?: string
    selectAllLabel?: string
    emptyText?: string
    locale?: string
  }>(),
  { selectAllLabel: "全選", emptyText: "沒有資料", locale: "zh-Hant" },
)
const sort = defineModel<DataTableSort | null>("sort", { default: null })
const selected = defineModel<string[]>("selected", { default: () => [] })

const captionId = useId()
const collator = computed(() => new Intl.Collator(props.locale, { numeric: true }))
const keyOf = (row: Row) => String(row[props.rowKey])
const empty = (v: unknown) => v === null || v === undefined || v === ""

const sorted = computed(() => {
  const by = sort.value
  if (!by) return props.rows
  const flip = by.direction === "ascending" ? 1 : -1
  return [...props.rows].sort((a, b) => {
    const x = a[by.key]
    const y = b[by.key]
    if (empty(x) || empty(y)) return Number(empty(x)) - Number(empty(y))
    const order = typeof x === "number" && typeof y === "number" ? x - y : collator.value.compare(String(x), String(y))
    return order * flip
  })
})

// Ascending, then descending, then back to the given order.
function toggleSort(key: string) {
  const by = sort.value
  if (by?.key !== key) sort.value = { key, direction: "ascending" }
  else sort.value = by.direction === "ascending" ? { key, direction: "descending" } : null
}

const chosen = computed(() => new Set(selected.value))
const count = computed(() => props.rows.filter((r) => chosen.value.has(keyOf(r))).length)
const all = computed(() =>
  count.value === 0 ? false : count.value === props.rows.length ? true : ("indeterminate" as const),
)
// Keys of rows not on screen (another page) are left as they are.
function selectAll(on: boolean) {
  const here = new Set(props.rows.map(keyOf))
  const others = selected.value.filter((k) => !here.has(k))
  selected.value = on ? [...others, ...here] : others
}
function selectRow(key: string, on: boolean) {
  selected.value = on ? [...selected.value, key] : selected.value.filter((k) => k !== key)
}
</script>

<template>
  <div class="k-data-table" data-kiln role="region" :aria-labelledby="captionId" tabindex="0">
    <table>
      <caption :id="captionId">{{ caption }}</caption>
      <thead>
        <tr>
          <th v-if="selectable" scope="col" class="k-data-table-select">
            <label class="k-data-table-check">
              <KCheckbox :checked="all" :aria-label="selectAllLabel" :disabled="!rows.length" @update:checked="(v: unknown) => selectAll(v === true)">
                <KCheckboxIndicator />
              </KCheckbox>
            </label>
          </th>
          <th
            v-for="column in columns"
            :key="column.key"
            scope="col"
            :data-align="column.align"
            :aria-sort="sort?.key === column.key ? sort.direction : undefined"
          >
            <button v-if="column.sortable" type="button" class="k-data-table-sort" @click="toggleSort(column.key)">
              {{ column.label }}
              <span class="k-data-table-arrow" aria-hidden="true" />
            </button>
            <template v-else>{{ column.label }}</template>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in sorted" :key="keyOf(row)" :data-selected="chosen.has(keyOf(row)) ? '' : undefined">
          <td v-if="selectable" class="k-data-table-select">
            <label class="k-data-table-check">
              <KCheckbox
                :checked="chosen.has(keyOf(row))"
                :aria-label="`選取 ${row[rowLabel ?? columns[0].key]}`"
                @update:checked="(v: unknown) => selectRow(keyOf(row), v === true)"
              >
                <KCheckboxIndicator />
              </KCheckbox>
            </label>
          </td>
          <td v-for="column in columns" :key="column.key" :data-align="column.align">
            <slot :name="`cell-${column.key}`" :row="row" :value="row[column.key]">{{ row[column.key] }}</slot>
          </td>
        </tr>
        <tr v-if="!rows.length">
          <td class="k-data-table-empty" :colspan="columns.length + (selectable ? 1 : 0)">
            <slot name="empty">{{ emptyText }}</slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
