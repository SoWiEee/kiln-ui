<script setup lang="ts">
import { ref } from "vue"
import KButton from "@kiln/button/KButton.vue"
import {
  KMenu,
  KMenuContent,
  KMenuItem,
  KMenuSeparator,
  KMenuTrigger,
} from "@kiln/menu"
import { toast } from "@kiln/toast"
import { KTooltip, KTooltipContent, KTooltipTrigger } from "@kiln/tooltip"

const lastAction = ref("")

function onAction(value: string) {
  lastAction.value = value
}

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
  <section aria-labelledby="feedback">
    <h2 id="feedback">Toast · Menu · Tooltip</h2>
    <div class="row">
      <KButton variant="secondary" data-testid="toast-saved" @click="saved">顯示成功通知</KButton>
      <KButton variant="secondary" data-testid="toast-error" @click="failed">顯示錯誤通知</KButton>

      <KMenu @action="onAction">
        <KMenuTrigger data-testid="menu-trigger">更多動作</KMenuTrigger>
        <KMenuContent data-testid="menu">
          <KMenuItem value="rename">重新命名</KMenuItem>
          <KMenuItem value="duplicate">建立副本</KMenuItem>
          <KMenuItem value="archive" disabled>封存（無權限）</KMenuItem>
          <KMenuItem value="share">分享</KMenuItem>
          <KMenuSeparator />
          <KMenuItem value="delete" data-variant="danger">刪除</KMenuItem>
        </KMenuContent>
      </KMenu>

      <KTooltip>
        <KTooltipTrigger class="k-button" data-variant="ghost" data-testid="tooltip-trigger">
          分享連結
        </KTooltipTrigger>
        <KTooltipContent data-testid="tooltip">知道連結的人都能檢視</KTooltipContent>
      </KTooltip>
    </div>
    <p data-testid="last-action">最近的動作：{{ lastAction || "無" }}</p>
  </section>
</template>
