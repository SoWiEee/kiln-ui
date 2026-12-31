<script setup lang="ts">
import {
  KFileInput,
  KFileInputDropzone,
  KFileInputItem,
  KFileInputItemRemove,
  KFileInputList,
  KFileInputTrigger,
  formatFileSize,
} from "@kiln/file-input"
</script>

<template>
  <KFileInput class="w-wide" name="attachments" multiple accept="image/*,.pdf" data-testid="file-input">
    <KFileInputDropzone data-testid="dropzone">
      <p>把練習單拖到這裡，或</p>
      <KFileInputTrigger data-testid="file-trigger">選擇檔案</KFileInputTrigger>
      <p class="hint">圖片或 PDF</p>
    </KFileInputDropzone>
    <KFileInputList aria-label="已選的檔案" data-testid="file-list">
      <KFileInputItem v-slot="{ state }">
        <span>{{ state.file.name }}</span>
        <span>{{ formatFileSize(state.file.size) }}</span>
        <KFileInputItemRemove :aria-label="`移除 ${state.file.name}`" />
      </KFileInputItem>
    </KFileInputList>
  </KFileInput>
</template>

<style scoped>
.hint {
  font-size: var(--kiln-text-caption);
}
</style>
