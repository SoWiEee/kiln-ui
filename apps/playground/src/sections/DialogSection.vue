<script setup lang="ts">
import { ref } from "vue"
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

const deleted = ref(false)
</script>

<template>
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
</template>
