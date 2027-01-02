<script setup lang="ts">
import { KSpeechCard, KSpeechCardName, KSpeechCardQuote } from "@kiln/speech-card"
</script>

<template>
  <div class="row" data-testid="speech-card" style="align-items: stretch">
    <KSpeechCard style="width: 12rem">
      <KSpeechCardQuote>先看圖表，再回頭讀文字</KSpeechCardQuote>
      <KSpeechCardName as="h4">圖表優先</KSpeechCardName>
    </KSpeechCard>
    <KSpeechCard style="width: 12rem">
      <KSpeechCardQuote>一句話寫下作者真正的主張</KSpeechCardQuote>
      <KSpeechCardName as="h4">主張還原</KSpeechCardName>
    </KSpeechCard>
  </div>
</template>
