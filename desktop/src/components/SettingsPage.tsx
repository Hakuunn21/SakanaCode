import { useState, type ReactNode } from "react";
import { ChevronDown, Monitor, Moon, Sun } from "lucide-react";
import type { SettingsSection } from "../data/settings";
import { useI18n, type Locale } from "../i18n";
import { useTheme } from "../theme";
import { FadeScrollArea } from "./FadeScrollArea";

export function SettingsSectionIcon({ section }: { section: SettingsSection }) {
  switch (section) {
    case "general":
      return (
        <svg
          className="sidebar-row-icon"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4.5 8h4M13.5 8h6" />
          <circle cx="11" cy="8" r="2.2" />
          <path d="M4.5 16h6M15.5 16h4" />
          <circle cx="13" cy="16" r="2.2" />
        </svg>
      );
    case "tools":
      return (
        <svg
          className="sidebar-row-icon"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="4" y="8" width="16" height="11.5" rx="2" />
          <path d="M8.5 8V6a1.5 1.5 0 0 1 1.5-1.5h4A1.5 1.5 0 0 1 15.5 6v2" />
          <path d="M4 13h16M10.5 11.5v3M13.5 11.5v3" />
        </svg>
      );
    case "packages":
      return (
        <svg
          className="sidebar-row-icon"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 4l7 4v8l-7 4-7-4V8Z" />
          <path d="M5 8l7 4 7-4M12 12v8" />
        </svg>
      );
    case "updates":
      return (
        <svg
          className="sidebar-row-icon"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 4.2a7.8 7.8 0 1 1-6.7 3.8" />
          <path d="M12 15.5V8.5M9.2 11.3L12 8.5l2.8 2.8" />
        </svg>
      );
    case "account":
      return (
        <svg
          className="sidebar-row-icon"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="8.2" r="3.4" />
          <path d="M5.2 19.5a6.8 6.8 0 0 1 13.6 0" />
        </svg>
      );
    case "oss":
      return (
        <svg
          className="sidebar-row-icon"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M8.5 8.5L4.5 12l4 3.5" />
          <path d="M15.5 8.5l4 3.5-4 3.5" />
          <path d="M13.5 6.5l-3 11" />
        </svg>
      );
    case "contact":
      return (
        <svg
          className="sidebar-row-icon"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="4" y="6" width="16" height="12" rx="2" />
          <path d="M4.6 7.4L12 13l7.4-5.6" />
        </svg>
      );
  }
}

function SettingsToggle({
  checked,
  label,
  onChange,
}: {
  checked: boolean;
  label: string;
  onChange: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={`settings-toggle ${checked ? "settings-toggle-on" : ""}`}
      onClick={() => onChange(!checked)}
    >
      <span className="settings-toggle-thumb" />
    </button>
  );
}

function SettingsSelect({
  ariaLabel,
  value,
  onChange,
  children,
}: {
  ariaLabel: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <div className="settings-select-wrap">
      <select
        className="settings-select"
        aria-label={ariaLabel}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {children}
      </select>
      <ChevronDown
        className="settings-select-chevron"
        size={14}
        strokeWidth={1.6}
        aria-hidden="true"
      />
    </div>
  );
}

export function SettingsPage({ section }: { section: SettingsSection }) {
  const { locale, setLocale, messages } = useI18n();
  const { theme, setTheme, accent, setAccent } = useTheme();
  const s = messages.settings;
  const activeSection = s.sections[section];

  // 一般
  const [defaultEngine, setDefaultEngine] = useState("sakana-std");
  const [enterBehavior, setEnterBehavior] = useState<"send" | "newline">(
    "send"
  );
  const [preventSleep, setPreventSleep] = useState(true);

  // ツール
  const [webSearchEnabled, setWebSearchEnabled] = useState(true);
  const [shellToolEnabled, setShellToolEnabled] = useState(true);
  const [fileEditEnabled, setFileEditEnabled] = useState(true);

  // パッケージ
  const [middlewareEnabled, setMiddlewareEnabled] = useState(true);
  const [uiPlugins, setUiPlugins] = useState<Record<string, boolean>>({
    session_title: true,
    skills_loader: true,
    agents_md_loader: true,
  });

  // お問い合わせ
  const [contactMessage, setContactMessage] = useState("");
  const [attachDiagnostics, setAttachDiagnostics] = useState(true);

  return (
    <FadeScrollArea
      className="settings-scroll"
      contentClassName="settings-content"
    >
      <div className="settings-container">
        <header className="settings-header">
          <h1 className="settings-heading">{activeSection.label}</h1>
        </header>

        {section === "general" && (
          <div className="settings-groups">
            <section className="settings-group">
              <h2 className="settings-group-title">
                {s.general.appearanceAndLanguage}
              </h2>
              <div className="settings-card">
                <div className="settings-card-row">
                  <div className="settings-card-row-text">
                    <span className="settings-card-row-title">
                      {s.general.themeTitle}
                    </span>
                    <span className="settings-card-row-description">
                      {s.general.themeDescription}
                    </span>
                  </div>
                  <div
                    className="settings-segmented"
                    role="radiogroup"
                    aria-label={s.general.themeTitle}
                  >
                    {(
                      [
                        {
                          value: "system",
                          label: s.general.themeSystem,
                          icon: Monitor,
                        },
                        {
                          value: "light",
                          label: s.general.themeLight,
                          icon: Sun,
                        },
                        {
                          value: "dark",
                          label: s.general.themeDark,
                          icon: Moon,
                        },
                      ] as const
                    ).map(({ value, label, icon: Icon }) => {
                      const active = theme === value;
                      return (
                        <button
                          key={value}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          aria-label={label}
                          title={label}
                          className={`settings-segmented-item ${
                            active ? "settings-segmented-item-active" : ""
                          }`}
                          onClick={() => setTheme(value)}
                        >
                          <Icon size={15} strokeWidth={1.6} aria-hidden="true" />
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="settings-card-row">
                  <div className="settings-card-row-text">
                    <span className="settings-card-row-title">
                      {s.general.accentTitle}
                    </span>
                    <span className="settings-card-row-description">
                      {s.general.accentDescription}
                    </span>
                  </div>
                  <div
                    className="settings-segmented"
                    role="radiogroup"
                    aria-label={s.general.accentTitle}
                  >
                    {(
                      [
                        {
                          value: "sakana",
                          label: s.general.accentSakana,
                          swatchClass: "settings-swatch-sakana",
                        },
                        {
                          value: "standard",
                          label: s.general.accentStandard,
                          swatchClass: "settings-swatch-standard",
                        },
                      ] as const
                    ).map(({ value, label, swatchClass }) => {
                      const active = accent === value;
                      return (
                        <button
                          key={value}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          className={`settings-segmented-item settings-segmented-label-item ${
                            active ? "settings-segmented-item-active" : ""
                          }`}
                          onClick={() => setAccent(value)}
                        >
                          <span
                            className={`settings-color-swatch ${swatchClass}`}
                            aria-hidden="true"
                          />
                          <span>{label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="settings-card-row">
                  <div className="settings-card-row-text">
                    <span className="settings-card-row-title">
                      {s.general.languageTitle}
                    </span>
                    <span className="settings-card-row-description">
                      {s.general.languageDescription}
                    </span>
                  </div>
                  <SettingsSelect
                    ariaLabel={s.general.languageTitle}
                    value={locale}
                    onChange={(value) => setLocale(value as Locale)}
                  >
                    <option value="ja">日本語</option>
                    <option value="en">English</option>
                  </SettingsSelect>
                </div>
              </div>
            </section>

            <section className="settings-group">
              <h2 className="settings-group-title">{s.general.behavior}</h2>
              <div className="settings-card">
                <div className="settings-card-row">
                  <div className="settings-card-row-text">
                    <span className="settings-card-row-title">
                      {s.general.defaultEngineTitle}
                    </span>
                    <span className="settings-card-row-description">
                      {s.general.defaultEngineDescription}
                    </span>
                  </div>
                  <SettingsSelect
                    ariaLabel={s.general.defaultEngineTitle}
                    value={defaultEngine}
                    onChange={setDefaultEngine}
                  >
                    <option value="sakana-std">
                      {s.general.engineSakanaStd}
                    </option>
                    <option value="custom-wasm">
                      {s.general.engineCustomWasm}
                    </option>
                  </SettingsSelect>
                </div>
                <div className="settings-card-row">
                  <div className="settings-card-row-text">
                    <span className="settings-card-row-title">
                      {s.general.enterBehaviorTitle}
                    </span>
                    <span className="settings-card-row-description">
                      {s.general.enterBehaviorDescription}
                    </span>
                  </div>
                  <SettingsSelect
                    ariaLabel={s.general.enterBehaviorTitle}
                    value={enterBehavior}
                    onChange={(value) =>
                      setEnterBehavior(value as "send" | "newline")
                    }
                  >
                    <option value="send">{s.general.enterSend}</option>
                    <option value="newline">{s.general.enterNewline}</option>
                  </SettingsSelect>
                </div>
                <div className="settings-card-row">
                  <div className="settings-card-row-text">
                    <span className="settings-card-row-title">
                      {s.general.preventSleepTitle}
                    </span>
                    <span className="settings-card-row-description">
                      {s.general.preventSleepDescription}
                    </span>
                  </div>
                  <SettingsToggle
                    checked={preventSleep}
                    label={s.general.preventSleepTitle}
                    onChange={setPreventSleep}
                  />
                </div>
              </div>
            </section>
          </div>
        )}

        {section === "tools" && (
          <div className="settings-groups">
            <section className="settings-group">
              <h2 className="settings-group-title">{s.tools.builtInTools}</h2>
              <div className="settings-card">
                <div className="settings-card-row">
                  <div className="settings-card-row-text">
                    <span className="settings-card-row-title">
                      {s.tools.webSearchTitle}
                    </span>
                    <span className="settings-card-row-description">
                      {s.tools.webSearchDescription}
                    </span>
                  </div>
                  <SettingsToggle
                    checked={webSearchEnabled}
                    label={s.tools.webSearchTitle}
                    onChange={setWebSearchEnabled}
                  />
                </div>
                <div className="settings-card-row">
                  <div className="settings-card-row-text">
                    <span className="settings-card-row-title">
                      {s.tools.shellToolTitle}
                    </span>
                    <span className="settings-card-row-description">
                      {s.tools.shellToolDescription}
                    </span>
                  </div>
                  <SettingsToggle
                    checked={shellToolEnabled}
                    label={s.tools.shellToolTitle}
                    onChange={setShellToolEnabled}
                  />
                </div>
                <div className="settings-card-row">
                  <div className="settings-card-row-text">
                    <span className="settings-card-row-title">
                      {s.tools.fileEditTitle}
                    </span>
                    <span className="settings-card-row-description">
                      {s.tools.fileEditDescription}
                    </span>
                  </div>
                  <SettingsToggle
                    checked={fileEditEnabled}
                    label={s.tools.fileEditTitle}
                    onChange={setFileEditEnabled}
                  />
                </div>
              </div>
            </section>

            <section className="settings-group">
              <h2 className="settings-group-title">
                {s.tools.externalIntegrations}
              </h2>
              <div className="settings-card">
                <div className="settings-card-row">
                  <div className="settings-card-row-text">
                    <span className="settings-card-row-title">
                      {s.tools.wasmToolsTitle}
                    </span>
                    <span className="settings-card-row-description">
                      {s.tools.wasmToolsDescription}
                    </span>
                  </div>
                  <button type="button" className="settings-action-button">
                    {s.tools.openConfigFile}
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {section === "packages" && (
          <div className="settings-groups">
            <section className="settings-group">
              <h2 className="settings-group-title">
                {s.packages.wasmMiddleware}
              </h2>
              <div className="settings-card">
                <div className="settings-card-row">
                  <div className="settings-card-row-text">
                    <span className="settings-card-row-title">
                      {s.packages.enableMiddlewareTitle}
                    </span>
                    <span className="settings-card-row-description">
                      {s.packages.enableMiddlewareDescription}
                    </span>
                  </div>
                  <SettingsToggle
                    checked={middlewareEnabled}
                    label={s.packages.enableMiddlewareTitle}
                    onChange={setMiddlewareEnabled}
                  />
                </div>
                <div className="settings-card-row">
                  <div className="settings-card-row-text">
                    <span className="settings-card-row-title">
                      read_before_write / output_limit
                    </span>
                    <span className="settings-card-row-description">
                      {s.packages.builtInMiddlewareDescription}
                    </span>
                  </div>
                  <span className="settings-license-badge">
                    {s.packages.builtInBadge}
                  </span>
                </div>
              </div>
            </section>

            <section className="settings-group">
              <h2 className="settings-group-title">{s.packages.uiPlugins}</h2>
              <div className="settings-card">
                {[
                  {
                    id: "session_title",
                    name: "session_title",
                    description: s.packages.pluginSessionTitleDescription,
                  },
                  {
                    id: "skills_loader",
                    name: "skills_loader",
                    description: s.packages.pluginSkillsLoaderDescription,
                  },
                  {
                    id: "agents_md_loader",
                    name: "agents_md_loader",
                    description: s.packages.pluginAgentsMdLoaderDescription,
                  },
                ].map((plugin) => (
                  <div key={plugin.id} className="settings-card-row">
                    <div className="settings-card-row-text">
                      <span className="settings-card-row-title">
                        {plugin.name}
                      </span>
                      <span className="settings-card-row-description">
                        {plugin.description}
                      </span>
                    </div>
                    <SettingsToggle
                      checked={Boolean(uiPlugins[plugin.id])}
                      label={plugin.name}
                      onChange={(next) =>
                        setUiPlugins((prev) => ({ ...prev, [plugin.id]: next }))
                      }
                    />
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {section === "updates" && (
          <div className="settings-groups">
            <section className="settings-group">
              <h2 className="settings-group-title">{s.updates.versionInfo}</h2>
              <div className="settings-card">
                <div className="settings-card-row">
                  <div className="settings-card-row-text">
                    <span className="settings-card-row-title">
                      {s.updates.currentVersionTitle}
                    </span>
                    <span className="settings-card-row-description">
                      {s.updates.currentVersionDescription}
                    </span>
                  </div>
                  <span className="settings-license-badge">v0.1.0</span>
                </div>
                <div className="settings-card-row">
                  <div className="settings-card-row-text">
                    <span className="settings-card-row-title">
                      {s.updates.checkUpdatesTitle}
                    </span>
                    <span className="settings-card-row-description">
                      {s.updates.checkUpdatesDescription}
                    </span>
                  </div>
                  <button type="button" className="settings-action-button">
                    {s.updates.checkNow}
                  </button>
                </div>
                <div className="settings-card-row">
                  <div className="settings-card-row-text">
                    <span className="settings-card-row-title">
                      {s.updates.releaseNotesTitle}
                    </span>
                    <span className="settings-card-row-description">
                      {s.updates.releaseNotesDescription}
                    </span>
                  </div>
                  <button type="button" className="settings-action-button">
                    {s.updates.viewReleaseNotes}
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {section === "account" && (
          <div className="settings-groups">
            <section className="settings-group">
              <h2 className="settings-group-title">
                {s.account.authentication}
              </h2>
              <div className="settings-card">
                <div className="settings-card-row">
                  <div className="settings-card-row-text">
                    <span className="settings-card-row-title">
                      {s.account.signInTitle}
                    </span>
                    <span className="settings-card-row-description">
                      {s.account.signInDescription}
                    </span>
                  </div>
                  <button type="button" className="settings-action-button">
                    {s.account.signInButton}
                  </button>
                </div>
                <div className="settings-card-row">
                  <div className="settings-card-row-text">
                    <span className="settings-card-row-title">
                      {s.account.apiKeyTitle}
                    </span>
                    <span className="settings-card-row-description">
                      {s.account.apiKeyDescription}
                    </span>
                  </div>
                  <input
                    type="password"
                    className="settings-input"
                    placeholder="sk-..."
                    aria-label={s.account.apiKeyTitle}
                    disabled
                  />
                </div>
              </div>
            </section>

            <section className="settings-group">
              <h2 className="settings-group-title">{s.account.planUsage}</h2>
              <div className="settings-card">
                <div className="settings-card-row settings-card-row-column">
                  <div className="settings-quota-header">
                    <span className="settings-card-row-title">
                      {s.account.quotaUsageTitle}
                    </span>
                    <span className="settings-license-badge">24%</span>
                  </div>
                  <div className="settings-quota-track" aria-hidden="true">
                    <div
                      className="settings-quota-fill"
                      style={{ width: "24%" }}
                    />
                  </div>
                  <span className="settings-card-row-description">
                    {s.account.quotaResetDemo}
                  </span>
                </div>
              </div>
            </section>
          </div>
        )}

        {section === "oss" && (
          <div className="settings-groups">
            {s.oss.groups.map((group) => (
              <section key={group.id} className="settings-group">
                <h2 className="settings-group-title">{group.title}</h2>
                <div className="settings-card">
                  {group.items.map((item) => (
                    <div key={item.name} className="settings-card-row">
                      <div className="settings-card-row-text">
                        <span className="settings-card-row-title">
                          {item.name}
                        </span>
                        <span className="settings-card-row-description">
                          {item.description}
                        </span>
                      </div>
                      <span className="settings-license-badge">
                        {item.license}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        {section === "contact" && (
          <div className="settings-groups">
            <section className="settings-group">
              <h2 className="settings-group-title">
                {s.contact.sendFeedback}
              </h2>
              <div className="settings-card">
                <div className="settings-card-row settings-card-row-column">
                  <span className="settings-card-row-title">
                    {s.contact.messageTitle}
                  </span>
                  <textarea
                    className="settings-textarea"
                    rows={4}
                    placeholder={s.contact.messagePlaceholder}
                    value={contactMessage}
                    onChange={(event) => setContactMessage(event.target.value)}
                  />
                </div>
                <div className="settings-card-row">
                  <div className="settings-card-row-text">
                    <span className="settings-card-row-title">
                      {s.contact.attachDiagnosticsTitle}
                    </span>
                    <span className="settings-card-row-description">
                      {s.contact.attachDiagnosticsDescription}
                    </span>
                  </div>
                  <SettingsToggle
                    checked={attachDiagnostics}
                    label={s.contact.attachDiagnosticsTitle}
                    onChange={setAttachDiagnostics}
                  />
                </div>
                <div className="settings-card-row settings-card-row-end">
                  <button
                    type="button"
                    className="settings-action-button"
                    disabled={!contactMessage.trim()}
                  >
                    {s.contact.sendButton}
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </FadeScrollArea>
  );
}
