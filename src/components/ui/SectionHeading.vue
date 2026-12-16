<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string
    subtitle?: string
    index?: string
    centered?: boolean
    headingId?: string
  }>(),
  {
    centered: false,
  },
)
</script>

<template>
  <div class="mb-12" :class="centered ? 'mx-auto max-w-2xl text-center' : ''">
    <p v-if="index" class="eyebrow mb-4 font-medium" data-section-label>{{ index }}</p>
    <h2
      :id="headingId"
      class="font-mono text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
    >
      {{ title }}
    </h2>
    <p
      v-if="subtitle"
      class="mt-4 text-base leading-relaxed text-muted-foreground"
      :class="centered ? '' : 'max-w-2xl'"
    >
      {{ subtitle }}
    </p>
  </div>
</template>
