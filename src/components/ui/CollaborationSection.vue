<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import { useContent } from '@/composables/useContent'
import { useLocalePaths } from '@/router/localized'
import { COLLABORATION_ANCHOR } from '@/router/scroll'

const content = useContent()
const { href } = useLocalePaths()
</script>

<template>
  <section :id="COLLABORATION_ANCHOR" class="py-24" aria-labelledby="collaboration-heading">
    <div class="site-container">
      <SectionHeading
        heading-id="collaboration-heading"
        :index="content.collaboration.index"
        :title="content.collaboration.title"
      />

      <p class="max-w-2xl text-base leading-relaxed text-muted-foreground">
        {{ content.collaboration.sentence }}
      </p>

      <div class="mt-8">
        <RouterLink :to="href(content.collaboration.cta.href)" class="btn-primary">
          {{ content.collaboration.cta.label }}
          <ArrowRight class="h-4 w-4" aria-hidden="true" />
        </RouterLink>
      </div>
    </div>
  </section>
</template>
