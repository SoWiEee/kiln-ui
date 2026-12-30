<script setup lang="ts">
import { KMenu, KMenuContent, KMenuItem, KMenuSeparator } from "@kiln/menu"
import { KMenubar, KMenubarTrigger } from "@kiln/menubar"
</script>

<template>
  <KMenubar aria-label="編輯器" data-testid="menubar">
    <KMenu>
      <KMenubarTrigger>檔案</KMenubarTrigger>
      <KMenuContent>
        <KMenuItem>新增文章</KMenuItem>
        <KMenuItem>開啟草稿</KMenuItem>
      </KMenuContent>
    </KMenu>
    <KMenu>
      <KMenubarTrigger>編輯</KMenubarTrigger>
      <KMenuContent>
        <KMenuItem>復原</KMenuItem>
        <KMenuSeparator />
        <KMenuItem>全選</KMenuItem>
      </KMenuContent>
    </KMenu>
    <KMenu>
      <KMenubarTrigger>檢視</KMenubarTrigger>
      <KMenuContent>
        <KMenuItem>預覽</KMenuItem>
      </KMenuContent>
    </KMenu>
  </KMenubar>
</template>
