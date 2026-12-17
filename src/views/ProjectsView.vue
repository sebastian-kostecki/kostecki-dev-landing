<script setup lang="ts">
import SectionHeading from '@/components/ui/SectionHeading.vue'
import PanelAlphaFeature from '@/components/ui/PanelAlphaFeature.vue'
import CommercialProjectGroup from '@/components/ui/CommercialProjectGroup.vue'
import ProjectCard from '@/components/ui/ProjectCard.vue'
import FeaturedProjectCard from '@/components/ui/FeaturedProjectCard.vue'
import { computed } from 'vue'
import { useContent } from '@/composables/useContent'

const content = useContent()

const featuredPersonal = computed(() =>
  content.value.projects.personal.items.filter((project) => project.featured),
)
const otherPersonal = computed(() =>
  content.value.projects.personal.items.filter((project) => !project.featured),
)
</script>

<template>
  <div>
    <div class="site-container py-24">
      <SectionHeading :title="content.projects.title" as="h1" />

      <div class="space-y-6">
        <PanelAlphaFeature :project="content.projects.featured" />
        <CommercialProjectGroup :group="content.projects.commercialGroup" />
      </div>

      <section class="mt-24" aria-labelledby="personal-projects-heading">
        <SectionHeading
          heading-id="personal-projects-heading"
          :title="content.projects.personal.title"
          :subtitle="content.projects.personal.subtitle"
        />

        <div v-if="featuredPersonal.length" class="mb-5 space-y-5">
          <FeaturedProjectCard
            v-for="project in featuredPersonal"
            :key="project.title"
            :project="project"
          />
        </div>

        <div class="fill-last-2-sm fill-last-3-lg grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <ProjectCard v-for="project in otherPersonal" :key="project.title" :project="project" />
        </div>
      </section>
    </div>
  </div>
</template>
