import type { HTMLAttributes, KeyboardEvent, PointerEvent } from "react";

type UseHorizontalResizeOptions = {
  side: "left" | "right";
  width: number;
  minWidth: number;
  maxWidth: number;
  step?: number;
  closeThreshold?: number;
  ariaLabel: string;
  ariaControls: string;
  onResize: (width: number) => void;
  onClose: () => void;
};

export function useHorizontalResize({
  side,
  width,
  minWidth,
  maxWidth,
  step = 10,
  closeThreshold = 40,
  ariaLabel,
  ariaControls,
  onResize,
  onClose,
}: UseHorizontalResizeOptions): HTMLAttributes<HTMLDivElement> {
  const clamp = (value: number) =>
    Math.min(maxWidth, Math.max(minWidth, value));

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.currentTarget.focus();
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const nextWidth =
      side === "left" ? event.clientX : window.innerWidth - event.clientX;
    if (nextWidth <= minWidth - closeThreshold) {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
      onClose();
      return;
    }
    onResize(clamp(nextWidth));
  };

  const onPointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const direction = side === "left" ? 1 : -1;
    let nextWidth: number;

    switch (event.key) {
      case "ArrowLeft":
        nextWidth = width - step * direction;
        break;
      case "ArrowRight":
        nextWidth = width + step * direction;
        break;
      case "Home":
        nextWidth = minWidth;
        break;
      case "End":
        nextWidth = maxWidth;
        break;
      default:
        return;
    }

    event.preventDefault();
    onResize(clamp(nextWidth));
  };

  return {
    role: "separator",
    "aria-label": ariaLabel,
    "aria-controls": ariaControls,
    "aria-orientation": "vertical",
    "aria-valuemin": minWidth,
    "aria-valuemax": maxWidth,
    "aria-valuenow": width,
    tabIndex: 0,
    onPointerDown,
    onPointerMove,
    onPointerUp: onPointerEnd,
    onPointerCancel: onPointerEnd,
    onKeyDown,
  };
}
