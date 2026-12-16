<script setup lang="ts">
import type { CommercialProjectItem } from '@/types/content'

defineProps<{
  item: CommercialProjectItem
}>()
</script>

<template>
  <article class="rounded-md border border-border/70 bg-secondary/30 p-4">
    <h4 class="font-mono text-sm font-semibold text-card-foreground">{{ item.title }}</h4>
    <p class="mt-2 text-sm leading-relaxed text-muted-foreground">{{ item.description }}</p>
  </article>
</template>
