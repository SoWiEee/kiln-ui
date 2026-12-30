<script setup lang="ts">
import { ref } from "vue"
import {
  KCommand,
  KCommandEmpty,
  KCommandGroup,
  KCommandGroupLabel,
  KCommandInput,
  KCommandItem,
  KCommandList,
  KCommandShortcut,
} from "@kiln/command"

const ran = ref("")
</script>

<template>
  <KCommand class="command" data-testid="command">
    <KCommandInput aria-label="搜尋指令" placeholder="搜尋" data-testid="command-input" />
    <KCommandList>
      <KCommandGroup>
        <KCommandGroupLabel>文章</KCommandGroupLabel>
        <KCommandItem value="new" shortcut="alt+n" @select="ran = 'new'">新增文章<KCommandShortcut /></KCommandItem>
        <KCommandItem value="publish" @select="ran = 'publish'">發布草稿</KCommandItem>
      </KCommandGroup>
      <KCommandGroup>
        <KCommandGroupLabel>前往</KCommandGroupLabel>
        <KCommandItem value="settings" @select="ran = 'settings'">設定</KCommandItem>
      </KCommandGroup>
    </KCommandList>
    <KCommandEmpty>沒有符合的指令</KCommandEmpty>
  </KCommand>
  <p class="muted" data-testid="command-ran">{{ ran }}</p>
</template>

<style scoped>
.command {
  width: min(420px, 100%);
}
</style>
