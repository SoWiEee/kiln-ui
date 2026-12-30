<script setup lang="ts">
import { KOTPInput, KOTPInputGroup, KOTPInputSeparator, KOTPInputSlot } from "@kiln/otp-input"
</script>

<template>
  <KOTPInput name="code" :max-length="6" aria-label="驗證碼" data-testid="otp">
    <KOTPInputGroup>
      <KOTPInputSlot v-for="i in 3" :key="i" :index="i - 1" />
    </KOTPInputGroup>
    <KOTPInputSeparator />
    <KOTPInputGroup>
      <KOTPInputSlot v-for="i in 3" :key="i" :index="i + 2" />
    </KOTPInputGroup>
  </KOTPInput>
</template>
