// OKLCH color math utilities using colorjs.io

import Color from "colorjs.io";
import type { OKLCHColor } from "@/lib/types";

export function oklchToHex(color: OKLCHColor): string {
  try {
    const c = new Color("oklch", [color.l, color.c, color.h]);
    const hex = c.to("srgb").toString({ format: "hex" });
    return hex;
  } catch (error) {
    // Fallback for out-of-gamut colors
    const c = new Color("oklch", [color.l, color.c, color.h]);
    const clamped = c.to("srgb").toGamut({ method: "clip" });
    return clamped.toString({ format: "hex" });
  }
}

export function hexToOklch(hex: string): OKLCHColor {
  const c = new Color(hex);
  const oklch = c.to("oklch");
  return {
    l: oklch.coords[0],
    c: oklch.coords[1],
    h: oklch.coords[2] || 0,
  };
}

export function adjustLightness(color: OKLCHColor, delta: number): OKLCHColor {
  return {
    ...color,
    l: Math.max(0, Math.min(1, color.l + delta)),
  };
}

export function adjustChroma(color: OKLCHColor, delta: number): OKLCHColor {
  return {
    ...color,
    c: Math.max(0, Math.min(0.4, color.c + delta)),
  };
}

export function adjustHue(color: OKLCHColor, delta: number): OKLCHColor {
  return {
    ...color,
    h: (color.h + delta + 360) % 360,
  };
}

export function getRelativeLuminance(hex: string): number {
  const c = new Color(hex);
  return c.luminance;
}

export function getContrastRatio(fg: string, bg: string): number {
  const c1 = new Color(fg);
  const c2 = new Color(bg);
  return Math.abs(c1.contrast(c2, "WCAG21"));
}

export function isInGamut(color: OKLCHColor): boolean {
  const c = new Color("oklch", [color.l, color.c, color.h]);
  return c.to("srgb").inGamut();
}

export function clampToGamut(color: OKLCHColor): OKLCHColor {
  const c = new Color("oklch", [color.l, color.c, color.h]);
  const clamped = c.to("srgb").toGamut({ method: "clip" }).to("oklch");
  return {
    l: clamped.coords[0],
    c: clamped.coords[1],
    h: clamped.coords[2] || color.h,
  };
}

// Generate a lightness scale from a base OKLCH color
export function generateLightnessScale(baseColor: OKLCHColor): number[] {
  // Target lightness values for 50-900 scale
  return [
    0.97, // 50
    0.93, // 100
    0.85, // 200
    0.73, // 300
    0.60, // 400
    baseColor.l, // 500 - base
    baseColor.l * 0.85, // 600
    baseColor.l * 0.70, // 700
    baseColor.l * 0.55, // 800
    baseColor.l * 0.40, // 900
  ];
}

// Generate chroma adjustments for scale (slightly reduce at extremes)
export function generateChromaScale(baseChroma: number): number[] {
  return [
    baseChroma * 0.3, // 50
    baseChroma * 0.5, // 100
    baseChroma * 0.7, // 200
    baseChroma * 0.85, // 300
    baseChroma * 0.95, // 400
    baseChroma, // 500
    baseChroma * 1.05, // 600
    baseChroma * 1.1, // 700
    baseChroma * 1.05, // 800
    baseChroma * 0.9, // 900
  ];
}
