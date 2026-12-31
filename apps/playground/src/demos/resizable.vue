<script setup lang="ts">
import { KResizable, KResizableHandle, KResizablePanel } from "@kiln/resizable"
</script>

<template>
  <KResizable class="w-wide" data-testid="resizable">
    <KResizablePanel :default-size="35">目錄</KResizablePanel>
    <KResizableHandle aria-label="調整目錄寬度" data-testid="resizable-handle" />
    <KResizablePanel>內文</KResizablePanel>
  </KResizable>
</template>
