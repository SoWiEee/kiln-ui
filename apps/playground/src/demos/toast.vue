<script setup lang="ts">
import { ref } from "vue"
import KButton from "@kiln/button/KButton.vue"
import { toast } from "@kiln/toast"

const lastAction = ref("")

function saved() {
  toast("已儲存", { description: "變更會同步到所有裝置", duration: 15000 })
}

function failed() {
  toast.error("上傳失敗", {
    description: "檔案超過 10 MB",
    duration: 15000,
    action: { label: "重試", onAction: () => (lastAction.value = "retry") },
  })
}
</script>

<template>
  <div class="row">
    <KButton variant="secondary" data-testid="toast-saved" @click="saved">顯示成功通知</KButton>
    <KButton variant="secondary" data-testid="toast-error" @click="failed">顯示錯誤通知</KButton>
  </div>
  <p data-testid="toast-action">最近的動作：{{ lastAction || "無" }}</p>
</template>
