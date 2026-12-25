import { useSyncExternalStore } from "react";
import { getCurrentWindow } from "@tauri-apps/api/window";

export type ThemePreference = "system" | "light" | "dark";
export type ResolvedTheme = "light" | "dark";

const STORAGE_KEY = "desktop.theme";

function isThemePreference(value: unknown): value is ThemePreference {
  return value === "system" || value === "light" || value === "dark";
}

function getSystemTheme(): ResolvedTheme {
  if (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function"
  ) {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  return "light";
}

function getInitialPreference(): ThemePreference {
  if (typeof window !== "undefined") {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isThemePreference(saved)) {
        return saved;
      }
    } catch {
      // Ignore storage access errors.
    }
  }
  return "system";
}

let preference: ThemePreference = getInitialPreference();
let resolvedTheme: ResolvedTheme =
  preference === "system" ? getSystemTheme() : preference;

const listeners = new Set<() => void>();

function syncNativeWindowTheme(pref: ThemePreference) {
  if (typeof window === "undefined" || !("__TAURI_INTERNALS__" in window)) {
    return;
  }
  const nativeTheme = pref === "system" ? null : pref;
  void getCurrentWindow()
    .setTheme(nativeTheme)
    .catch(() => {
      // Ignore if window theme API is unavailable.
    });
}

function applyTheme(theme: ResolvedTheme, pref: ThemePreference) {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  syncNativeWindowTheme(pref);
}

function notify() {
  for (const listener of listeners) {
    listener();
  }
}

applyTheme(resolvedTheme, preference);

if (
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function"
) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const handleMediaChange = () => {
    if (preference !== "system") return;
    const next = media.matches ? "dark" : "light";
    if (next !== resolvedTheme) {
      resolvedTheme = next;
      applyTheme(resolvedTheme, preference);
      notify();
    }
  };
  media.addEventListener("change", handleMediaChange);
}

export function setThemePreference(next: ThemePreference) {
  if (!isThemePreference(next)) return;
  const nextResolved: ResolvedTheme =
    next === "system" ? getSystemTheme() : next;
  const changed = next !== preference || nextResolved !== resolvedTheme;
  preference = next;
  resolvedTheme = nextResolved;
  applyTheme(resolvedTheme, preference);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, preference);
    } catch {
      // Ignore storage access errors.
    }
  }
  if (changed) {
    notify();
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getPreferenceSnapshot(): ThemePreference {
  return preference;
}

function getResolvedSnapshot(): ResolvedTheme {
  return resolvedTheme;
}

export function useTheme(): {
  theme: ThemePreference;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: ThemePreference) => void;
} {
  const currentPreference = useSyncExternalStore(
    subscribe,
    getPreferenceSnapshot,
    getPreferenceSnapshot
  );
  const currentResolved = useSyncExternalStore(
    subscribe,
    getResolvedSnapshot,
    getResolvedSnapshot
  );
  return {
    theme: currentPreference,
    resolvedTheme: currentResolved,
    setTheme: setThemePreference,
  };
}
