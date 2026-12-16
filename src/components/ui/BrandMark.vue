<script setup lang="ts">
import { accent as cursor, d, tile, tileBorder, viewBox } from '@/brand/mark'

// Decorative: the accessible name is always the text brand name next to the mark.
// `accent` adds the red terminal cursor; layout chrome leaves it out to keep the red budget.
withDefaults(defineProps<{ accent?: boolean }>(), { accent: false })
</script>

<template>
  <svg :viewBox="viewBox" aria-hidden="true" focusable="false" class="block h-8 w-8 shrink-0">
    <rect
      :x="tile.x"
      :y="tile.y"
      :width="tile.size"
      :height="tile.size"
      :rx="tile.radius"
      :fill="tile.fill"
      :stroke="tileBorder.color"
      :stroke-opacity="tileBorder.opacity"
    />
    <path :d="d" fill="#ffffff" />
    <rect
      v-if="accent"
      :x="cursor.x"
      :y="cursor.y"
      :width="cursor.width"
      :height="cursor.height"
      :fill="cursor.fill"
    />
  </svg>
</template>
