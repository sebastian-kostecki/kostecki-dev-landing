<script setup lang="ts">
import type { Recommendation } from '@/types/content'

defineProps<{
  recommendation: Recommendation
}>()
</script>

<template>
  <figure class="panel mt-5 rounded-md p-6 sm:p-8">
    <blockquote class="text-base leading-relaxed text-card-foreground">
      <p>{{ recommendation.quote }}</p>
    </blockquote>
    <figcaption class="mt-4 font-mono text-xs text-muted-foreground">
      <span class="font-semibold text-foreground">{{ recommendation.author }}</span>
      <span aria-hidden="true"> / </span>
      <span>{{ recommendation.role }}</span>
      <span aria-hidden="true"> / </span>
      <a
        :href="recommendation.url"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex min-h-6 items-center text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-primary-glow hover:decoration-primary-glow"
      >
        LinkedIn
      </a>
    </figcaption>
  </figure>
</template>
