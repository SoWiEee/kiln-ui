<script setup lang="ts">
import {
  KAccordion,
  KAccordionContent,
  KAccordionHeader,
  KAccordionItem,
  KAccordionPanel,
  KAccordionTrigger,
} from "@kiln/accordion"
</script>

<template>
  <KAccordion data-testid="accordion" class="w-wide">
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
</template>
