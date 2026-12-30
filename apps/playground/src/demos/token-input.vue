<script setup lang="ts">
import { Field, FieldLabel } from "@ui-sdk/vue/field"
import { KTokenInput, KTokenInputEditor, KTokenInputToken, KTokenInputTokenRemove } from "@kiln/token-input"
import { KTriggerMenu, KTriggerMenuContent, KTriggerMenuItem, KTriggerMenuList } from "@kiln/trigger-menu"

const people = [
  { value: "lin", label: "林老師" },
  { value: "chen", label: "陳怡君" },
  { value: "wang", label: "王小明" },
]
</script>

<template>
  <div class="stack form">
    <Field>
      <FieldLabel>留言</FieldLabel>
      <KTokenInput :get-token-description="() => '同學'" data-testid="token-input">
        <KTokenInputEditor placeholder="輸入 @ 標記同學" data-testid="token-editor" />
        <KTriggerMenu :triggers="[{ char: '@', type: 'mention', items: people }]">
          <KTriggerMenuContent data-testid="mention-menu">
            <KTriggerMenuList v-slot="{ state }">
              <KTriggerMenuItem
                v-for="item in state.items as { value: string; label: string }[]"
                :key="item.value"
                :value="item.value"
                :label="item.label"
              >
                {{ item.label }}
              </KTriggerMenuItem>
            </KTriggerMenuList>
          </KTriggerMenuContent>
        </KTriggerMenu>
        <template #token="{ token }">
          <KTokenInputToken data-testid="token">
            {{ token.label }}
            <KTokenInputTokenRemove :aria-label="`移除 ${token.label}`" />
          </KTokenInputToken>
        </template>
      </KTokenInput>
    </Field>
  </div>
</template>
