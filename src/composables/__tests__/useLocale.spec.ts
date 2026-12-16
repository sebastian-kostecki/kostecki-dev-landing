import { afterEach, describe, expect, it, vi } from 'vitest'

// The address is the only source of the language: a stored choice or the browser language
// (the old behaviour) must not change what `/` renders.
describe('useLocale', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.resetModules()
  })

  it('ignores a stored "kostecki-locale" and the browser language', async () => {
    const getItem = vi.fn(() => 'en')
    vi.stubGlobal('window', {
      localStorage: { getItem, setItem: vi.fn() },
      navigator: { language: 'en-US' },
    })
    const { useLocale } = await import('@/composables/useLocale')
    expect(useLocale().locale.value).toBe('pl')
    expect(getItem).not.toHaveBeenCalled()
  })

  it('takes the language from route.meta.locale', async () => {
    const { useLocale, setLocaleFromRoute } = await import('@/composables/useLocale')
    setLocaleFromRoute({ meta: { locale: 'en', page: 'home' } })
    expect(useLocale().locale.value).toBe('en')
    setLocaleFromRoute({ meta: { locale: 'pl', page: 'home' } })
    expect(useLocale().locale.value).toBe('pl')
  })

  it('does not write to localStorage when the language changes', async () => {
    const setItem = vi.fn()
    vi.stubGlobal('window', { localStorage: { getItem: vi.fn(), setItem } })
    const { setLocaleFromRoute } = await import('@/composables/useLocale')
    setLocaleFromRoute({ meta: { locale: 'en', page: 'home' } })
    expect(setItem).not.toHaveBeenCalled()
  })
})
