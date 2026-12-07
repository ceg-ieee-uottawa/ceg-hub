import { en } from './en'
import { fr } from './fr'

export { shared } from './shared'
export type { Copy, Shared } from './types'

// Add a language: write its file, import it, add one line here. Nothing else
// in the project needs to know the list.
export const dictionaries = { en, fr }

export type Lang = keyof typeof dictionaries

export const languages = Object.keys(dictionaries) as Lang[]

export const defaultLang: Lang = 'en'

// Fills {year} and the like in a string from the content files.
export function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (whole, key) => String(values[key] ?? whole))
}
