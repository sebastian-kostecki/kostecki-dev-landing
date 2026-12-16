<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import HeroIntro from '@/components/hero/HeroIntro.vue'
import DuotonePhoto from '@/components/hero/DuotonePhoto.vue'
import SummaryPanel from '@/components/ui/SummaryPanel.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import PanelAlphaFeature from '@/components/ui/PanelAlphaFeature.vue'
import CommercialProjectGroup from '@/components/ui/CommercialProjectGroup.vue'
import ProductTeaser from '@/components/ui/ProductTeaser.vue'
import RecommendationQuote from '@/components/ui/RecommendationQuote.vue'
import AiWorkflowSection from '@/components/ui/AiWorkflowSection.vue'
import CollaborationSection from '@/components/ui/CollaborationSection.vue'
import { computed } from 'vue'
import { useContent } from '@/composables/useContent'
import { useLocalePaths } from '@/router/localized'

const content = useContent()
const { path } = useLocalePaths()

const featuredPersonal = computed(() =>
  content.value.projects.personal.items.filter((project) => project.featured),
)
</script>

<template>
  <div class="flex flex-col">
    <section class="relative overflow-hidden">
      <div aria-hidden="true" class="gradient-hero absolute inset-0" />
      <div aria-hidden="true" class="grid-lines absolute inset-0" />

      <div
        class="site-container relative grid items-center gap-12 pt-24 pb-24 sm:pt-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:pt-40"
      >
        <HeroIntro />
        <SummaryPanel />
      </div>
    </section>

    <section class="py-24">
      <div class="site-container grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <SectionHeading :index="content.about.index" :title="content.about.title" />
          <div class="corner-frame mx-3 max-w-[11rem] sm:max-w-[15rem]">
            <DuotonePhoto
              src="/assets/about/sebastian.webp"
              :alt="content.ui.photoAlt"
              :placeholder-label="content.ui.photoPlaceholder"
            />
          </div>
        </div>
        <div class="space-y-5 text-base leading-relaxed text-muted-foreground lg:col-span-8">
          <p v-for="(paragraph, i) in content.about.paragraphs" :key="i">{{ paragraph }}</p>
        </div>
      </div>
    </section>

    <section class="py-24">
      <div class="site-container">
        <SectionHeading
          :index="content.projects.homeExperience.index"
          :title="content.projects.homeExperience.title"
          :subtitle="content.projects.homeExperience.subtitle"
        />
        <div class="space-y-5">
          <PanelAlphaFeature :project="content.projects.featured" />
          <RecommendationQuote
            v-if="content.recommendation.quote.trim()"
            :recommendation="content.recommendation"
          />
          <CommercialProjectGroup :group="content.projects.commercialGroup" compact />
        </div>
      </div>
    </section>

    <section class="py-24">
      <div class="site-container">
        <SectionHeading
          :index="content.projects.homeProducts.index"
          :title="content.projects.homeProducts.title"
          :subtitle="content.projects.homeProducts.subtitle"
        />
        <div class="grid gap-5 lg:grid-cols-3">
          <ProductTeaser
            v-for="project in featuredPersonal"
            :key="project.title"
            :project="project"
          />
        </div>
        <div class="mt-10">
          <RouterLink
            :to="path('projects')"
            class="inline-flex min-h-6 items-center gap-2 font-mono text-sm font-semibold text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-primary-glow hover:decoration-primary-glow"
          >
            {{ content.ui.seeAllProjects }}
            <ArrowRight class="h-4 w-4" />
          </RouterLink>
        </div>
      </div>
    </section>

    <AiWorkflowSection />

    <CollaborationSection />
  </div>
</template>
