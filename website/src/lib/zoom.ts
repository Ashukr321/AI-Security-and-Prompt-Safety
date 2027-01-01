export const ZOOM_STORAGE_KEY = "docs-zoom";
export const ZOOM_MIN = 70;
export const ZOOM_MAX = 160;
export const ZOOM_STEP = 10;
export const ZOOM_DEFAULT = 100;

export function clampZoom(value: number): number {
  if (!Number.isFinite(value)) return ZOOM_DEFAULT;
  const snapped = Math.round(value / ZOOM_STEP) * ZOOM_STEP;
  return Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, snapped));
}

export function parseZoom(raw: string | null | undefined): number {
  if (!raw) return ZOOM_DEFAULT;
  const num = Number(raw);
  if (!Number.isFinite(num)) return ZOOM_DEFAULT;
  return clampZoom(num);
}

export function stepZoomIn(current: number): number {
  return clampZoom(current + ZOOM_STEP);
}

export function stepZoomOut(current: number): number {
  return clampZoom(current - ZOOM_STEP);
}

export function resetZoom(): number {
  return ZOOM_DEFAULT;
}
