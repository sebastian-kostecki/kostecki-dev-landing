<script setup lang="ts">
import { Icon } from '@iconify/vue'

defineProps<{
  name: string
  icon?: string
  image?: string
  usedIn?: string
}>()
</script>

<template>
  <li class="flex items-start gap-4 py-4">
    <span
      v-if="icon || image"
      class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center text-foreground"
    >
      <Icon v-if="icon" :icon="icon" class="h-5 w-5" />
      <img v-else-if="image" :src="image" :alt="name" class="h-5 w-5 object-contain" />
    </span>
    <div class="min-w-0 flex-1 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-4">
      <p class="font-mono text-sm font-medium text-foreground">{{ name }}</p>
      <p v-if="usedIn" class="mt-1 text-sm leading-snug text-muted-foreground sm:mt-0">
        {{ usedIn }}
      </p>
    </div>
  </li>
</template>
