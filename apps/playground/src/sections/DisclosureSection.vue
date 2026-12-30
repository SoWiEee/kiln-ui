<script setup lang="ts">
import {
  KAccordion,
  KAccordionContent,
  KAccordionHeader,
  KAccordionItem,
  KAccordionPanel,
  KAccordionTrigger,
} from "@kiln/accordion"
import { KTabs, KTabsIndicator, KTabsList, KTabsPanel, KTabsTab } from "@kiln/tabs"
</script>

<template>
  <section aria-labelledby="disclosure">
    <h2 id="disclosure">Tabs · Accordion</h2>
    <KTabs default-value="outline" data-testid="tabs">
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

    <KAccordion data-testid="accordion" class="accordion">
      <KAccordionItem value="who">
        <KAccordionHeader><KAccordionTrigger>適合誰？</KAccordionTrigger></KAccordionHeader>
        <KAccordionPanel><KAccordionContent>常覺得累、卻說不出為什麼的人。</KAccordionContent></KAccordionPanel>
      </KAccordionItem>
      <KAccordionItem value="time">
        <KAccordionHeader><KAccordionTrigger>要花多少時間？</KAccordionTrigger></KAccordionHeader>
        <KAccordionPanel><KAccordionContent>每週約一小時，共八週。</KAccordionContent></KAccordionPanel>
      </KAccordionItem>
      <KAccordionItem value="refund" disabled>
        <KAccordionHeader><KAccordionTrigger>可以退費嗎？（整理中）</KAccordionTrigger></KAccordionHeader>
        <KAccordionPanel><KAccordionContent>整理中。</KAccordionContent></KAccordionPanel>
      </KAccordionItem>
    </KAccordion>
  </section>
</template>

<style scoped>
.accordion {
  margin-top: var(--kiln-space-m);
  max-width: 560px;
}
</style>
