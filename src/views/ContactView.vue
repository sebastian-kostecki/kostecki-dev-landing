<script setup lang="ts">
import { computed } from 'vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import SocialLinkRow from '@/components/ui/SocialLinkRow.vue'
import { useContent } from '@/composables/useContent'
import { useLocalePaths } from '@/router/localized'

const content = useContent()
const { href } = useLocalePaths()
const hasCv = computed(() => content.value.cv.href.length > 0)
</script>

<template>
  <div class="relative">
    <div aria-hidden="true" class="gradient-hero absolute inset-x-0 top-0 h-80" />
    <div aria-hidden="true" class="grid-lines absolute inset-x-0 top-0 h-80" />
    <div class="relative mx-auto max-w-3xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionHeading
        :index="content.contact.index"
        :title="content.contact.title"
        :subtitle="content.contact.subtitle"
        centered
      />
      <section
        v-if="content.contact.brief.items.length"
        class="panel mb-8 rounded-md p-6"
        aria-labelledby="contact-brief-title"
      >
        <h3 id="contact-brief-title" class="font-mono text-sm font-semibold text-foreground">
          {{ content.contact.brief.title }}
        </h3>
        <ul class="mt-3 space-y-2 text-base leading-relaxed text-muted-foreground">
          <li v-for="item in content.contact.brief.items" :key="item" class="flex gap-3">
            <span aria-hidden="true" class="font-mono text-muted-foreground/60">/</span>
            <span>{{ item }}</span>
          </li>
        </ul>
      </section>
      <div class="grid gap-4">
        <SocialLinkRow
          v-for="method in content.contact.methods"
          :key="method.type"
          :href="method.href"
          :label="method.label"
          :value="method.value"
          :type="method.type"
        />
      </div>
      <div v-if="hasCv" class="mt-8 flex justify-center">
        <RouterLink :to="href(content.cv.href)" class="btn-secondary">
          {{ content.ui.downloadCv }}
        </RouterLink>
      </div>
    </div>
  </div>
</template>
