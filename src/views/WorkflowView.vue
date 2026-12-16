<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import { computed } from 'vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import { useContent } from '@/composables/useContent'
import { useLocale } from '@/composables/useLocale'
import { archiveFolderLabel } from '@/content/archive-proof'
import archive from '@/generated/archive.json'

const content = useContent()
const { locale } = useLocale()

const archiveTotal = computed(() =>
  new Intl.NumberFormat(locale.value === 'pl' ? 'pl-PL' : 'en-US').format(archive.total),
)
</script>

<template>
  <div class="site-container py-24">
    <SectionHeading
      :index="content.aiWorkflow.index"
      :title="content.aiWorkflow.proof.title"
      :subtitle="content.aiWorkflow.proof.lead"
    />

    <ul class="fill-last-2-md grid gap-4 md:grid-cols-2">
      <li
        v-for="item in content.aiWorkflow.proof.items"
        :key="item.url"
        class="panel rounded-md p-5"
      >
        <a :href="item.url" target="_blank" rel="noopener noreferrer" class="link-inline break-all">
          {{ item.project }} / {{ archiveFolderLabel(item.url) }}
          <ArrowUpRight class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </a>
        <p class="mt-3 text-sm leading-relaxed text-muted-foreground">{{ item.shows }}</p>
      </li>
    </ul>

    <div class="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-2">
      <span class="font-mono text-4xl font-semibold text-foreground">{{ archiveTotal }}</span>
      <span class="text-sm text-muted-foreground">
        {{ content.aiWorkflow.proof.counterLabel }}
      </span>
      <a
        v-for="link in content.aiWorkflow.proof.archiveLinks"
        :key="link.url"
        :href="link.url"
        target="_blank"
        rel="noopener noreferrer"
        class="link-inline"
      >
        {{ link.title }}
        <ArrowUpRight class="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </div>
  </div>
</template>
