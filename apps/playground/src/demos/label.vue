<script setup lang="ts">
import { KLabel } from "@kiln/label"
import { KSwitch, KSwitchThumb } from "@kiln/switch"
</script>

<template>
  <div class="row">
    <KLabel for="reminder-switch">每晚提醒</KLabel>
    <KSwitch id="reminder-switch" data-testid="label-switch"><KSwitchThumb /></KSwitch>
  </div>
</template>
