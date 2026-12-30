<script setup lang="ts">
import { KTree, KTreeGroup, KTreeItem, KTreeItemIndicator, KTreeItemLabel } from "@kiln/tree"
</script>

<template>
  <KTree aria-label="課程檔案" :default-expanded="['unit-1']" data-testid="tree">
    <KTreeItem value="unit-1">
      <KTreeItemLabel><KTreeItemIndicator />第一單元</KTreeItemLabel>
      <KTreeGroup>
        <KTreeItem value="unit-1/notes"><KTreeItemLabel>講義.pdf</KTreeItemLabel></KTreeItem>
        <KTreeItem value="unit-1/sheet"><KTreeItemLabel>練習單.pdf</KTreeItemLabel></KTreeItem>
      </KTreeGroup>
    </KTreeItem>
    <KTreeItem value="unit-2">
      <KTreeItemLabel><KTreeItemIndicator />第二單元</KTreeItemLabel>
      <KTreeGroup>
        <KTreeItem value="unit-2/notes"><KTreeItemLabel>講義.pdf</KTreeItemLabel></KTreeItem>
      </KTreeGroup>
    </KTreeItem>
    <KTreeItem value="readme"><KTreeItemLabel>說明.md</KTreeItemLabel></KTreeItem>
  </KTree>
</template>
