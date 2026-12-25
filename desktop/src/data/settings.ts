export type SettingsSection =
  | "general"
  | "tools"
  | "packages"
  | "updates"
  | "account"
  | "oss"
  | "contact";

export const SETTINGS_SECTION_IDS: readonly SettingsSection[] = [
  "general",
  "tools",
  "packages",
  "updates",
  "account",
  "oss",
  "contact",
];
