<script setup lang="ts">
import { computed } from 'vue'
import CommercialProjectItem from '@/components/ui/CommercialProjectItem.vue'
import type { CommercialProjectGroup } from '@/types/content'

const props = withDefaults(
  defineProps<{
    group: CommercialProjectGroup
    compact?: boolean
  }>(),
  {
    compact: false,
  },
)

const moduleNames = computed(() => props.group.items.map((item) => item.title).join(' · '))
</script>

<template>
  <section class="panel rounded-md p-6 sm:p-8">
    <div class="max-w-2xl">
      <h3 class="font-mono text-xl font-bold text-card-foreground sm:text-2xl">
        {{ group.title }}
      </h3>
      <div
        class="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted-foreground"
      >
        <template v-if="!compact">
          <span>{{ group.context.employer }}</span>
          <span aria-hidden="true">/</span>
          <span>{{ group.context.role }}</span>
          <span aria-hidden="true">/</span>
        </template>
        <span>{{ group.context.period }}</span>
      </div>
      <p class="mt-4 leading-relaxed text-muted-foreground">{{ group.description }}</p>
      <p v-if="!compact" class="mt-4 text-sm font-medium text-foreground">
        {{ group.authorship }}
      </p>
    </div>

    <ul class="tag-list mt-6">
      <li v-for="tag in group.tags" :key="tag">{{ tag }}</li>
    </ul>

    <p v-if="compact" class="mt-6 font-mono text-sm leading-relaxed text-foreground">
      {{ moduleNames }}
    </p>

    <ul v-else class="mt-7 divide-y divide-border border-y border-border">
      <CommercialProjectItem v-for="item in group.items" :key="item.title" :item="item" />
    </ul>
  </section>
</template>
