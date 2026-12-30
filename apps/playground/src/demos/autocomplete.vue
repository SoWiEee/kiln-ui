<script setup lang="ts">
import {
  KAutocomplete,
  KAutocompleteContent,
  KAutocompleteControl,
  KAutocompleteEmpty,
  KAutocompleteInput,
  KAutocompleteItem,
  KAutocompleteItemText,
  KAutocompleteLabel,
  KAutocompleteList,
} from "@kiln/autocomplete"

const topics = ["呼吸練習", "睡前日記", "情緒命名", "界線練習", "正念散步"]
</script>

<template>
  <div class="stack form">
    <KAutocomplete>
      <KAutocompleteLabel>搜尋練習</KAutocompleteLabel>
      <KAutocompleteControl>
        <KAutocompleteInput placeholder="例如：呼吸" data-testid="autocomplete-input" />
      </KAutocompleteControl>
      <KAutocompleteContent>
        <KAutocompleteList>
          <KAutocompleteItem v-for="t in topics" :key="t" :value="t">
            <KAutocompleteItemText>{{ t }}</KAutocompleteItemText>
          </KAutocompleteItem>
        </KAutocompleteList>
        <KAutocompleteEmpty>沒有相符的練習</KAutocompleteEmpty>
      </KAutocompleteContent>
    </KAutocomplete>
  </div>
</template>
