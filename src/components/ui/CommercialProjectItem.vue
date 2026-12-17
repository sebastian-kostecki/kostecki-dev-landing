<script setup lang="ts">
import type { CommercialProjectItem } from '@/types/content'

defineProps<{
  item: CommercialProjectItem
}>()
</script>

<template>
  <li class="py-4">
    <h4 class="font-mono text-sm font-semibold text-card-foreground">{{ item.title }}</h4>
    <p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">{{ item.description }}</p>
  </li>
</template>
