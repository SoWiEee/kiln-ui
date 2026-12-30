<script setup lang="ts">
import { ref } from "vue"
import KButton from "@kiln/button/KButton.vue"
import {
  KDialog,
  KDialogBackdrop,
  KDialogClose,
  KDialogContent,
  KDialogDescription,
  KDialogFooter,
  KDialogHeader,
  KDialogTitle,
  KDialogTrigger,
} from "@kiln/dialog"
import { KField, KFieldError, KFieldLabel } from "@kiln/field"
import {
  KSelect,
  KSelectContent,
  KSelectItem,
  KSelectItemIndicator,
  KSelectTrigger,
  KSelectValue,
} from "@kiln/select"

const presses = ref(0)
const theme = ref<"light" | "dark">("light")
const deleted = ref(false)
const submitted = ref("")
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const roles = [
  { value: "viewer", label: "檢視者" },
  { value: "editor", label: "編輯者" },
  { value: "owner", label: "擁有者", disabled: true },
  { value: "admin", label: "管理員" },
]

function toggleTheme() {
  theme.value = theme.value === "light" ? "dark" : "light"
  document.documentElement.dataset.theme = theme.value
}

function submit(event: Event) {
  submitted.value = String(new FormData(event.currentTarget as HTMLFormElement).get("role"))
}
</script>

<template>
  <main class="page">
    <h1>Kiln UI</h1>

    <section aria-labelledby="buttons">
      <h2 id="buttons">Button</h2>
      <div class="row">
        <KButton data-testid="primary" @click="presses++">主要按鈕</KButton>
        <KButton variant="secondary">次要按鈕</KButton>
        <KButton variant="ghost">文字按鈕</KButton>
        <KButton variant="danger">刪除</KButton>
        <KButton size="sm">小按鈕</KButton>
        <KButton disabled>停用</KButton>
        <KButton data-testid="pending" pending-announcement="儲存中" @click="() => wait(800)">
          儲存
        </KButton>
      </div>
      <p data-testid="presses">按了 {{ presses }} 次</p>
    </section>

    <section aria-labelledby="dialogs">
      <h2 id="dialogs">Dialog</h2>
      <KDialog>
        <KDialogTrigger data-testid="dialog-trigger">刪除專案</KDialogTrigger>
        <KDialogBackdrop data-testid="dialog-backdrop" />
        <KDialogContent data-testid="dialog">
          <KDialogHeader>
            <KDialogTitle>刪除這個專案？</KDialogTitle>
            <KDialogDescription>專案裡的檔案會一起刪除，之後無法復原</KDialogDescription>
          </KDialogHeader>
          <KDialogFooter>
            <KDialogClose>取消</KDialogClose>
            <KDialogClose data-variant="danger" @click="deleted = true">刪除</KDialogClose>
          </KDialogFooter>
        </KDialogContent>
      </KDialog>
      <p data-testid="deleted">{{ deleted ? "已刪除" : "尚未刪除" }}</p>
    </section>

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

    <KButton variant="secondary" data-testid="theme" @click="toggleTheme">
      切換為{{ theme === "light" ? "深色" : "淺色" }}
    </KButton>
  </main>
</template>

<style>
.page {
  max-width: 960px;
  margin: 0 auto;
  padding: var(--kiln-space-xl) var(--kiln-space-m);
}
.page h1 {
  font-family: var(--kiln-font-serif);
  font-size: var(--kiln-text-display);
  letter-spacing: 0.06em;
}
.page section {
  margin-bottom: var(--kiln-space-l);
}
.row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--kiln-space-s);
  align-items: center;
}
.stack {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--kiln-space-s);
}
</style>
