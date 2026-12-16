<script setup lang="ts">
import SectionHeading from '@/components/ui/SectionHeading.vue'
import SkillBadge from '@/components/ui/SkillBadge.vue'
import SkillCompetencyCard from '@/components/ui/SkillCompetencyCard.vue'
import { useContent } from '@/composables/useContent'

const content = useContent()
</script>

<template>
  <div class="relative">
    <div aria-hidden="true" class="gradient-hero absolute inset-x-0 top-0 h-80" />
    <div class="site-container relative py-24">
      <SectionHeading
        :index="content.skills.index"
        :title="content.skills.title"
        :subtitle="content.skills.subtitle"
      />

      <div class="space-y-14">
        <section>
          <div class="mb-5 flex items-center gap-4">
            <h3 class="font-mono text-lg font-semibold text-foreground">
              {{ content.skills.coreTitle }}
            </h3>
            <span aria-hidden="true" class="h-px flex-1 bg-border" />
            <span class="font-mono text-xs text-muted-foreground">
              {{ content.skills.core.length }}
            </span>
          </div>
          <div class="fill-last-2-sm fill-last-3-lg grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <SkillBadge
              v-for="skill in content.skills.core"
              :key="skill.name"
              :name="skill.name"
              :icon="skill.icon"
              :image="skill.image"
              :level="skill.level"
              :used-in="skill.usedIn"
            />
          </div>
        </section>

        <section :aria-label="content.skills.competenciesLabel">
          <div class="fill-last-2-md grid gap-5 md:grid-cols-2">
            <SkillCompetencyCard
              v-for="category in content.skills.categories"
              :key="category.name"
              :category="category"
            />
          </div>
        </section>
      </div>
    </div>
  </div>
</template>
