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

function formatTime(date = new Date()): string {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function createInitialDemoChats(locale: Locale): ChatThreadData[] {
  if (locale === "en") {
    return [
      {
        id: "demo-chat-1",
        title: "Refactor theme tokens",
        lastMessage:
          "Updated the dark theme variables and verified the production build.",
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
            content:
              "Updated the dark theme variables and removed heavy shadows so the canvas and sidebar sit cleanly together.",
            bullets: [
              "Aligned canvas (`#161616`), translucent sidebar (`rgba(25, 25, 25, 0.9)`), and composer (`#1c1c1c`)",
              "Softened primary text and hairline dividers to reduce glare",
              "Verified `tsc && vite build` passes with zero errors",
            ],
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
      lastMessage: "ダークモードのトークンを整理し、ビルドも確認しました。",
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
          content:
            "ダークモードのトークンを整理し、影をなくしてメイン背景とサイドバーが自然になじむように調整しました。",
          bullets: [
            "メイン背景 `#161616`・透過サイドバー `rgba(25, 25, 25, 0.9)`・入力欄 `#1c1c1c` に統一",
            "文字色と区切り線のコントラストを抑えて落ち着いた視認性に調整",
            "`tsc && vite build` がエラーなく通ることを確認済み",
          ],
          timestamp: "22:14",
        },
      ],
    },
  ];
}

export function createDemoReply(
  userPrompt: string,
  locale: Locale
): ChatMessage {
  const id = `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const timestamp = formatTime();
  const shortPrompt =
    userPrompt.length > 48 ? `${userPrompt.slice(0, 48)}...` : userPrompt;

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
      content: `Got it — here is a demo preview response for "${shortPrompt}". Once connected to Sakana Code core, live streaming responses will appear here.`,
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
    content: `「${shortPrompt}」を受け取りました。現在は未接続のデモモードで表示しています。Sakana Code コアに接続すると、ここにストリーミング応答が表示されます。`,
    timestamp,
  };
}
