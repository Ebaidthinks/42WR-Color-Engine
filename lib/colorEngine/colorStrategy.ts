// Color harmony and strategy generation

import type { OKLCHColor, VibeTag, Industry, DistinctivenessLevel } from "@/lib/types";

export type ColorHarmony = "analogous" | "complementary" | "split_complementary" | "triadic" | "monochromatic";

export interface ColorStrategy {
  harmony: ColorHarmony;
  primaryHue: number;
  primaryChroma: number;
  primaryLightness: number;
  secondaryHue?: number;
  accentHue?: number;
  neutralTint: "warm" | "cool" | "neutral";
}

// Map industries to base hue ranges
const industryHueMap: Record<Industry, { min: number; max: number }> = {
  tech: { min: 200, max: 260 }, // Blue/purple
  finance: { min: 200, max: 240 }, // Blue
  healthcare: { min: 160, max: 200 }, // Cyan/blue
  food_beverage: { min: 0, max: 60 }, // Red/orange/yellow
  fashion: { min: 290, max: 350 }, // Purple/magenta
  education: { min: 180, max: 220 }, // Blue
  entertainment: { min: 280, max: 340 }, // Purple/magenta
  real_estate: { min: 100, max: 160 }, // Green/cyan
  nonprofit: { min: 150, max: 210 }, // Teal/blue
  other: { min: 0, max: 360 },
};

// Map vibe tags to color adjustments
const vibeChromaMap: Record<VibeTag, number> = {
  professional: 0.10,
  playful: 0.18,
  elegant: 0.08,
  bold: 0.22,
  minimal: 0.06,
  vibrant: 0.25,
  warm: 0.12,
  cool: 0.12,
  earthy: 0.10,
  technical: 0.15,
};

const vibeLightnessMap: Record<VibeTag, number> = {
  professional: 0.50,
  playful: 0.60,
  elegant: 0.45,
  bold: 0.55,
  minimal: 0.50,
  vibrant: 0.60,
  warm: 0.55,
  cool: 0.52,
  earthy: 0.48,
  technical: 0.50,
};

// Determine neutral tint from vibe tags
function determineNeutralTint(vibeTags: VibeTag[]): "warm" | "cool" | "neutral" {
  if (vibeTags.includes("warm") || vibeTags.includes("earthy")) return "warm";
  if (vibeTags.includes("cool") || vibeTags.includes("technical")) return "cool";
  return "neutral";
}

// Calculate average chroma from vibe tags
function calculateChroma(vibeTags: VibeTag[]): number {
  if (vibeTags.length === 0) return 0.12;
  const sum = vibeTags.reduce((acc, tag) => acc + vibeChromaMap[tag], 0);
  return sum / vibeTags.length;
}

// Calculate average lightness from vibe tags
function calculateLightness(vibeTags: VibeTag[]): number {
  if (vibeTags.length === 0) return 0.50;
  const sum = vibeTags.reduce((acc, tag) => acc + vibeLightnessMap[tag], 0);
  return sum / vibeTags.length;
}

// Determine color harmony based on distinctiveness
function determineHarmony(distinctiveness: DistinctivenessLevel): ColorHarmony {
  switch (distinctiveness) {
    case "appropriate":
      return "analogous";
    case "balanced":
      return "split_complementary";
    case "distinctive":
      return "triadic";
  }
}

// Generate hue based on industry and add variation
function generatePrimaryHue(industry: Industry, seed: number): number {
  const range = industryHueMap[industry];
  const base = range.min + (range.max - range.min) * seed;
  return base % 360;
}

// Generate secondary and accent hues based on harmony
function generateHarmonyHues(
  primaryHue: number,
  harmony: ColorHarmony
): { secondary?: number; accent?: number } {
  switch (harmony) {
    case "analogous":
      return {
        secondary: (primaryHue + 30) % 360,
        accent: (primaryHue + 60) % 360,
      };
    case "complementary":
      return {
        secondary: (primaryHue + 180) % 360,
      };
    case "split_complementary":
      return {
        secondary: (primaryHue + 150) % 360,
        accent: (primaryHue + 210) % 360,
      };
    case "triadic":
      return {
        secondary: (primaryHue + 120) % 360,
        accent: (primaryHue + 240) % 360,
      };
    case "monochromatic":
      return {};
  }
}

// Main strategy generator
export function generateColorStrategy(
  industry: Industry,
  vibeTags: VibeTag[],
  distinctiveness: DistinctivenessLevel,
  seed: number = 0.5 // 0-1 for variation
): ColorStrategy {
  const harmony = determineHarmony(distinctiveness);
  const primaryHue = generatePrimaryHue(industry, seed);
  const primaryChroma = calculateChroma(vibeTags);
  const primaryLightness = calculateLightness(vibeTags);
  const neutralTint = determineNeutralTint(vibeTags);

  const { secondary, accent } = generateHarmonyHues(primaryHue, harmony);

  return {
    harmony,
    primaryHue,
    primaryChroma,
    primaryLightness,
    secondaryHue: secondary,
    accentHue: accent,
    neutralTint,
  };
}

// Generate base OKLCH colors from strategy
export function strategyToBaseColors(strategy: ColorStrategy): {
  primary: OKLCHColor;
  secondary?: OKLCHColor;
  accent?: OKLCHColor;
} {
  const primary: OKLCHColor = {
    l: strategy.primaryLightness,
    c: strategy.primaryChroma,
    h: strategy.primaryHue,
  };

  const secondary = strategy.secondaryHue
    ? {
        l: strategy.primaryLightness * 0.95,
        c: strategy.primaryChroma * 0.85,
        h: strategy.secondaryHue,
      }
    : undefined;

  const accent = strategy.accentHue
    ? {
        l: strategy.primaryLightness * 1.1,
        c: strategy.primaryChroma * 1.2,
        h: strategy.accentHue,
      }
    : undefined;

  return { primary, secondary, accent };
}
