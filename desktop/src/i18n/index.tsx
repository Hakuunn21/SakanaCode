import { useSyncExternalStore } from "react";
import { MESSAGES, type Locale, type Messages } from "./messages";

const STORAGE_KEY = "desktop.uiLanguage";

function isLocale(value: unknown): value is Locale {
  return value === "ja" || value === "en";
}

function getInitialLocale(): Locale {
  if (typeof window !== "undefined") {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isLocale(saved)) {
        return saved;
      }
    } catch {
      // Ignore storage access errors (e.g. restricted webview contexts).
    }
    const browserLang = window.navigator.language?.toLowerCase() ?? "";
    if (browserLang.startsWith("en")) {
      return "en";
    }
    if (browserLang.startsWith("ja")) {
      return "ja";
    }
  }
  return "ja";
}

let currentLocale: Locale = getInitialLocale();
const listeners = new Set<() => void>();

function syncDocumentLocale(locale: Locale) {
  if (typeof document !== "undefined") {
    document.documentElement.lang = locale;
  }
}

syncDocumentLocale(currentLocale);

export function setLocale(next: Locale) {
  if (!isLocale(next) || next === currentLocale) return;
  currentLocale = next;
  syncDocumentLocale(currentLocale);
  try {
    window.localStorage.setItem(STORAGE_KEY, currentLocale);
  } catch {
    // Ignore storage access errors.
  }
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): Locale {
  return currentLocale;
}

export function useI18n(): {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  messages: Messages;
} {
  const locale = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  return {
    locale,
    setLocale,
    messages: MESSAGES[locale],
  };
}

export type { Locale, Messages } from "./messages";
