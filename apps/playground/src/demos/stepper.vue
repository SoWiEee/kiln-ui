<script setup lang="ts">
import {
  KStepper,
  KStepperIndicator,
  KStepperItem,
  KStepperList,
  KStepperNext,
  KStepperPanel,
  KStepperPrevious,
  KStepperSeparator,
  KStepperTitle,
  KStepperTrigger,
} from "@kiln/stepper"

const steps = [
  { value: "account", title: "建立帳號", body: "輸入電子郵件與密碼。" },
  { value: "plan", title: "選擇方案", body: "每月或一次買斷。" },
  { value: "done", title: "完成", body: "開始第一個單元。" },
]
</script>

<template>
  <KStepper aria-label="報名" default-value="account" data-testid="stepper">
    <KStepperList>
      <KStepperItem v-for="(s, i) in steps" :key="s.value" :value="s.value">
        <KStepperTrigger
          ><KStepperIndicator>{{ i + 1 }}</KStepperIndicator></KStepperTrigger
        >
        <KStepperTitle>{{ s.title }}</KStepperTitle>
        <KStepperSeparator v-if="i < steps.length - 1" />
      </KStepperItem>
    </KStepperList>
    <KStepperPanel v-for="s in steps" :key="s.value" :value="s.value">{{ s.body }}</KStepperPanel>
    <div class="row">
      <KStepperPrevious>上一步</KStepperPrevious>
      <KStepperNext data-testid="stepper-next">下一步</KStepperNext>
    </div>
  </KStepper>
</template>
