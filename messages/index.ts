// Messages
import { en, TMessages } from './en'

export type TLocale = 'en'

const dictionaries: Record<TLocale, TMessages> = {
    en,
}

const DEFAULT_LOCALE: TLocale = 'en'

// Storage key reserved for a future UI language switcher (cookie / localStorage)
export const LOCALE_STORAGE_KEY = 'remapperai.locale'

export function getMessages(locale: TLocale = DEFAULT_LOCALE): TMessages {
    return dictionaries[locale] ?? dictionaries[DEFAULT_LOCALE]
}

export function getDefaultLocale(): TLocale {
    return DEFAULT_LOCALE
}

export { en }
