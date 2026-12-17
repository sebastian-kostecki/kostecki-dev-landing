<script setup lang="ts">
defineProps<{
  src: string
  alt: string
}>()
</script>

<template>
  <div
    class="duotone relative aspect-[3/4] overflow-hidden rounded-sm border border-border bg-[#141416]"
  >
    <img :src="src" :alt="alt" class="duotone-img h-full w-full object-cover" loading="eager" />
    <span aria-hidden="true" class="duotone-tint absolute inset-0" />
  </div>
</template>
