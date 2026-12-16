<script setup lang="ts">
import type { SkillCategory } from '@/types/content'

defineProps<{
  category: SkillCategory
}>()
</script>

<template>
  <li class="py-6 md:grid md:grid-cols-[15rem_1fr] md:gap-8">
    <h3 class="font-mono text-base font-semibold text-foreground">
      {{ category.name }}
    </h3>
    <div class="mt-3 md:mt-0">
      <p v-if="category.description" class="mb-3 text-sm leading-relaxed text-muted-foreground">
        {{ category.description }}
      </p>
      <ul class="tag-list" :aria-label="category.name">
        <li v-for="tag in category.tags" :key="tag">{{ tag }}</li>
      </ul>
    </div>
  </li>
</template>
