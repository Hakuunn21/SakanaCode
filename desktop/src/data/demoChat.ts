import type { Locale } from "../i18n";

export type ChatWorkSummary = {
  duration: string;
  steps: string[];
};

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  workSummary?: ChatWorkSummary;
  bullets?: string[];
  timestamp: string;
};

export type ChatThreadData = {
  id: string;
  title: string;
  lastMessage: string;
  messages: ChatMessage[];
};

const DEMO_REPLY_TEXT: Record<Locale, string> = {
  ja: "これはテストです。実際の回答ではありません。",
  en: "This is a test, not an actual response.",
};

function formatTime(date = new Date()): string {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function createInitialDemoChats(locale: Locale): ChatThreadData[] {
  if (locale === "en") {
    return [
      {
        id: "demo-chat-1",
        title: "Refactor theme tokens",
        lastMessage: DEMO_REPLY_TEXT[locale],
        messages: [
          {
            id: "m-1",
            role: "user",
            content:
              "Can you clean up the dark mode CSS variables and make sure the sidebar translucency looks consistent?",
            timestamp: "22:14",
          },
          {
            id: "m-2",
            role: "assistant",
            workSummary: {
              duration: "44s",
              steps: [
                "Checked dark mode tokens in src/styles.css",
                "Adjusted sidebar translucency and divider contrast",
                "Verified production build with pnpm build",
              ],
            },
            content: DEMO_REPLY_TEXT[locale],
            timestamp: "22:14",
          },
        ],
      },
    ];
  }

  return [
    {
      id: "demo-chat-1",
      title: "ダークモードの配色調整",
      lastMessage: DEMO_REPLY_TEXT[locale],
      messages: [
        {
          id: "m-1",
          role: "user",
          content:
            "ダークモードの CSS 変数を整理して、サイドバーの透過とメイン背景のバランスを整えてください。",
          timestamp: "22:14",
        },
        {
          id: "m-2",
          role: "assistant",
          workSummary: {
            duration: "44s",
            steps: [
              "src/styles.css のダークモード変数を確認",
              "サイドバー透過と区切り線のコントラストを調整",
              "pnpm build でビルド成功を確認",
            ],
          },
          content: DEMO_REPLY_TEXT[locale],
          timestamp: "22:14",
        },
      ],
    },
  ];
}

export function createDemoReply(locale: Locale): ChatMessage {
  const id = `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const timestamp = formatTime();

  if (locale === "en") {
    return {
      id,
      role: "assistant",
      workSummary: {
        duration: "12s",
        steps: [
          "Reviewed workspace context",
          "Prepared offline demo response",
        ],
      },
      content: DEMO_REPLY_TEXT[locale],
      timestamp,
    };
  }

  return {
    id,
    role: "assistant",
    workSummary: {
      duration: "12s",
      steps: [
        "ワークスペースの構成を確認",
        "オフラインのデモ応答を生成",
      ],
    },
    content: DEMO_REPLY_TEXT[locale],
    timestamp,
  };
}
