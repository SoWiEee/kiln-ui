<script setup lang="ts">
import { ref } from "vue"
import KButton from "@kiln/button/KButton.vue"
import { KField, KFieldError, KFieldLabel } from "@kiln/field"
import {
  KSelect,
  KSelectContent,
  KSelectItem,
  KSelectItemIndicator,
  KSelectTrigger,
  KSelectValue,
} from "@kiln/select"

const submitted = ref("")
const roles = [
  { value: "viewer", label: "檢視者" },
  { value: "editor", label: "編輯者" },
  { value: "owner", label: "擁有者", disabled: true },
  { value: "admin", label: "管理員" },
]

function submit(event: Event) {
  submitted.value = String(new FormData(event.currentTarget as HTMLFormElement).get("role"))
}
</script>

<template>
  <section aria-labelledby="selects">
    <h2 id="selects">Select</h2>
    <form class="stack" @submit.prevent="submit">
      <KField name="role">
        <KFieldLabel>角色</KFieldLabel>
        <KSelect required placeholder="選擇一個角色">
          <KSelectTrigger data-testid="select-trigger">
            <KSelectValue />
          </KSelectTrigger>
          <KSelectContent data-testid="select-content">
            <KSelectItem
              v-for="role in roles"
              :key="role.value"
              :value="role.value"
              :disabled="role.disabled"
            >
              {{ role.label }}
              <KSelectItemIndicator aria-hidden="true">✓</KSelectItemIndicator>
            </KSelectItem>
          </KSelectContent>
        </KSelect>
        <KFieldError match="valueMissing">請選擇一個角色</KFieldError>
      </KField>
      <div>
        <KButton type="submit" variant="secondary" data-testid="select-submit">送出</KButton>
      </div>
    </form>
    <p data-testid="submitted">送出的值：{{ submitted || "無" }}</p>
  </section>
</template>
