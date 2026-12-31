<script setup lang="ts">
import {
  KTriggerMenu,
  KTriggerMenuContent,
  KTriggerMenuEmpty,
  KTriggerMenuInput,
  KTriggerMenuItem,
  KTriggerMenuList,
} from "@kiln/trigger-menu"
</script>

<template>
  <div class="stack form">
    <KTriggerMenu :triggers="[{ char: '#' }]">
      <KTriggerMenuInput aria-label="筆記標籤" placeholder="輸入 # 加上標籤" data-testid="trigger-input" />
      <KTriggerMenuContent>
        <KTriggerMenuList>
          <KTriggerMenuItem value="sleep" label="睡眠">#睡眠</KTriggerMenuItem>
          <KTriggerMenuItem value="breath" label="呼吸">#呼吸</KTriggerMenuItem>
          <KTriggerMenuItem value="journal" label="日記">#日記</KTriggerMenuItem>
        </KTriggerMenuList>
        <KTriggerMenuEmpty>沒有這個標籤</KTriggerMenuEmpty>
      </KTriggerMenuContent>
    </KTriggerMenu>
  </div>
</template>
