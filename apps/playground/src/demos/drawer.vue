<script setup lang="ts">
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
</script>

<template>
  <div class="row">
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
  </div>
</template>
