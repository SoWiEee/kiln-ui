<script setup lang="ts">
import { ref } from "vue"
import { KMenu, KMenuContent, KMenuItem, KMenuSeparator, KMenuSub, KMenuSubContent, KMenuSubTrigger, KMenuTrigger } from "@kiln/menu"

const lastAction = ref("")
</script>

<template>
  <KMenu @action="(value: string) => (lastAction = value)">
    <KMenuTrigger data-testid="menu-trigger">更多動作</KMenuTrigger>
    <KMenuContent data-testid="menu">
      <KMenuItem value="rename">重新命名</KMenuItem>
      <KMenuItem value="duplicate">建立副本</KMenuItem>
      <KMenuItem value="archive" disabled>封存（無權限）</KMenuItem>
      <KMenuSub>
        <KMenuSubTrigger>分享</KMenuSubTrigger>
        <KMenuSubContent data-testid="menu-share">
          <KMenuItem value="copy-link">複製連結</KMenuItem>
          <KMenuItem value="email">寄電子郵件</KMenuItem>
          <KMenuItem value="embed">嵌入程式碼</KMenuItem>
        </KMenuSubContent>
      </KMenuSub>
      <KMenuSeparator />
      <KMenuItem value="delete" data-variant="danger">刪除</KMenuItem>
    </KMenuContent>
  </KMenu>
  <p data-testid="last-action">最近的動作：{{ lastAction || "無" }}</p>
</template>
