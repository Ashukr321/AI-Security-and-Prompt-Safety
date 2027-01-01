"use client";

import { Minus, Plus, RotateCcw } from "lucide-react";
import { useSyncExternalStore } from "react";
import {
  ZOOM_DEFAULT,
  ZOOM_MAX,
  ZOOM_MIN,
  ZOOM_STORAGE_KEY,
  clampZoom,
  parseZoom,
  resetZoom,
  stepZoomIn,
  stepZoomOut,
} from "@/lib/zoom";

const listeners = new Set<() => void>();

function notify() {
  for (const listener of listeners) listener();
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const observer = new MutationObserver(() => callback());
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["style"],
  });
  return () => {
    listeners.delete(callback);
    observer.disconnect();
  };
}

function getSnapshot(): number {
  const inline = document.documentElement.style.getPropertyValue("--zoom").trim();
  if (inline) {
    return parseZoom(inline.replace(/%$/, ""));
  }
  try {
    return parseZoom(localStorage.getItem(ZOOM_STORAGE_KEY));
  } catch {
    return ZOOM_DEFAULT;
  }
}

function getServerSnapshot(): number {
  return ZOOM_DEFAULT;
}

function applyZoom(next: number) {
  const value = clampZoom(next);
  document.documentElement.style.setProperty("--zoom", `${value}%`);
  try {
    localStorage.setItem(ZOOM_STORAGE_KEY, String(value));
  } catch {
    // Keep working if storage is blocked
  }
  notify();
}

const btnClass =
  "inline-flex h-full w-8 items-center justify-center text-[var(--fg-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)] focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-[var(--fg-muted)]";

export function ZoomControls() {
  const zoom = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <div
      role="group"
      aria-label="Page zoom"
      data-testid="zoom-controls"
      className="hidden h-9 items-center overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] min-[375px]:inline-flex"
    >
      <button
        type="button"
        onClick={() => applyZoom(stepZoomOut(zoom))}
        disabled={zoom <= ZOOM_MIN}
        aria-label="Zoom out"
        title="Zoom out"
        className={btnClass}
      >
        <Minus className="h-3.5 w-3.5" />
      </button>

      <output
        aria-live="polite"
        data-testid="zoom-value"
        className="hidden h-full min-w-[3.25rem] items-center justify-center border-x border-[var(--border)] px-1.5 text-center font-mono text-xs font-medium text-[var(--fg)] tabular-nums sm:inline-flex"
      >
        {zoom}%
      </output>

      <button
        type="button"
        onClick={() => applyZoom(stepZoomIn(zoom))}
        disabled={zoom >= ZOOM_MAX}
        aria-label="Zoom in"
        title="Zoom in"
        className={`${btnClass} border-r border-[var(--border)]`}
      >
        <Plus className="h-3.5 w-3.5" />
      </button>

      <button
        type="button"
        onClick={() => applyZoom(resetZoom())}
        disabled={zoom === ZOOM_DEFAULT}
        aria-label="Reset zoom"
        title="Reset zoom"
        className={btnClass}
      >
        <RotateCcw className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
