import { Fragment, useEffect, useRef, useState } from "react";
import { ChevronRight } from "lucide-react";
import type { ChatMessage } from "../data/demoChat";
import { useI18n } from "../i18n";

function CopyIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="8.5" y="4.5" width="11" height="11" rx="1.8" />
      <path d="M4.5 9.2v8.3a2 2 0 0 0 2 2h8.3" />
    </svg>
  );
}

function CheckIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5.5 12.4l4.2 4.2 8.8-9.2" />
    </svg>
  );
}

function ThumbUpIcon({
  size = 18,
  filled = false,
}: {
  size?: number;
  filled?: boolean;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 11.2a0.7 0.7 0 0 1 0.7-0.7H8v9H5.2a0.7 0.7 0 0 1-0.7-0.7Z" />
      <path d="M8 10.5l3.1-5.6a1.1 1.1 0 0 1 2 0.55V9.5h4.7a1.5 1.5 0 0 1 1.48 1.78l-0.95 6.3a2.2 2.2 0 0 1-2.18 1.92H8" />
    </svg>
  );
}

function ThumbDownIcon({
  size = 18,
  filled = false,
}: {
  size?: number;
  filled?: boolean;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19.5 12.8a0.7 0.7 0 0 1-0.7 0.7H16v-9h2.8a0.7 0.7 0 0 1 0.7 0.7Z" />
      <path d="M16 13.5l-3.1 5.6a1.1 1.1 0 0 1-2-0.55V14.5H6.2a1.5 1.5 0 0 1-1.48-1.78l0.95-6.3A2.2 2.2 0 0 1 7.85 4.5H16" />
    </svg>
  );
}

function renderInlineCode(text: string) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, index) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code key={index} className="chat-inline-code">
          {part.slice(1, -1)}
        </code>
      );
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

function CopyButton({ text }: { text: string }) {
  const { messages } = useI18n();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    void navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button
      type="button"
      className="chat-action-icon-button"
      aria-label={copied ? messages.chat.copied : messages.chat.copy}
      title={copied ? messages.chat.copied : messages.chat.copy}
      onClick={handleCopy}
    >
      {copied ? <CheckIcon size={18} /> : <CopyIcon size={18} />}
    </button>
  );
}

function AssistantMessage({ message }: { message: ChatMessage }) {
  const { locale, messages } = useI18n();
  const [workOpen, setWorkOpen] = useState(false);
  const [feedback, setFeedback] = useState<"good" | "bad" | null>(null);

  const workSummary = message.workSummary ?? {
    duration: "44s",
    steps:
      locale === "en"
        ? [
            "Checked dark mode tokens in src/styles.css",
            "Adjusted sidebar translucency and divider contrast",
            "Verified production build with pnpm build",
          ]
        : [
            "src/styles.css のダークモード変数を確認",
            "サイドバー透過と区切り線のコントラストを調整",
            "pnpm build でビルド成功を確認",
          ],
  };

  const plainCopyText = [
    message.content,
    ...(message.bullets ?? []).map((b) => `- ${b}`),
  ]
    .filter(Boolean)
    .join("\n\n");

  return (
    <article className="chat-turn chat-turn-assistant">
      <div className="chat-work-summary">
        <button
          type="button"
          className="chat-work-toggle"
          aria-expanded={workOpen}
          onClick={() => setWorkOpen((open) => !open)}
        >
          <span>{messages.chat.workedFor(workSummary.duration)}</span>
          <ChevronRight
            className={`chat-work-chevron ${
              workOpen ? "chat-work-chevron-open" : ""
            }`}
            size={14}
            strokeWidth={1.6}
            aria-hidden="true"
          />
        </button>
        {workOpen && workSummary.steps.length > 0 && (
          <ul className="chat-work-steps">
            {workSummary.steps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ul>
        )}
      </div>

      <div className="chat-message-content">
        <p className="chat-paragraph">{renderInlineCode(message.content)}</p>

        {message.bullets && message.bullets.length > 0 && (
          <ul className="chat-list">
            {message.bullets.map((bullet, index) => (
              <li key={index}>{renderInlineCode(bullet)}</li>
            ))}
          </ul>
        )}
      </div>

      <p className="chat-demo-note">{messages.chat.demoNote}</p>

      <div className="chat-assistant-actions">
        <CopyButton text={plainCopyText} />
        <button
          type="button"
          className={`chat-action-icon-button ${
            feedback === "good" ? "chat-action-icon-button-active" : ""
          }`}
          aria-label={messages.chat.goodResponse}
          aria-pressed={feedback === "good"}
          title={messages.chat.goodResponse}
          onClick={() =>
            setFeedback((current) => (current === "good" ? null : "good"))
          }
        >
          <ThumbUpIcon size={18} filled={feedback === "good"} />
        </button>
        <button
          type="button"
          className={`chat-action-icon-button ${
            feedback === "bad" ? "chat-action-icon-button-active" : ""
          }`}
          aria-label={messages.chat.badResponse}
          aria-pressed={feedback === "bad"}
          title={messages.chat.badResponse}
          onClick={() =>
            setFeedback((current) => (current === "bad" ? null : "bad"))
          }
        >
          <ThumbDownIcon size={18} filled={feedback === "bad"} />
        </button>
      </div>
    </article>
  );
}

export function ChatThread({
  messages: threadMessages,
  isGenerating,
}: {
  messages: ChatMessage[];
  isGenerating: boolean;
}) {
  const { messages } = useI18n();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [threadMessages.length, isGenerating]);

  return (
    <div className="chat-thread">
      <div className="chat-thread-inner">
        {threadMessages.map((msg) =>
          msg.role === "user" ? (
            <article key={msg.id} className="chat-turn chat-turn-user">
              <div className="chat-user-bubble chat-message-content">
                {msg.content}
              </div>
            </article>
          ) : (
            <AssistantMessage key={msg.id} message={msg} />
          )
        )}

        {isGenerating && (
          <div className="chat-turn chat-turn-assistant">
            <div className="chat-generating">
              <span className="chat-generating-dot" aria-hidden="true" />
              <span>{messages.chat.thinking}</span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
