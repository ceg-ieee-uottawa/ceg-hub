import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { defaultLang, dictionaries, languages } from '../content'
import type { Lang } from '../content'
import type { Copy } from '../content/types'

const KEY = 'cegsc-lang'

type LangValue = {
  lang: Lang
  copy: Copy
  setLang: (next: Lang) => void
  toggle: () => void
}

const LangContext = createContext<LangValue | null>(null)

// What the visitor gets on their first look: the choice they made last time,
// then their browser's language, then English.
function firstGuess(): Lang {
  const saved = localStorage.getItem(KEY)
  if (saved && saved in dictionaries) return saved as Lang
  const browser = navigator.language.slice(0, 2)
  return (languages as string[]).includes(browser) ? (browser as Lang) : defaultLang
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(defaultLang)

  // localStorage and navigator are not there while the page is being built,
  // so the real choice is made once the page is in a browser.
  useEffect(() => setLangState(firstGuess()), [])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    localStorage.setItem(KEY, next)
  }, [])

  const copy = dictionaries[lang]

  // keep the document in step, for search engines and screen readers
  useEffect(() => {
    document.documentElement.lang = copy.htmlLang
    document.title = copy.documentTitle
  }, [copy])

  const value = useMemo<LangValue>(
    () => ({
      lang,
      copy,
      setLang,
      toggle: () => setLang(lang === 'en' ? 'fr' : 'en'),
    }),
    [lang, copy, setLang],
  )

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

// The hook every component uses. `copy` is the words in the chosen language.
export function useLang() {
  const value = useContext(LangContext)
  if (!value) throw new Error('useLang needs a <LangProvider> above it')
  return value
}
