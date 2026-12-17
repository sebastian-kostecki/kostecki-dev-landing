import { ref } from 'vue'
import type { Router } from 'vue-router'

export type Locale = 'pl' | 'en'

// Module-level singleton so every component shares the same locale state. The address is the
// only source of the language: nothing is read from localStorage or the browser language.
const locale = ref<Locale>('pl')

export function useLocale() {
  return { locale }
}

/** Sets the language of the page that is about to render, from `route.meta.locale`. */
export function setLocaleFromRoute(route: { meta: { locale?: Locale; [key: string]: unknown } }) {
  locale.value = route.meta.locale ?? 'pl'
}

/** Sets the language before each navigation resolves, so the view renders with the right dictionary. */
export function installLocaleGuard(router: Router) {
  router.beforeEach((to) => {
    setLocaleFromRoute(to)
  })
}
