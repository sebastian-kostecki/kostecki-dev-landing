<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useLocale } from '@/composables/useLocale'
import { useContent } from '@/composables/useContent'
import { locales, localizedPath } from '@/router/localized'

const { locale } = useLocale()
const content = useContent()
const route = useRoute()

// Each button leads to the same page in the other language; the address is the language.
const targets = computed(() =>
  locales.map((code) => ({
    code,
    to: localizedPath(route.meta.page ?? 'home', code),
  })),
)
</script>

<template>
  <div
    class="inline-flex items-center gap-1 rounded-sm border border-border bg-secondary/40 p-0.5 font-mono text-xs"
    role="group"
    :aria-label="content.ui.languageLabel"
  >
    <RouterLink
      v-for="{ code, to } in targets"
      :key="code"
      :to="to"
      :lang="code"
      :hreflang="code"
      class="inline-flex min-h-6 items-center rounded-sm px-2 py-1 font-semibold uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      :class="
        locale === code
          ? 'bg-primary-strong text-primary-foreground'
          : 'text-muted-foreground hover:text-foreground'
      "
      :aria-current="locale === code ? 'true' : undefined"
    >
      {{ code }}
    </RouterLink>
  </div>
</template>
