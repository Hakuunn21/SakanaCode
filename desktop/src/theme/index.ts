import { useSyncExternalStore } from "react";
import { getCurrentWindow } from "@tauri-apps/api/window";

export type ThemePreference = "system" | "light" | "dark";
export type ResolvedTheme = "light" | "dark";
export type AccentColor = "sakana" | "standard";

const STORAGE_KEY = "desktop.theme";
const ACCENT_STORAGE_KEY = "desktop.accentColor";

function isThemePreference(value: unknown): value is ThemePreference {
  return value === "system" || value === "light" || value === "dark";
}

function isAccentColor(value: unknown): value is AccentColor {
  return value === "sakana" || value === "standard";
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

function getInitialAccent(): AccentColor {
  if (typeof window !== "undefined") {
    try {
      const saved = window.localStorage.getItem(ACCENT_STORAGE_KEY);
      if (isAccentColor(saved)) {
        return saved;
      }
    } catch {
      // Ignore storage access errors.
    }
  }
  return "sakana";
}

let preference: ThemePreference = getInitialPreference();
let resolvedTheme: ResolvedTheme =
  preference === "system" ? getSystemTheme() : preference;
let accentColor: AccentColor = getInitialAccent();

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

function applyTheme(
  theme: ResolvedTheme,
  pref: ThemePreference,
  accent: AccentColor
) {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.theme = theme;
  document.documentElement.dataset.accent = accent;
  document.documentElement.style.colorScheme = theme;
  syncNativeWindowTheme(pref);
}

function notify() {
  for (const listener of listeners) {
    listener();
  }
}

applyTheme(resolvedTheme, preference, accentColor);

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
      applyTheme(resolvedTheme, preference, accentColor);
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
  applyTheme(resolvedTheme, preference, accentColor);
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

export function setAccentColor(next: AccentColor) {
  if (!isAccentColor(next) || next === accentColor) return;
  accentColor = next;
  applyTheme(resolvedTheme, preference, accentColor);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(ACCENT_STORAGE_KEY, accentColor);
    } catch {
      // Ignore storage access errors.
    }
  }
  notify();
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

function getAccentSnapshot(): AccentColor {
  return accentColor;
}

export function useTheme(): {
  theme: ThemePreference;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: ThemePreference) => void;
  accent: AccentColor;
  setAccent: (accent: AccentColor) => void;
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
  const currentAccent = useSyncExternalStore(
    subscribe,
    getAccentSnapshot,
    getAccentSnapshot
  );
  return {
    theme: currentPreference,
    resolvedTheme: currentResolved,
    setTheme: setThemePreference,
    accent: currentAccent,
    setAccent: setAccentColor,
  };
}
