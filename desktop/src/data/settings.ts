export type SettingsSection =
  | "general"
  | "tools"
  | "packages"
  | "updates"
  | "account"
  | "oss"
  | "contact";

export const SETTINGS_SECTIONS: {
  id: SettingsSection;
  label: string;
  description: string;
}[] = [
  {
    id: "general",
    label: "一般",
    description: "言語や表示など、アプリ全体の基本設定を変更します。",
  },
  {
    id: "tools",
    label: "ツール",
    description: "エージェントが利用するツールや実行権限を管理します。",
  },
  {
    id: "packages",
    label: "パッケージ",
    description: "プラグインや拡張モジュールの追加・管理を行います。",
  },
  {
    id: "updates",
    label: "更新",
    description: "現在のバージョン確認とアップデートを管理します。",
  },
  {
    id: "account",
    label: "アカウント",
    description: "サインイン情報や API キーの設定を管理します。",
  },
  {
    id: "oss",
    label: "OSS",
    description:
      "このアプリで利用しているオープンソースソフトウェアとライセンス情報を確認します。",
  },
  {
    id: "contact",
    label: "お問い合わせ",
    description: "不具合の報告やサポート窓口をご案内します。",
  },
];

export const OSS_GROUPS: {
  title: string;
  items: { name: string; description: string; license: string }[];
}[] = [
  {
    title: "フロントエンド",
    items: [
      {
        name: "React",
        description: "ユーザーインターフェースを構築するためのライブラリ",
        license: "MIT",
      },
      {
        name: "Base UI",
        description: "スクロールエリアなどのヘッドレス UI コンポーネント",
        license: "MIT",
      },
      {
        name: "Lucide React",
        description: "ツールバーやサイドバーで使用しているアイコンセット",
        license: "ISC",
      },
      {
        name: "React Symbols",
        description: "ファイル一覧やタブで使用しているファイル種別アイコン",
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
    title: "デスクトップ・コア",
    items: [
      {
        name: "Sakana Code",
        description: "ベースとなっているエージェントコアライブラリ",
        license: "Apache-2.0",
      },
      {
        name: "Tauri",
        description: "クロスプラットフォームのデスクトップアプリフレームワーク",
        license: "Apache-2.0 / MIT",
      },
      {
        name: "Tokio",
        description: "Rust 向けの非同期ランタイム",
        license: "MIT",
      },
      {
        name: "Serde",
        description: "Rust 向けのシリアライズ・デシリアライズフレームワーク",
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
    title: "フォント",
    items: [
      {
        name: "Source Code Pro",
        description: "コードプレビューと行番号で使用している等幅フォント",
        license: "OFL-1.1",
      },
      {
        name: "M PLUS Rounded 1c",
        description: "ワークスペースの見出しで使用している丸ゴシックフォント",
        license: "OFL-1.1",
      },
      {
        name: "Quicksand",
        description: "ブランド表記で使用しているサンセリフフォント",
        license: "OFL-1.1",
      },
    ],
  },
];
