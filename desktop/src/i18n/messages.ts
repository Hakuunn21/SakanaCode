import type { SettingsSection } from "../data/settings";

export type Locale = "ja" | "en";

export type SettingsSectionCopy = {
  label: string;
};

export type OssGroupCopy = {
  id: string;
  title: string;
  items: {
    name: string;
    description: string;
    license: string;
  }[];
};

export type Messages = {
  login: {
    titlePrefix: string;
    titleSuffix: string;
    signIn: string;
    continueWithApi: string;
  };
  titlebar: {
    search: string;
    closeSidebar: string;
    openSidebar: string;
    closeRightSidebar: string;
    openRightSidebar: string;
  };
  sidebar: {
    resizeLabel: string;
    navLabel: string;
    settingsMenuLabel: string;
    back: string;
    searchPlaceholder: string;
    searchSettingsLabel: string;
    newTask: string;
    settings: string;
    projects: string;
    tasks: string;
    taskListLabel: string;
  };
  workspace: {
    greeting: string;
    composerPlaceholder: string;
    composerAdd: string;
    composerSend: string;
  };
  chat: {
    thinking: string;
    workedFor: (duration: string) => string;
    copy: string;
    copied: string;
    goodResponse: string;
    badResponse: string;
    toolRead: string;
    toolEdit: string;
    toolRun: string;
    toolSearch: string;
    demoNote: string;
  };
  rightSidebar: {
    resizeLabel: string;
    openFilesLabel: string;
    newTab: string;
    closeTab: (label: string) => string;
    emptyText: string;
    filterPlaceholder: string;
    filterLabel: string;
    reloadFilesLabel: string;
    fileListLabel: string;
  };
  settings: {
    sections: Record<SettingsSection, SettingsSectionCopy>;
    general: {
      appearanceAndLanguage: string;
      themeTitle: string;
      themeDescription: string;
      themeSystem: string;
      themeLight: string;
      themeDark: string;
      accentTitle: string;
      accentDescription: string;
      accentSakana: string;
      accentStandard: string;
      languageTitle: string;
      languageDescription: string;
      behavior: string;
      defaultEngineTitle: string;
      defaultEngineDescription: string;
      engineSakanaStd: string;
      engineCustomWasm: string;
      enterBehaviorTitle: string;
      enterBehaviorDescription: string;
      enterSend: string;
      enterNewline: string;
      preventSleepTitle: string;
      preventSleepDescription: string;
    };
    tools: {
      builtInTools: string;
      webSearchTitle: string;
      webSearchDescription: string;
      shellToolTitle: string;
      shellToolDescription: string;
      fileEditTitle: string;
      fileEditDescription: string;
      externalIntegrations: string;
      wasmToolsTitle: string;
      wasmToolsDescription: string;
      openConfigFile: string;
    };
    packages: {
      wasmMiddleware: string;
      enableMiddlewareTitle: string;
      enableMiddlewareDescription: string;
      builtInMiddlewareDescription: string;
      builtInBadge: string;
      uiPlugins: string;
      pluginSessionTitleDescription: string;
      pluginSkillsLoaderDescription: string;
      pluginAgentsMdLoaderDescription: string;
    };
    updates: {
      versionInfo: string;
      currentVersionTitle: string;
      currentVersionDescription: string;
      checkUpdatesTitle: string;
      checkUpdatesDescription: string;
      checkNow: string;
      releaseNotesTitle: string;
      releaseNotesDescription: string;
      viewReleaseNotes: string;
    };
    account: {
      authentication: string;
      signInTitle: string;
      signInDescription: string;
      signInButton: string;
      apiKeyTitle: string;
      apiKeyDescription: string;
      planUsage: string;
      quotaUsageTitle: string;
      quotaResetDemo: string;
    };
    oss: {
      groups: OssGroupCopy[];
    };
    contact: {
      sendFeedback: string;
      messageTitle: string;
      messagePlaceholder: string;
      attachDiagnosticsTitle: string;
      attachDiagnosticsDescription: string;
      sendButton: string;
    };
  };
};

export const MESSAGES: Record<Locale, Messages> = {
  ja: {
    login: {
      titlePrefix: "",
      titleSuffix: "へようこそ",
      signIn: "サインイン",
      continueWithApi: "APIで続ける",
    },
    titlebar: {
      search: "検索",
      closeSidebar: "サイドバーを閉じる",
      openSidebar: "サイドバーを開く",
      closeRightSidebar: "右サイドバーを閉じる",
      openRightSidebar: "右サイドバーを開く",
    },
    sidebar: {
      resizeLabel: "サイドバーの幅を調整",
      navLabel: "サイドバー",
      settingsMenuLabel: "設定メニュー",
      back: "戻る",
      searchPlaceholder: "検索",
      searchSettingsLabel: "設定を検索",
      newTask: "新しいチャット",
      settings: "設定",
      projects: "プロジェクト",
      tasks: "チャット",
      taskListLabel: "チャット一覧",
    },
    workspace: {
      greeting: "今日はどこまで泳ごう？",
      composerPlaceholder: "Namazuにタスクを入力",
      composerAdd: "追加",
      composerSend: "送信",
    },
    chat: {
      thinking: "思考中...",
      workedFor: (duration) => `作業時間: ${duration}`,
      copy: "コピー",
      copied: "コピーしました",
      goodResponse: "良い回答",
      badResponse: "悪い回答",
      toolRead: "読み込み",
      toolEdit: "編集",
      toolRun: "実行",
      toolSearch: "検索",
      demoNote: "これはテストです。実際の回答ではありません。",
    },
    rightSidebar: {
      resizeLabel: "右サイドバーの幅を調整",
      openFilesLabel: "開いているファイル",
      newTab: "新しいタブ",
      closeTab: (label) => `${label} を閉じる`,
      emptyText: "ファイルを選択して表示",
      filterPlaceholder: "ファイルをフィルタ...",
      filterLabel: "ファイルをフィルタ",
      reloadFilesLabel: "ファイル一覧を再読み込み",
      fileListLabel: "ファイル一覧",
    },
    settings: {
      sections: {
        general: { label: "一般" },
        tools: { label: "ツール" },
        packages: { label: "パッケージ" },
        updates: { label: "更新" },
        account: { label: "アカウント" },
        oss: { label: "OSS" },
        contact: { label: "お問い合わせ" },
      },
      general: {
        appearanceAndLanguage: "表示と言語",
        themeTitle: "テーマ",
        themeDescription: "外観をシステム設定・ライト・ダークから選択します",
        themeSystem: "システム",
        themeLight: "ライト",
        themeDark: "ダーク",
        accentTitle: "テーマカラー",
        accentDescription:
          "ボタンやメッセージバブルなどのアクセントカラーを選択します",
        accentSakana: "Sakana",
        accentStandard: "ダーク",
        languageTitle: "UI 言語",
        languageDescription: "インターフェースの表示言語を切り替えます",
        behavior: "動作",
        defaultEngineTitle: "デフォルトエンジン",
        defaultEngineDescription:
          "新しいセッションで使用する既定のエージェントエンジンを選択します",
        engineSakanaStd: "Sakana Standard",
        engineCustomWasm: "カスタム Wasm エンジン",
        enterBehaviorTitle: "Enter キーの動作",
        enterBehaviorDescription:
          "メッセージ入力欄で Enter を押したときの動作を設定します",
        enterSend: "Enter で送信",
        enterNewline: "Enter で改行",
        preventSleepTitle: "実行中のスリープを防止",
        preventSleepDescription:
          "エージェントがタスクを実行している間、OS のスリープを抑制します",
      },
      tools: {
        builtInTools: "組み込みツール",
        webSearchTitle: "Web 検索",
        webSearchDescription:
          "最新のドキュメントや技術情報を Web から検索します",
        shellToolTitle: "シェル実行",
        shellToolDescription:
          "サンドボックス環境内でターミナルコマンドを実行します",
        fileEditTitle: "ファイル読み取り・編集",
        fileEditDescription:
          "ワークスペース内のファイル閲覧・パッチ適用を行います",
        externalIntegrations: "外部連携",
        wasmToolsTitle: "Wasm ツール・外部サービス",
        wasmToolsDescription:
          "~/.sakana/config.toml に登録された外部ツールを管理します",
        openConfigFile: "設定ファイルを開く",
      },
      packages: {
        wasmMiddleware: "WebAssembly ミドルウェア",
        enableMiddlewareTitle: "ミドルウェアを有効化",
        enableMiddlewareDescription:
          "ワークスペースおよびグローバルの Wasm ミドルウェアを実行します",
        builtInMiddlewareDescription: "組み込みの標準ミドルウェアモジュール",
        builtInBadge: "組み込み",
        uiPlugins: "UI プラグイン・拡張",
        pluginSessionTitleDescription:
          "会話内容からセッションタイトルを自動生成します",
        pluginSkillsLoaderDescription:
          "ワークスペースとユーザー領域のスキルを読み込みます",
        pluginAgentsMdLoaderDescription:
          "プロジェクト内の AGENTS.md を自動で読み込みます",
      },
      updates: {
        versionInfo: "バージョン情報",
        currentVersionTitle: "現在のバージョン",
        currentVersionDescription: "最新のバージョンを利用しています",
        checkUpdatesTitle: "アップデートを確認",
        checkUpdatesDescription:
          "新しいリリースと更新内容を確認して適用します",
        checkNow: "今すぐ確認",
        releaseNotesTitle: "リリースノート",
        releaseNotesDescription:
          "最近の変更点や不具合修正の履歴を閲覧します",
        viewReleaseNotes: "閲覧する",
      },
      account: {
        authentication: "認証",
        signInTitle: "サインイン",
        signInDescription: "ブラウザで認証してアカウントを連携します",
        signInButton: "サインイン",
        apiKeyTitle: "API キー",
        apiKeyDescription: "未実装（準備中）",
        planUsage: "プラン使用状況",
        quotaUsageTitle: "クォータ使用率",
        quotaResetDemo: "次回リセット日時: 未接続（デモ表示）",
      },
      oss: {
        groups: [
          {
            id: "frontend",
            title: "フロントエンド",
            items: [
              {
                name: "React",
                description:
                  "ユーザーインターフェースを構築するためのライブラリ",
                license: "MIT",
              },
              {
                name: "Base UI",
                description:
                  "スクロールエリアなどのヘッドレス UI コンポーネント",
                license: "MIT",
              },
              {
                name: "Lucide React",
                description:
                  "ツールバーやサイドバーで使用しているアイコンセット",
                license: "ISC",
              },
              {
                name: "React Symbols",
                description:
                  "ファイル一覧やタブで使用しているファイル種別アイコン",
                license: "MIT",
              },
              {
                name: "Vite",
                description: "フロントエンドの開発サーバーおよびビルドツール",
                license: "MIT",
              },
              {
                name: "TypeScript",
                description: "静的型付け JavaScript コンパイラ",
                license: "Apache-2.0",
              },
            ],
          },
          {
            id: "desktop-core",
            title: "デスクトップ・コア",
            items: [
              {
                name: "Sakana Code",
                description: "ベースとなっているエージェントコアライブラリ",
                license: "Apache-2.0",
              },
              {
                name: "Tauri",
                description:
                  "クロスプラットフォームのデスクトップアプリフレームワーク",
                license: "Apache-2.0 / MIT",
              },
              {
                name: "Tokio",
                description: "Rust 向けの非同期ランタイム",
                license: "MIT",
              },
              {
                name: "Serde",
                description:
                  "Rust 向けのシリアライズ・デシリアライズフレームワーク",
                license: "Apache-2.0 / MIT",
              },
              {
                name: "Anyhow",
                description: "Rust 向けのエラーハンドリングライブラリ",
                license: "Apache-2.0 / MIT",
              },
            ],
          },
          {
            id: "fonts",
            title: "フォント",
            items: [
              {
                name: "Source Code Pro",
                description:
                  "コードプレビューと行番号で使用している等幅フォント",
                license: "OFL-1.1",
              },
              {
                name: "M PLUS Rounded 1c",
                description:
                  "ワークスペースの見出しで使用している丸ゴシックフォント",
                license: "OFL-1.1",
              },
              {
                name: "Quicksand",
                description: "ブランド表記で使用しているサンセリフフォント",
                license: "OFL-1.1",
              },
            ],
          },
        ],
      },
      contact: {
        sendFeedback: "フィードバック送信",
        messageTitle: "不具合報告・ご要望",
        messagePlaceholder:
          "発生した問題や改善のご要望を入力してください...",
        attachDiagnosticsTitle: "診断情報とログを添付",
        attachDiagnosticsDescription:
          "環境情報や最近のエラーログを自動的に含めます",
        sendButton: "送信",
      },
    },
  },
  en: {
    login: {
      titlePrefix: "Welcome to ",
      titleSuffix: "",
      signIn: "Sign in",
      continueWithApi: "Continue with API",
    },
    titlebar: {
      search: "Search",
      closeSidebar: "Close sidebar",
      openSidebar: "Open sidebar",
      closeRightSidebar: "Close right sidebar",
      openRightSidebar: "Open right sidebar",
    },
    sidebar: {
      resizeLabel: "Resize sidebar",
      navLabel: "Sidebar",
      settingsMenuLabel: "Settings menu",
      back: "Back",
      searchPlaceholder: "Search",
      searchSettingsLabel: "Search settings",
      newTask: "New chat",
      settings: "Settings",
      projects: "Projects",
      tasks: "Chats",
      taskListLabel: "Chat list",
    },
    workspace: {
      greeting: "How far shall we swim today?",
      composerPlaceholder: "Give Namazu a task",
      composerAdd: "Add",
      composerSend: "Send",
    },
    chat: {
      thinking: "Thinking...",
      workedFor: (duration) => `Worked for ${duration}`,
      copy: "Copy",
      copied: "Copied",
      goodResponse: "Good response",
      badResponse: "Bad response",
      toolRead: "Read",
      toolEdit: "Edit",
      toolRun: "Run",
      toolSearch: "Search",
      demoNote: "This is a test, not an actual response.",
    },
    rightSidebar: {
      resizeLabel: "Resize right sidebar",
      openFilesLabel: "Open files",
      newTab: "New tab",
      closeTab: (label) => `Close ${label}`,
      emptyText: "Select a file to view",
      filterPlaceholder: "Filter files...",
      filterLabel: "Filter files",
      reloadFilesLabel: "Reload file list",
      fileListLabel: "File list",
    },
    settings: {
      sections: {
        general: { label: "General" },
        tools: { label: "Tools" },
        packages: { label: "Packages" },
        updates: { label: "Updates" },
        account: { label: "Account" },
        oss: { label: "OSS" },
        contact: { label: "Contact" },
      },
      general: {
        appearanceAndLanguage: "Appearance & Language",
        themeTitle: "Theme",
        themeDescription:
          "Choose between system, light, and dark appearance",
        themeSystem: "System",
        themeLight: "Light",
        themeDark: "Dark",
        accentTitle: "Theme Color",
        accentDescription:
          "Choose the accent color for buttons and message bubbles",
        accentSakana: "Sakana",
        accentStandard: "Dark",
        languageTitle: "UI Language",
        languageDescription: "Switch the display language of the interface",
        behavior: "Behavior",
        defaultEngineTitle: "Default Engine",
        defaultEngineDescription:
          "Choose the default agent engine for new sessions",
        engineSakanaStd: "Sakana Standard",
        engineCustomWasm: "Custom Wasm Engine",
        enterBehaviorTitle: "Enter Key Behavior",
        enterBehaviorDescription:
          "Configure what happens when pressing Enter in the message composer",
        enterSend: "Send with Enter",
        enterNewline: "Newline with Enter",
        preventSleepTitle: "Prevent Sleep While Running",
        preventSleepDescription:
          "Keep the OS awake while the agent is running a task",
      },
      tools: {
        builtInTools: "Built-in Tools",
        webSearchTitle: "Web Search",
        webSearchDescription:
          "Search the web for up-to-date documentation and technical info",
        shellToolTitle: "Shell Execution",
        shellToolDescription:
          "Run terminal commands inside a sandboxed environment",
        fileEditTitle: "File Read & Edit",
        fileEditDescription:
          "Read files and apply patches within the workspace",
        externalIntegrations: "External Integrations",
        wasmToolsTitle: "Wasm Tools & External Services",
        wasmToolsDescription:
          "Manage external tools registered in ~/.sakana/config.toml",
        openConfigFile: "Open Config File",
      },
      packages: {
        wasmMiddleware: "WebAssembly Middleware",
        enableMiddlewareTitle: "Enable Middleware",
        enableMiddlewareDescription:
          "Run workspace and global Wasm middleware",
        builtInMiddlewareDescription: "Built-in standard middleware modules",
        builtInBadge: "Built-in",
        uiPlugins: "UI Plugins & Extensions",
        pluginSessionTitleDescription:
          "Automatically generate session titles from conversations",
        pluginSkillsLoaderDescription:
          "Load skills from the workspace and user directory",
        pluginAgentsMdLoaderDescription:
          "Automatically load AGENTS.md from the project",
      },
      updates: {
        versionInfo: "Version",
        currentVersionTitle: "Current Version",
        currentVersionDescription: "You are running the latest version",
        checkUpdatesTitle: "Check for Updates",
        checkUpdatesDescription: "Check for new releases and apply updates",
        checkNow: "Check Now",
        releaseNotesTitle: "Release Notes",
        releaseNotesDescription: "Browse recent changes and bug fixes",
        viewReleaseNotes: "View",
      },
      account: {
        authentication: "Authentication",
        signInTitle: "Sign In",
        signInDescription:
          "Authenticate in your browser to link your account",
        signInButton: "Sign In",
        apiKeyTitle: "API Key",
        apiKeyDescription: "Not implemented yet (coming soon)",
        planUsage: "Plan Usage",
        quotaUsageTitle: "Quota Usage",
        quotaResetDemo: "Next reset: Not connected (demo)",
      },
      oss: {
        groups: [
          {
            id: "frontend",
            title: "Frontend",
            items: [
              {
                name: "React",
                description: "A library for building user interfaces",
                license: "MIT",
              },
              {
                name: "Base UI",
                description: "Headless UI components such as scroll areas",
                license: "MIT",
              },
              {
                name: "Lucide React",
                description: "Icon set used in the toolbar and sidebars",
                license: "ISC",
              },
              {
                name: "React Symbols",
                description:
                  "File type icons used in the file tree and tabs",
                license: "MIT",
              },
              {
                name: "Vite",
                description: "Frontend development server and build tool",
                license: "MIT",
              },
              {
                name: "TypeScript",
                description: "Statically typed JavaScript compiler",
                license: "Apache-2.0",
              },
            ],
          },
          {
            id: "desktop-core",
            title: "Desktop & Core",
            items: [
              {
                name: "Sakana Code",
                description: "Underlying agent core library",
                license: "Apache-2.0",
              },
              {
                name: "Tauri",
                description:
                  "Cross-platform desktop application framework",
                license: "Apache-2.0 / MIT",
              },
              {
                name: "Tokio",
                description: "Asynchronous runtime for Rust",
                license: "MIT",
              },
              {
                name: "Serde",
                description:
                  "Serialization and deserialization framework for Rust",
                license: "Apache-2.0 / MIT",
              },
              {
                name: "Anyhow",
                description: "Error handling library for Rust",
                license: "Apache-2.0 / MIT",
              },
            ],
          },
          {
            id: "fonts",
            title: "Fonts",
            items: [
              {
                name: "Source Code Pro",
                description:
                  "Monospace font used for code previews and line numbers",
                license: "OFL-1.1",
              },
              {
                name: "M PLUS Rounded 1c",
                description:
                  "Rounded gothic font used for the workspace greeting",
                license: "OFL-1.1",
              },
              {
                name: "Quicksand",
                description: "Sans-serif font used for the brand wordmark",
                license: "OFL-1.1",
              },
            ],
          },
        ],
      },
      contact: {
        sendFeedback: "Send Feedback",
        messageTitle: "Bug Report / Feature Request",
        messagePlaceholder:
          "Describe the issue you encountered or share a suggestion...",
        attachDiagnosticsTitle: "Attach Diagnostics & Logs",
        attachDiagnosticsDescription:
          "Automatically include environment info and recent error logs",
        sendButton: "Send",
      },
    },
  },
};
