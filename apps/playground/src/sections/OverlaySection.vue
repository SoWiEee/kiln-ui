<script setup lang="ts">
import { ref } from "vue"
import {
  KAlertDialog,
  KAlertDialogBackdrop,
  KAlertDialogClose,
  KAlertDialogContent,
  KAlertDialogDescription,
  KAlertDialogFooter,
  KAlertDialogHeader,
  KAlertDialogTitle,
  KAlertDialogTrigger,
} from "@kiln/alert-dialog"
import {
  KDrawer,
  KDrawerBackdrop,
  KDrawerClose,
  KDrawerContent,
  KDrawerDescription,
  KDrawerFooter,
  KDrawerHandle,
  KDrawerTitle,
  KDrawerTrigger,
} from "@kiln/drawer"
import {
  KPopover,
  KPopoverClose,
  KPopoverContent,
  KPopoverDescription,
  KPopoverTitle,
  KPopoverTrigger,
} from "@kiln/popover"
import KButton from "@kiln/button/KButton.vue"

const answer = ref("尚未回答")
</script>

<template>
  <section aria-labelledby="overlays">
    <h2 id="overlays">Popover · Drawer · Alert Dialog</h2>
    <div class="row">
      <KPopover>
        <KPopoverTrigger data-testid="popover-trigger">這是什麼？</KPopoverTrigger>
        <KPopoverContent data-testid="popover">
          <KPopoverTitle>學習進度</KPopoverTitle>
          <KPopoverDescription>完成一個單元的練習，進度才會往前。</KPopoverDescription>
          <div class="row">
            <KButton variant="secondary" size="sm">看單元</KButton>
            <KPopoverClose>知道了</KPopoverClose>
          </div>
        </KPopoverContent>
      </KPopover>
      <button type="button" class="plain" data-testid="after-popover">下一個按鈕</button>

      <KDrawer>
        <KDrawerTrigger data-testid="drawer-trigger">開啟底部面板</KDrawerTrigger>
        <KDrawerBackdrop data-testid="drawer-backdrop" />
        <KDrawerContent data-testid="drawer">
          <KDrawerHandle aria-label="調整面板高度" />
          <KDrawerTitle>篩選課程</KDrawerTitle>
          <KDrawerDescription>選好條件後按套用。</KDrawerDescription>
          <KDrawerFooter>
            <KDrawerClose>取消</KDrawerClose>
            <KDrawerClose data-variant="primary">套用</KDrawerClose>
          </KDrawerFooter>
        </KDrawerContent>
      </KDrawer>

      <KDrawer side="right">
        <KDrawerTrigger data-testid="side-drawer-trigger">開啟側邊面板</KDrawerTrigger>
        <KDrawerBackdrop />
        <KDrawerContent data-testid="side-drawer">
          <KDrawerTitle>目錄</KDrawerTitle>
          <KDrawerDescription>跳到任一章。</KDrawerDescription>
          <KDrawerFooter><KDrawerClose>關閉</KDrawerClose></KDrawerFooter>
        </KDrawerContent>
      </KDrawer>

      <KAlertDialog @open-change="(open: boolean, d: { returnValue?: unknown }) => { if (!open) answer = String(d?.returnValue ?? '取消') }">
        <KAlertDialogTrigger data-testid="alert-trigger">退出課程</KAlertDialogTrigger>
        <KAlertDialogBackdrop />
        <KAlertDialogContent data-testid="alert">
          <KAlertDialogHeader>
            <KAlertDialogTitle>確定要退出課程？</KAlertDialogTitle>
            <KAlertDialogDescription>退出後進度會保留三十天。</KAlertDialogDescription>
          </KAlertDialogHeader>
          <KAlertDialogFooter>
            <KAlertDialogClose>取消</KAlertDialogClose>
            <KAlertDialogClose data-variant="danger" value="confirm">退出</KAlertDialogClose>
          </KAlertDialogFooter>
        </KAlertDialogContent>
      </KAlertDialog>
    </div>
    <p data-testid="alert-answer">{{ answer }}</p>
  </section>
</template>

<style scoped>
.plain {
  font: inherit;
  padding: var(--kiln-space-xs) var(--kiln-space-sm);
  background: none;
  border: 1px dashed var(--kiln-color-border-strong);
  border-radius: var(--kiln-radius-control);
  color: inherit;
}
</style>
