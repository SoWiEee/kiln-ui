<script setup lang="ts">
import { ref } from "vue"
import {
  KCombobox,
  KComboboxClear,
  KComboboxContent,
  KComboboxControl,
  KComboboxEmpty,
  KComboboxInput,
  KComboboxItem,
  KComboboxItemIndicator,
  KComboboxItemText,
  KComboboxLabel,
  KComboboxList,
  KComboboxTrigger,
} from "@kiln/combobox"
import KButton from "@kiln/button/KButton.vue"

const cities = [
  { value: "taipei", label: "台北" },
  { value: "taichung", label: "台中" },
  { value: "tainan", label: "台南" },
  { value: "kaohsiung", label: "高雄" },
  { value: "hualien", label: "花蓮", disabled: true },
  { value: "yilan", label: "宜蘭" },
]
const label = (v: string) => cities.find((c) => c.value === v)?.label ?? v
const submitted = ref("無")
function onSubmit(e: Event) {
  submitted.value = String(new FormData(e.target as HTMLFormElement).get("city") || "無")
}
</script>

<template>
  <section aria-labelledby="combobox">
    <h2 id="combobox">Combobox</h2>
    <form class="stack form" data-testid="combobox-form" @submit.prevent="onSubmit">
      <KCombobox name="city" :item-to-label="label">
        <KComboboxLabel>城市</KComboboxLabel>
        <KComboboxControl>
          <KComboboxInput placeholder="輸入城市名稱" data-testid="combobox-input" />
          <KComboboxClear aria-label="清除城市" data-testid="combobox-clear" />
          <KComboboxTrigger aria-label="顯示城市" data-testid="combobox-trigger" />
        </KComboboxControl>
        <KComboboxContent data-testid="combobox-list">
          <KComboboxList>
            <KComboboxItem v-for="c in cities" :key="c.value" :value="c.value" :disabled="c.disabled">
              <KComboboxItemText>{{ c.label }}</KComboboxItemText>
              <KComboboxItemIndicator />
            </KComboboxItem>
          </KComboboxList>
          <KComboboxEmpty>找不到符合的城市</KComboboxEmpty>
        </KComboboxContent>
      </KCombobox>
      <KButton type="submit" variant="secondary">送出城市</KButton>
    </form>
    <p data-testid="combobox-submitted">送出的城市：{{ submitted }}</p>
  </section>
</template>
