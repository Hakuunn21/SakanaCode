import { useEffect, useRef, useState } from "react";
import { ScrollArea } from "@base-ui/react/scroll-area";
import { FileIcon } from "@react-symbols/icons/utils";
import { ChevronRight, Plus, RefreshCw, Search, X } from "lucide-react";
import {
  DEMO_FILE_TREE,
  filterFileTree,
  findFileNode,
  getDemoFileContent,
  type DemoFileNode,
} from "../data/demoFiles";
import { useHorizontalResize } from "../hooks/useHorizontalResize";
import { useI18n } from "../i18n";
import { FadeScrollArea } from "./FadeScrollArea";

export type RightSidebarTab = {
  id: string;
  filePath: string | null;
};

const MIN_RIGHT_SIDEBAR_WIDTH = 440;
const MAX_RIGHT_SIDEBAR_WIDTH = 900;

function FileTreeIcon({
  kind,
  name,
  isOpen = false,
}: {
  kind: DemoFileNode["kind"];
  name: string;
  isOpen?: boolean;
}) {
  if (kind === "folder") {
    return (
      <span className="file-tree-folder-chevron" aria-hidden="true">
        <ChevronRight
          className={`file-tree-chevron ${
            isOpen ? "file-tree-chevron-open" : ""
          }`}
          size={14}
          strokeWidth={1.75}
        />
      </span>
    );
  }
  return (
    <FileIcon
      fileName={name}
      autoAssign
      className="file-tree-icon"
      width={16}
      height={16}
      aria-hidden="true"
    />
  );
}

type RightSidebarProps = {
  width: number;
  tabs: RightSidebarTab[];
  activeTabId: string | null;
  onWidthChange: (width: number) => void;
  onCloseSidebar: () => void;
  onSelectTab: (tabId: string) => void;
  onAddTab: () => void;
  onCloseTab: (tabId: string) => void;
  onOpenFile: (path: string) => void;
};

export function RightSidebar({
  width,
  tabs,
  activeTabId,
  onWidthChange,
  onCloseSidebar,
  onSelectTab,
  onAddTab,
  onCloseTab,
  onOpenFile,
}: RightSidebarProps) {
  const { messages } = useI18n();
  const [fileFilterQuery, setFileFilterQuery] = useState("");
  const [expandedFolders, setExpandedFolders] = useState<
    Record<string, boolean>
  >({
    demo: true,
    "demo/folder-01": true,
    "demo/folder-02": true,
  });
  const [isTabsOverflowing, setIsTabsOverflowing] = useState(false);
  const topbarRef = useRef<HTMLDivElement>(null);
  const tabsListRef = useRef<HTMLDivElement>(null);

  const resizeHandleProps = useHorizontalResize({
    side: "right",
    width,
    minWidth: MIN_RIGHT_SIDEBAR_WIDTH,
    maxWidth: MAX_RIGHT_SIDEBAR_WIDTH,
    ariaLabel: messages.rightSidebar.resizeLabel,
    ariaControls: "right-sidebar",
    onResize: onWidthChange,
    onClose: onCloseSidebar,
  });

  useEffect(() => {
    const topbarEl = topbarRef.current;
    const listEl = tabsListRef.current;
    if (!topbarEl || !listEl) return;

    const updateOverflow = () => {
      const availableWidth = topbarEl.clientWidth - 14;
      const neededWidth = listEl.scrollWidth + 30;
      setIsTabsOverflowing(neededWidth > availableWidth);
    };
    updateOverflow();
    const observer = new ResizeObserver(updateOverflow);
    observer.observe(topbarEl);
    observer.observe(listEl);
    return () => observer.disconnect();
  }, [tabs, width]);

  const activeTab = tabs.find((tab) => tab.id === activeTabId) ?? null;
  const activeFilePath = activeTab?.filePath ?? null;
  const activeFile = activeFilePath
    ? findFileNode(DEMO_FILE_TREE, activeFilePath)
    : null;
  const visibleActiveFile =
    activeFile && activeFile.kind !== "folder" ? activeFile : null;
  const previewLines = visibleActiveFile
    ? getDemoFileContent(visibleActiveFile.path).split("\n")
    : [];

  const toggleFolder = (path: string) => {
    setExpandedFolders((prev) => ({ ...prev, [path]: !prev[path] }));
  };

  const renderFileNodes = (nodes: DemoFileNode[], depth = 0) =>
    nodes.map((node) => {
      const isFolder = node.kind === "folder";
      const isOpen =
        fileFilterQuery.trim().length > 0 || Boolean(expandedFolders[node.path]);
      const isActive = !isFolder && activeFilePath === node.path;
      return (
        <li key={node.path}>
          <button
            type="button"
            className={`file-tree-row ${isActive ? "file-tree-row-active" : ""}`}
            style={{ paddingLeft: `${10 + depth * 16}px` }}
            aria-expanded={isFolder ? isOpen : undefined}
            onClick={() =>
              isFolder ? toggleFolder(node.path) : onOpenFile(node.path)
            }
          >
            <FileTreeIcon kind={node.kind} name={node.name} isOpen={isOpen} />
            <span className="file-tree-label">{node.name}</span>
          </button>
          {isFolder && isOpen && node.children && node.children.length > 0 && (
            <ul className="file-tree-list">
              {renderFileNodes(node.children, depth + 1)}
            </ul>
          )}
        </li>
      );
    });

  return (
    <aside id="right-sidebar" className="right-sidebar" style={{ width }}>
      <header className="right-sidebar-topbar">
        <div ref={topbarRef} className="right-sidebar-tabs-bar">
          <ScrollArea.Root className="right-sidebar-tabs-scroll">
            <ScrollArea.Viewport className="right-sidebar-tabs-viewport">
              <ScrollArea.Content className="right-sidebar-tabs-content">
                <div
                  ref={tabsListRef}
                  className="right-sidebar-tabs-list"
                  role="tablist"
                  aria-label={messages.rightSidebar.openFilesLabel}
                >
                  {tabs.map((tab) => {
                    const fileNode = tab.filePath
                      ? findFileNode(DEMO_FILE_TREE, tab.filePath)
                      : null;
                    const tabFile =
                      fileNode && fileNode.kind !== "folder" ? fileNode : null;
                    const isActive = tab.id === activeTabId;
                    const label = tabFile
                      ? tabFile.name
                      : messages.rightSidebar.newTab;
                    return (
                      <div
                        key={tab.id}
                        role="tab"
                        aria-selected={isActive}
                        className={`right-sidebar-tab ${
                          isActive ? "right-sidebar-tab-active" : ""
                        }`}
                        title={tabFile?.path ?? messages.rightSidebar.newTab}
                      >
                        <button
                          type="button"
                          className="right-sidebar-tab-trigger"
                          onClick={() => onSelectTab(tab.id)}
                        >
                          {tabFile && (
                            <FileTreeIcon
                              kind={tabFile.kind}
                              name={tabFile.name}
                            />
                          )}
                          <span className="right-sidebar-tab-name">
                            {label}
                          </span>
                        </button>
                        <button
                          type="button"
                          className="right-sidebar-tab-close"
                          aria-label={messages.rightSidebar.closeTab(label)}
                          onClick={(event) => {
                            event.stopPropagation();
                            onCloseTab(tab.id);
                          }}
                        >
                          <X size={12} strokeWidth={1.75} aria-hidden="true" />
                        </button>
                      </div>
                    );
                  })}
                </div>
                {!isTabsOverflowing && (
                  <button
                    type="button"
                    className="titlebar-icon-button right-sidebar-tab-add"
                    aria-label={messages.rightSidebar.newTab}
                    onClick={onAddTab}
                  >
                    <Plus size={15} strokeWidth={1.6} aria-hidden="true" />
                  </button>
                )}
              </ScrollArea.Content>
            </ScrollArea.Viewport>
          </ScrollArea.Root>
          {isTabsOverflowing && (
            <div className="right-sidebar-tab-add-pinned-wrap">
              <button
                type="button"
                className="titlebar-icon-button"
                aria-label={messages.rightSidebar.newTab}
                onClick={onAddTab}
              >
                <Plus size={15} strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </header>
      <div className="right-sidebar-panes">
        <div className="right-sidebar-detail">
          {visibleActiveFile ? (
            <FadeScrollArea
              key={visibleActiveFile.path}
              className="right-sidebar-preview-scroll"
              horizontal
            >
              <div className="right-sidebar-preview-code">
                {previewLines.map((line, index) => (
                  <div key={index} className="right-sidebar-code-line">
                    <span
                      className="right-sidebar-code-gutter"
                      aria-hidden="true"
                    >
                      {index + 1}
                    </span>
                    <span className="right-sidebar-code-text">
                      {line || " "}
                    </span>
                  </div>
                ))}
              </div>
            </FadeScrollArea>
          ) : (
            <div className="right-sidebar-empty">
              <p className="right-sidebar-empty-text">
                {messages.rightSidebar.emptyText}
              </p>
            </div>
          )}
        </div>
        <div className="right-sidebar-tree-pane">
          <div className="right-sidebar-tree-filter">
            <div className="sidebar-search right-sidebar-search">
              <Search
                className="sidebar-search-icon"
                size={14}
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <input
                type="search"
                className="sidebar-search-input"
                placeholder={messages.rightSidebar.filterPlaceholder}
                aria-label={messages.rightSidebar.filterLabel}
                value={fileFilterQuery}
                onChange={(event) => setFileFilterQuery(event.target.value)}
              />
            </div>
            <button
              type="button"
              className="titlebar-icon-button right-sidebar-refresh-button"
              aria-label={messages.rightSidebar.reloadFilesLabel}
            >
              <RefreshCw size={14} strokeWidth={1.75} />
            </button>
          </div>
          <FadeScrollArea
            className="right-sidebar-body"
            contentClassName="right-sidebar-body-content"
            horizontal
          >
            <ul
              className="file-tree-list"
              aria-label={messages.rightSidebar.fileListLabel}
            >
              {renderFileNodes(
                filterFileTree(DEMO_FILE_TREE, fileFilterQuery.trim())
              )}
            </ul>
          </FadeScrollArea>
        </div>
      </div>
      <div
        className="resize-handle right-sidebar-resize-handle"
        {...resizeHandleProps}
      />
    </aside>
  );
}
