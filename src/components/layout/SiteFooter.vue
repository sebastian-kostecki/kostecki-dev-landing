<script setup lang="ts">
import { Icon } from '@iconify/vue'
import BrandMark from '@/components/ui/BrandMark.vue'
import { useContent } from '@/composables/useContent'
import { useLocalePaths } from '@/router/localized'
import { SITE_REPO_URL } from '@/seo/page-meta'

const content = useContent()
const { href } = useLocalePaths()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="w-full bg-background print:hidden">
    <div class="site-container py-12">
      <div class="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p class="flex items-center gap-3 font-mono text-sm font-semibold text-foreground">
            <BrandMark />
            {{ content.ui.brandName }}
          </p>
          <p class="mt-2 max-w-xs text-sm text-muted-foreground">{{ content.ui.footerTagline }}</p>
        </div>

        <nav class="flex flex-col gap-2" :aria-label="content.ui.navLabel">
          <RouterLink
            v-for="link in content.nav"
            :key="link.to"
            :to="href(link.to)"
            class="inline-flex min-h-6 items-center font-mono text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            {{ link.label }}
          </RouterLink>
        </nav>

        <div class="flex items-center gap-2">
          <a
            v-for="social in content.footer.social"
            :key="social.name"
            :href="social.url"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="social.name"
            class="flex h-9 w-9 items-center justify-center rounded-sm border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
          >
            <Icon :icon="social.icon" class="h-4 w-4" />
          </a>
        </div>
      </div>

      <div class="mt-10 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p class="font-mono text-xs text-muted-foreground">
          © {{ year }} — {{ content.footer.copyright }}
        </p>
        <p class="font-mono text-xs text-muted-foreground">
          {{ content.ui.footerStack }}
          <span aria-hidden="true" class="mx-2">/</span>
          <a
            :href="SITE_REPO_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-6 items-center transition-colors hover:text-primary"
          >
            {{ content.ui.siteSource }}
          </a>
        </p>
      </div>
    </div>
  </footer>
</template>
