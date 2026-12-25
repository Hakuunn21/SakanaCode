import {
  OSS_GROUPS,
  SETTINGS_SECTIONS,
  type SettingsSection,
} from "../data/settings";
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

export function SettingsPage({ section }: { section: SettingsSection }) {
  const activeSection = SETTINGS_SECTIONS.find((item) => item.id === section);

  return (
    <FadeScrollArea
      className="settings-scroll"
      contentClassName="settings-content"
    >
      <div className="settings-container">
        <header className="settings-header">
          <h1 className="settings-heading">{activeSection?.label}</h1>
          <p className="settings-description">{activeSection?.description}</p>
        </header>
        {section === "oss" && (
          <div className="settings-groups">
            {OSS_GROUPS.map((group) => (
              <section key={group.title} className="settings-group">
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
      </div>
    </FadeScrollArea>
  );
}
