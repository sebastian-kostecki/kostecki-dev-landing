<script setup lang="ts">
import { d, tile, tileBorder, viewBox } from '@/brand/mark'

// Decorative: the accessible name is always the text brand name next to the mark.
// The red terminal cursor (`accent` in mark.json) is left out here to keep the red budget;
// only the favicon and the OG image carry it.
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
  </svg>
</template>
