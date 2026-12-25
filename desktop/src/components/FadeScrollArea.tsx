import type { ReactNode } from "react";
import { ScrollArea } from "@base-ui/react/scroll-area";

type FadeScrollAreaProps = {
  className: string;
  contentClassName?: string;
  horizontal?: boolean;
  children: ReactNode;
};

export function FadeScrollArea({
  className,
  contentClassName,
  horizontal = false,
  children,
}: FadeScrollAreaProps) {
  return (
    <ScrollArea.Root className={className}>
      <ScrollArea.Viewport className="right-sidebar-scroll-viewport">
        <ScrollArea.Content className={contentClassName}>
          {children}
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar
        className="fade-scroll-scrollbar"
        orientation="vertical"
      >
        <ScrollArea.Thumb className="fade-scroll-thumb" />
      </ScrollArea.Scrollbar>
      {horizontal && (
        <ScrollArea.Scrollbar
          className="fade-scroll-scrollbar"
          orientation="horizontal"
        >
          <ScrollArea.Thumb className="fade-scroll-thumb" />
        </ScrollArea.Scrollbar>
      )}
    </ScrollArea.Root>
  );
}
