<script setup lang="ts">
import SectionHeading from '@/components/ui/SectionHeading.vue'
import SkillBadge from '@/components/ui/SkillBadge.vue'
import SkillCompetencyCard from '@/components/ui/SkillCompetencyCard.vue'
import { useContent } from '@/composables/useContent'

const content = useContent()
</script>

<template>
  <div>
    <div class="site-container py-24">
      <SectionHeading :title="content.skills.title" as="h1" />

      <div class="space-y-14">
        <section>
          <h3 class="mb-5 font-mono text-lg font-semibold text-foreground">
            {{ content.skills.coreTitle }}
          </h3>
          <ul class="divide-y divide-border border-y border-border">
            <SkillBadge
              v-for="skill in content.skills.core"
              :key="skill.name"
              :name="skill.name"
              :icon="skill.icon"
              :image="skill.image"
              :used-in="skill.usedIn"
            />
          </ul>
        </section>

        <section :aria-label="content.skills.competenciesLabel">
          <ul class="divide-y divide-border border-y border-border">
            <SkillCompetencyCard
              v-for="category in content.skills.categories"
              :key="category.name"
              :category="category"
            />
          </ul>
        </section>
      </div>
    </div>
  </div>
</template>
