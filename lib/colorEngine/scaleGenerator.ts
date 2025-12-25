// Generate color scales (50-900) from base colors

import type { OKLCHColor, ColorScale } from "@/lib/types";
import {
  oklchToHex,
  generateLightnessScale,
  generateChromaScale,
  clampToGamut,
} from "./oklch";

export function generateColorScale(baseColor: OKLCHColor): ColorScale {
  const lightnessValues = generateLightnessScale(baseColor);
  const chromaValues = generateChromaScale(baseColor.c);

  const scale: Partial<ColorScale> = {};
  const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] as const;

  steps.forEach((step, index) => {
    const color: OKLCHColor = {
      l: lightnessValues[index],
      c: chromaValues[index],
      h: baseColor.h,
    };

    const clamped = clampToGamut(color);
    scale[step] = oklchToHex(clamped);
  });

  return scale as ColorScale;
}

// Generate neutral scale with slight warmth/coolness
export function generateNeutralScale(
  tint: "warm" | "cool" | "neutral" = "neutral"
): ColorScale {
  const hue =
    tint === "warm" ? 30 : tint === "cool" ? 240 : 0;

  const baseColor: OKLCHColor = {
    l: 0.5,
    c: tint === "neutral" ? 0.005 : 0.015, // Very low chroma for neutrals
    h: hue,
  };

  // Override with specific lightness for neutrals
  const lightnessValues = [0.98, 0.95, 0.90, 0.80, 0.65, 0.50, 0.40, 0.30, 0.20, 0.10];
  const chromaValue = baseColor.c;

  const scale: Partial<ColorScale> = {};
  const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] as const;

  steps.forEach((step, index) => {
    const color: OKLCHColor = {
      l: lightnessValues[index],
      c: chromaValue,
      h: baseColor.h,
    };

    const clamped = clampToGamut(color);
    scale[step] = oklchToHex(clamped);
  });

  return scale as ColorScale;
}

// Generate functional color scales for brand style guides
export function generateFunctionalScales() {
  return {
    success: generateColorScale({ l: 0.55, c: 0.15, h: 145 }), // Green
    warning: generateColorScale({ l: 0.70, c: 0.15, h: 75 }), // Yellow
    error: generateColorScale({ l: 0.55, c: 0.20, h: 25 }), // Red
    info: generateColorScale({ l: 0.55, c: 0.18, h: 250 }), // Blue
  };
}
