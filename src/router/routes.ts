import type { Component } from 'vue'
import type { RouteRecordRaw } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import ProjectsView from '@/views/ProjectsView.vue'
import SkillsView from '@/views/SkillsView.vue'
import WorkflowView from '@/views/WorkflowView.vue'
import ContactView from '@/views/ContactView.vue'
import CvView from '@/views/CvView.vue'
import NotFoundView from '@/views/NotFoundView.vue'
import type { Locale } from '@/composables/useLocale'
import { locales, localizedPath, pages, type PageName, type RouteName } from '@/router/localized'

export type { RouteName } from '@/router/localized'

declare module 'vue-router' {
  interface RouteMeta {
    locale?: Locale
    page?: RouteName
  }
}

const views: Record<PageName, Component> = {
  home: HomeView,
  projects: ProjectsView,
  skills: SkillsView,
  workflow: WorkflowView,
  contact: ContactView,
  cv: CvView,
}

// Route names must be unique in vue-router, so the English variant of a page is named
// `<page>.en`; `meta.page` carries the page name (`RouteName`) for both.
const pageRoutes: RouteRecordRaw[] = pages.flatMap(({ name }) =>
  locales.map(
    (locale): RouteRecordRaw => ({
      path: localizedPath(name, locale),
      name: locale === 'pl' ? name : `${name}.en`,
      component: views[name],
      meta: { locale, page: name },
    }),
  ),
)

// One Polish catch-all: an unknown address under /en/ gets the Polish 404 too, like nginx's
// single `error_page`.
const notFoundRoute: RouteRecordRaw = {
  path: '/:pathMatch(.*)*',
  name: 'not-found',
  component: NotFoundView,
  meta: { locale: 'pl', page: 'not-found' },
}

export const routes: RouteRecordRaw[] = [...pageRoutes, notFoundRoute]

export interface StaticRoute {
  path: string
  name: RouteName
  locale: Locale
}

// Routes without params: the ones that get prerendered, listed in sitemap and llms.txt.
export const staticRoutes: StaticRoute[] = locales.flatMap((locale) =>
  pages.map(({ name }) => ({ path: localizedPath(name, locale), name, locale })),
)

export const staticPaths: string[] = staticRoutes.map((route) => route.path)
