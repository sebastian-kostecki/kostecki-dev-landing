<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import type { FeaturedProject } from '@/types/content'

defineProps<{
  project: FeaturedProject
}>()
</script>

<template>
  <article class="panel overflow-hidden rounded-md p-6 sm:p-8">
    <div class="grid gap-8 lg:grid-cols-[1fr_1.15fr]">
      <div>
        <h3 class="font-mono text-2xl font-bold text-card-foreground sm:text-3xl">
          {{ project.title }}
        </h3>
        <div
          class="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted-foreground"
        >
          <template v-if="project.context.employer">
            <span>{{ project.context.employer }}</span>
            <span aria-hidden="true">/</span>
          </template>
          <span>{{ project.context.role }}</span>
          <span aria-hidden="true">/</span>
          <span>{{ project.context.period }}</span>
        </div>
        <p class="mt-4 max-w-xl leading-relaxed text-muted-foreground">
          {{ project.description }}
        </p>

        <ul class="tag-list mt-6">
          <li v-for="tag in project.tags" :key="tag">{{ tag }}</li>
        </ul>

        <div v-if="project.link?.url" class="mt-7 flex flex-wrap items-center gap-3">
          <a
            :href="project.link.url"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-primary"
          >
            {{ project.link.title }}
            <ArrowUpRight class="h-4 w-4" />
          </a>
        </div>
      </div>

      <div>
        <p class="font-mono text-sm font-semibold text-foreground">
          {{ project.contributionTitle }}
        </p>
        <ul class="mt-4 list-disc space-y-3 pl-5 marker:text-muted-foreground">
          <li
            v-for="responsibility in project.responsibilities"
            :key="responsibility"
            class="text-sm leading-relaxed text-muted-foreground"
          >
            {{ responsibility }}
          </li>
          <li
            v-if="project.openSourceContribution"
            class="text-sm leading-relaxed text-muted-foreground"
          >
            <span>{{ project.openSourceContribution.text }}</span>
            <p class="mt-1 text-xs text-muted-foreground/80">
              {{ project.openSourceContribution.context }}
            </p>
            <ul
              v-if="project.openSourceContribution.links?.length"
              class="mt-2 flex list-none flex-wrap gap-x-4 gap-y-1 pl-0"
            >
              <li v-for="link in project.openSourceContribution.links" :key="link.url">
                <a :href="link.url" target="_blank" rel="noopener noreferrer" class="link-inline">
                  {{ link.title }}
                  <ArrowUpRight class="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  </article>
</template>
