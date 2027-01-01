import { describe, expect, it } from "vitest";
import {
  ZOOM_DEFAULT,
  ZOOM_MAX,
  ZOOM_MIN,
  parseZoom,
  resetZoom,
  stepZoomIn,
  stepZoomOut,
} from "@/lib/zoom";

describe("page zoom helpers", () => {
  it("steps by 10%, stops at min/max limits, and resets to 100%", () => {
    expect(ZOOM_DEFAULT).toBe(100);
    expect(ZOOM_MIN).toBe(70);
    expect(ZOOM_MAX).toBe(160);

    // Step up to max and verify clamp
    let z = ZOOM_DEFAULT;
    z = stepZoomIn(z);
    expect(z).toBe(110);
    for (let i = 0; i < 10; i++) z = stepZoomIn(z);
    expect(z).toBe(160);

    // Step down to min and verify clamp
    z = resetZoom();
    expect(z).toBe(100);
    z = stepZoomOut(z);
    expect(z).toBe(90);
    for (let i = 0; i < 10; i++) z = stepZoomOut(z);
    expect(z).toBe(70);

    // Invalid saved values fall back to default
    expect(parseZoom(null)).toBe(100);
    expect(parseZoom("abc")).toBe(100);
    expect(parseZoom("NaN")).toBe(100);
    expect(parseZoom("999")).toBe(160);
    expect(parseZoom("10")).toBe(70);
  });
});
