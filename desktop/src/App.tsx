import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, KeyboardEvent } from "react";
import {
  ArrowLeft,
  ChevronRight,
  PanelLeft,
  PanelRight,
  Search,
} from "lucide-react";
import logo from "./assets/logo.png";
import { ChatThread } from "./components/ChatThread";
import {
  RightSidebar,
  type RightSidebarTab,
} from "./components/RightSidebar";
import {
  SettingsPage,
  SettingsSectionIcon,
} from "./components/SettingsPage";
import {
  createDemoReply,
  createInitialDemoChats,
  type ChatMessage,
  type ChatThreadData,
} from "./data/demoChat";
import {
  SETTINGS_SECTION_IDS,
  type SettingsSection,
} from "./data/settings";
import { useHorizontalResize } from "./hooks/useHorizontalResize";
import { useI18n } from "./i18n";

type View = "login" | "workspace";
type WorkspacePage = "home" | "settings";

const MIN_SIDEBAR_WIDTH = 180;
const MAX_SIDEBAR_WIDTH = 480;
const DEFAULT_RIGHT_SIDEBAR_WIDTH = 580;

function createTabId() {
  return `tab-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function App() {
  const { locale, messages } = useI18n();
  const [view, setView] = useState<View>("login");
  const [workspacePage, setWorkspacePage] = useState<WorkspacePage>("home");
  const [settingsSection, setSettingsSection] =
    useState<SettingsSection>("general");
  const [settingsQuery, setSettingsQuery] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [sidebarWidth, setSidebarWidth] = useState(240);
  const [isRightSidebarOpen, setIsRightSidebarOpen] = useState(false);
  const [rightSidebarWidth, setRightSidebarWidth] = useState(
    DEFAULT_RIGHT_SIDEBAR_WIDTH
  );
  const [rightTabs, setRightTabs] = useState<RightSidebarTab[]>([]);
  const [activeRightTabId, setActiveRightTabId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [tasks, setTasks] = useState<ChatThreadData[]>(() =>
    createInitialDemoChats(locale)
  );
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null);
  // One entry per pending reply, so a chat can appear more than once.
  const [generatingTaskIds, setGeneratingTaskIds] = useState<string[]>([]);
  const [isProjectsExpanded, setIsProjectsExpanded] = useState(false);
  const [isTasksExpanded, setIsTasksExpanded] = useState(true);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const replyTimersRef = useRef(new Set<number>());

  useEffect(() => {
    const timers = replyTimersRef.current;
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.clear();
    };
  }, []);

  const leftResizeHandleProps = useHorizontalResize({
    side: "left",
    width: sidebarWidth,
    minWidth: MIN_SIDEBAR_WIDTH,
    maxWidth: MAX_SIDEBAR_WIDTH,
    ariaLabel: messages.sidebar.resizeLabel,
    ariaControls: "sidebar",
    onResize: setSidebarWidth,
    onClose: () => setIsSidebarOpen(false),
  });

  const activeRightTab =
    rightTabs.find((tab) => tab.id === activeRightTabId) ?? null;

  const addNewTab = () => {
    const id = createTabId();
    setRightTabs((prev) => [...prev, { id, filePath: null }]);
    setActiveRightTabId(id);
  };

  const openFile = (path: string) => {
    setIsRightSidebarOpen(true);
    if (activeRightTab) {
      setRightTabs((prev) =>
        prev.map((tab) =>
          tab.id === activeRightTab.id ? { ...tab, filePath: path } : tab
        )
      );
      return;
    }
    const id = createTabId();
    setRightTabs((prev) => [...prev, { id, filePath: path }]);
    setActiveRightTabId(id);
  };

  const toggleRightSidebar = () => {
    if (isRightSidebarOpen) {
      setIsRightSidebarOpen(false);
      return;
    }
    if (rightTabs.length === 0) {
      const id = createTabId();
      setRightTabs([{ id, filePath: null }]);
      setActiveRightTabId(id);
    }
    setIsRightSidebarOpen(true);
  };

  const closeTab = (tabId: string) => {
    setRightTabs((prev) => {
      const index = prev.findIndex((tab) => tab.id === tabId);
      if (index === -1) return prev;
      const next = prev.filter((tab) => tab.id !== tabId);
      if (next.length === 0) {
        setActiveRightTabId(null);
        setIsRightSidebarOpen(false);
        return [];
      }
      if (activeRightTabId === tabId) {
        const nextActive = next[index] ?? next[index - 1] ?? next[0];
        setActiveRightTabId(nextActive.id);
      }
      return next;
    });
  };

  const handleDraftChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setDraft(event.target.value);
    const el = event.currentTarget;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
  };

  const handleSend = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    const normalized = trimmed.replace(/\s+/g, " ");
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      role: "user",
      content: trimmed,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    let targetTaskId: string;
    if (activeTaskId) {
      targetTaskId = activeTaskId;
      setTasks((prev) =>
        prev.map((task) =>
          task.id === activeTaskId
            ? {
                ...task,
                lastMessage: normalized,
                messages: [...task.messages, userMsg],
              }
            : task
        )
      );
    } else {
      const title =
        normalized.length > 26 ? `${normalized.slice(0, 26)}…` : normalized;
      const nextTask: ChatThreadData = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        title,
        lastMessage: normalized,
        messages: [userMsg],
      };
      targetTaskId = nextTask.id;
      setTasks((prev) => [nextTask, ...prev]);
      setActiveTaskId(nextTask.id);
    }

    setIsTasksExpanded(true);
    setDraft("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }

    setGeneratingTaskIds((prev) => [...prev, targetTaskId]);
    const currentLocale = locale;
    const timer = window.setTimeout(() => {
      const reply = createDemoReply(trimmed, currentLocale);
      setTasks((prev) =>
        prev.map((task) =>
          task.id === targetTaskId
            ? {
                ...task,
                lastMessage: reply.content,
                messages: [...task.messages, reply],
              }
            : task
        )
      );
      setGeneratingTaskIds((prev) => {
        const index = prev.indexOf(targetTaskId);
        return prev.filter((_, i) => i !== index);
      });
      replyTimersRef.current.delete(timer);
    }, 650);
    replyTimersRef.current.add(timer);
  };

  const handleNewTask = () => {
    setWorkspacePage("home");
    setActiveTaskId(null);
    textareaRef.current?.focus();
  };

  const handleComposerKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      handleSend();
    }
  };

  if (view === "workspace") {
    return (
      <div className="canvas workspace-screen">
        <div className="window-drag-region" data-tauri-drag-region />
        <div
          className={`window-titlebar-controls ${
            isSidebarOpen
              ? "window-titlebar-controls-open"
              : "window-titlebar-controls-closed"
          }`}
          style={{ width: isSidebarOpen ? sidebarWidth : undefined }}
        >
          <button
            type="button"
            className="titlebar-icon-button"
            aria-label={messages.titlebar.search}
          >
            <Search size={16} strokeWidth={1.75} />
          </button>
          <button
            type="button"
            className="titlebar-icon-button"
            aria-label={
              isSidebarOpen
                ? messages.titlebar.closeSidebar
                : messages.titlebar.openSidebar
            }
            onClick={() => setIsSidebarOpen((open) => !open)}
          >
            <PanelLeft size={16} strokeWidth={1.75} />
          </button>
        </div>
        {isSidebarOpen && (
          <aside
            id="sidebar"
            className="sidebar"
            style={{ width: sidebarWidth }}
          >
            {workspacePage === "settings" ? (
              <nav
                className="sidebar-nav"
                aria-label={messages.sidebar.settingsMenuLabel}
              >
                <button
                  type="button"
                  className="sidebar-row"
                  onClick={() => setWorkspacePage("home")}
                >
                  <ArrowLeft
                    className="sidebar-row-icon"
                    size={18}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <span>{messages.sidebar.back}</span>
                </button>
                <div className="sidebar-search">
                  <Search
                    className="sidebar-search-icon"
                    size={14}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    className="sidebar-search-input"
                    placeholder={messages.sidebar.searchPlaceholder}
                    aria-label={messages.sidebar.searchSettingsLabel}
                    value={settingsQuery}
                    onChange={(event) => setSettingsQuery(event.target.value)}
                  />
                </div>
                {SETTINGS_SECTION_IDS.filter((sectionId) => {
                  const q = settingsQuery.trim().toLowerCase();
                  return (
                    !q ||
                    messages.settings.sections[sectionId].label
                      .toLowerCase()
                      .includes(q)
                  );
                }).map((sectionId) => (
                  <button
                    key={sectionId}
                    type="button"
                    className={`sidebar-row ${
                      settingsSection === sectionId ? "sidebar-row-active" : ""
                    }`}
                    onClick={() => setSettingsSection(sectionId)}
                  >
                    <SettingsSectionIcon section={sectionId} />
                    <span>{messages.settings.sections[sectionId].label}</span>
                  </button>
                ))}
              </nav>
            ) : (
              <nav
                className="sidebar-nav"
                aria-label={messages.sidebar.navLabel}
              >
                <button
                  type="button"
                  className="sidebar-row"
                  onClick={handleNewTask}
                >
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
                    <path d="M4 6.2A2.2 2.2 0 0 1 6.2 4h11.6A2.2 2.2 0 0 1 20 6.2v9.6a2.2 2.2 0 0 1-2.2 2.2H8.5L4 20Z" />
                    <path d="M12 8v6M9 11h6" />
                  </svg>
                  <span>{messages.sidebar.newTask}</span>
                </button>
                <button
                  type="button"
                  className="sidebar-row"
                  onClick={() => setWorkspacePage("settings")}
                >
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
                    <path d="M12 4l6.93 4v8L12 20l-6.93-4V8Z" />
                    <circle cx="12" cy="12" r="2.6" />
                  </svg>
                  <span>{messages.sidebar.settings}</span>
                </button>
                <button
                  type="button"
                  className="sidebar-row sidebar-row-static"
                  aria-expanded={isProjectsExpanded}
                  onClick={() => setIsProjectsExpanded((expanded) => !expanded)}
                >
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
                    <path d="M4 6.5a2 2 0 0 1 2-2h3.5l1.7 2.25H18a2 2 0 0 1 2 2v8.75a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" />
                  </svg>
                  <span>{messages.sidebar.projects}</span>
                  <ChevronRight
                    className={`sidebar-row-chevron ${
                      isProjectsExpanded ? "sidebar-row-chevron-open" : ""
                    }`}
                    size={14}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  className="sidebar-row sidebar-row-static"
                  aria-expanded={isTasksExpanded}
                  onClick={() => setIsTasksExpanded((expanded) => !expanded)}
                >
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
                    <path d="M4.5 6.8l1.6 1.6 3-3.2M12 6.8h7.5" />
                    <path d="M4.5 12.3l1.6 1.6 3-3.2M12 12.3h7.5" />
                    <rect x="5" y="16.4" width="3.2" height="3.2" rx="0.8" />
                    <path d="M12 18h7.5" />
                  </svg>
                  <span>{messages.sidebar.tasks}</span>
                  <ChevronRight
                    className={`sidebar-row-chevron ${
                      isTasksExpanded ? "sidebar-row-chevron-open" : ""
                    }`}
                    size={14}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </button>
                {tasks.length > 0 && (
                  <div
                    className={`sidebar-collapsible ${
                      isTasksExpanded ? "sidebar-collapsible-open" : ""
                    }`}
                  >
                    <ul
                      className="sidebar-task-list"
                      aria-label={messages.sidebar.taskListLabel}
                    >
                      {tasks.map((task) => (
                        <li key={task.id}>
                          <button
                            type="button"
                            className={`sidebar-task-item ${
                              activeTaskId === task.id
                                ? "sidebar-task-item-active"
                                : ""
                            }`}
                            title={task.lastMessage || task.title || "Demo"}
                            onClick={() => setActiveTaskId(task.id)}
                          >
                            <span
                              className="sidebar-task-chip"
                              aria-hidden="true"
                            >
                              {(task.title || "Demo")
                                .trim()
                                .charAt(0)
                                .toUpperCase() || "P"}
                            </span>
                            <span className="sidebar-task-title">
                              {task.title || "Demo"}
                            </span>
                            <span className="sidebar-task-preview">
                              {task.lastMessage}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </nav>
            )}
            <div
              className="resize-handle sidebar-resize-handle"
              {...leftResizeHandleProps}
            />
          </aside>
        )}
        {workspacePage !== "settings" && (
          <div className="window-right-controls">
            <button
              type="button"
              className="titlebar-icon-button"
              aria-label={
                isRightSidebarOpen
                  ? messages.titlebar.closeRightSidebar
                  : messages.titlebar.openRightSidebar
              }
              onClick={toggleRightSidebar}
            >
              <PanelRight size={16} strokeWidth={1.75} />
            </button>
          </div>
        )}
        <main className="workspace-main">
          {workspacePage === "settings" ? (
            <SettingsPage section={settingsSection} />
          ) : (
            <>
              <div className="workspace-content">
                {(() => {
                  const activeTask = activeTaskId
                    ? tasks.find((task) => task.id === activeTaskId) ?? null
                    : null;
                  if (!activeTask) {
                    return (
                      <div className="workspace-empty-state">
                        <img
                          className="workspace-greeting-logo"
                          src={logo}
                          alt=""
                        />
                        <h1 className="workspace-greeting">
                          {messages.workspace.greeting}
                        </h1>
                      </div>
                    );
                  }
                  return (
                    <ChatThread
                      messages={activeTask.messages}
                      isGenerating={generatingTaskIds.includes(activeTask.id)}
                    />
                  );
                })()}
              </div>
              <div className="composer-region">
                <div className="composer-box">
                  <textarea
                    ref={textareaRef}
                    className="composer-input"
                    rows={1}
                    placeholder={messages.workspace.composerPlaceholder}
                    value={draft}
                    onChange={handleDraftChange}
                    onKeyDown={handleComposerKeyDown}
                  />
                  <div className="composer-toolbar">
                    <button
                      type="button"
                      className="composer-plus-button"
                      aria-label={messages.workspace.composerAdd}
                    >
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      className={`composer-send-button ${
                        draft.trim() ? "composer-send-button-active" : ""
                      }`}
                      aria-label={messages.workspace.composerSend}
                      disabled={!draft.trim()}
                      onClick={handleSend}
                    >
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M12 19V5" />
                        <path d="M6 11l6-6 6 6" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </main>
        {workspacePage !== "settings" && isRightSidebarOpen && (
          <RightSidebar
            width={rightSidebarWidth}
            tabs={rightTabs}
            activeTabId={activeRightTabId}
            onWidthChange={setRightSidebarWidth}
            onCloseSidebar={() => setIsRightSidebarOpen(false)}
            onSelectTab={setActiveRightTabId}
            onAddTab={addNewTab}
            onCloseTab={closeTab}
            onOpenFile={openFile}
          />
        )}
      </div>
    );
  }

  return (
    <main className="canvas login-screen">
      <div className="window-drag-region" data-tauri-drag-region />
      <div className="login-content">
        <img className="login-icon" src={logo} alt="xxxxx" />
        <h1 className="login-title">
          {messages.login.titlePrefix}
          <span className="brand-word">xxxxx</span>
          {messages.login.titleSuffix}
        </h1>
        <div className="login-actions">
          <button
            type="button"
            className="pill-button pill-button-primary"
            onClick={() => setView("workspace")}
          >
            {messages.login.signIn}
          </button>
          <button type="button" className="pill-button pill-button-secondary">
            {messages.login.continueWithApi}
          </button>
        </div>
      </div>
    </main>
  );
}
