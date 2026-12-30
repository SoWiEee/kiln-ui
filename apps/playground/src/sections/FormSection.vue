<script setup lang="ts">
import { ref } from "vue"
import KButton from "@kiln/button/KButton.vue"
import { KCheckbox, KCheckboxIndicator, KCheckboxLabel } from "@kiln/checkbox"
import { KField, KFieldDescription, KFieldError, KFieldLabel } from "@kiln/field"
import { KInput, KInputClear, KInputGroup } from "@kiln/input"
import { KRadio, KRadioGroup, KRadioIndicator, KRadioLabel } from "@kiln/radio"
import { KSwitch, KSwitchLabel, KSwitchThumb } from "@kiln/switch"
import { KTextarea } from "@kiln/textarea"

const result = ref("")
const plans = [
  { value: "free", label: "免費" },
  { value: "pro", label: "專業" },
  { value: "team", label: "團隊（即將推出）", disabled: true },
  { value: "studio", label: "工作室" },
]

function submit(event: Event) {
  const data = new FormData(event.currentTarget as HTMLFormElement)
  result.value = JSON.stringify(Object.fromEntries(data.entries()))
}
</script>

<template>
  <section aria-labelledby="forms">
    <h2 id="forms">Form controls</h2>
    <form class="stack form" data-testid="form" @submit.prevent="submit">
      <KField name="email">
        <KFieldLabel>電子郵件</KFieldLabel>
        <KInput type="email" required placeholder="name@example.com" data-testid="email" />
        <KFieldError match="valueMissing">請填寫電子郵件</KFieldError>
        <KFieldError match="typeMismatch">格式像 name@example.com</KFieldError>
      </KField>

      <KField name="search">
        <KFieldLabel>搜尋</KFieldLabel>
        <KInputGroup>
          <KInput placeholder="輸入關鍵字" data-testid="search" />
          <KInputClear aria-label="清除搜尋" data-testid="search-clear">✕</KInputClear>
        </KInputGroup>
      </KField>

      <KField name="note">
        <KFieldLabel>備註</KFieldLabel>
        <KTextarea placeholder="想對我們說的話" data-testid="note" />
        <KFieldDescription>最多 500 字</KFieldDescription>
      </KField>

      <div class="stack-tight">
        <h3 id="plan-label" class="group-label">方案</h3>
        <KRadioGroup name="plan" default-value="free" aria-labelledby="plan-label" data-testid="plans">
          <KRadioLabel v-for="plan in plans" :key="plan.value">
            <KRadio :value="plan.value" :disabled="plan.disabled">
              <KRadioIndicator />
            </KRadio>
            {{ plan.label }}
          </KRadioLabel>
        </KRadioGroup>
      </div>

      <KSwitchLabel>
        <KSwitch name="notify" data-testid="notify">
          <KSwitchThumb />
        </KSwitch>
        接收電子報
      </KSwitchLabel>

      <KField name="terms">
        <KCheckboxLabel>
          <KCheckbox required data-testid="terms">
            <KCheckboxIndicator />
          </KCheckbox>
          我同意服務條款
        </KCheckboxLabel>
        <KFieldError match="valueMissing">請先同意服務條款</KFieldError>
      </KField>

      <div>
        <KButton type="submit" data-testid="form-submit">建立帳號</KButton>
      </div>
    </form>
    <p data-testid="form-result">{{ result || "尚未送出" }}</p>
  </section>
</template>
