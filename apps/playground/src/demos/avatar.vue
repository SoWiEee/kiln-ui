<script setup lang="ts">
import { KAvatar, KAvatarFallback, KAvatarImage } from "@kiln/avatar"
</script>

<template>
  <div class="row" data-testid="avatars">
    <KAvatar data-size="sm"><KAvatarFallback>林</KAvatarFallback></KAvatar>
    <KAvatar>
      <KAvatarImage src="/does-not-exist.png" alt="陳怡君" />
      <KAvatarFallback data-testid="avatar-fallback">怡君</KAvatarFallback>
    </KAvatar>
    <KAvatar data-size="lg"><KAvatarFallback>KS</KAvatarFallback></KAvatar>
  </div>
</template>
