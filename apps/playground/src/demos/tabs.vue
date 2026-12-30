<script setup lang="ts">
import { KTabs, KTabsIndicator, KTabsList, KTabsPanel, KTabsTab } from "@kiln/tabs"
</script>

<template>
  <KTabs default-value="outline" data-testid="tabs" class="w-wide">
    <KTabsList aria-label="課程內容">
      <KTabsTab value="outline">大綱</KTabsTab>
      <KTabsTab value="notes">筆記</KTabsTab>
      <KTabsTab value="archive" disabled>封存</KTabsTab>
      <KTabsTab value="discussion">討論</KTabsTab>
      <KTabsIndicator data-testid="tabs-indicator" />
    </KTabsList>
    <KTabsPanel value="outline">八個單元，每週一個。</KTabsPanel>
    <KTabsPanel value="notes">還沒有筆記。</KTabsPanel>
    <KTabsPanel value="archive">封存的內容。</KTabsPanel>
    <KTabsPanel value="discussion">討論區下週開放。</KTabsPanel>
  </KTabs>
</template>
