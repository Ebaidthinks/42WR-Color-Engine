// Color validation and WCAG contrast checking

import type { ColorScale, ContrastPair } from "@/lib/types";
import { getContrastRatio } from "./oklch";

// WCAG AA requires 4.5:1 for normal text, 3:1 for large text
// WCAG AAA requires 7:1 for normal text, 4.5:1 for large text

export function checkWCAGAA(ratio: number, isLargeText: boolean = false): boolean {
  return isLargeText ? ratio >= 3.0 : ratio >= 4.5;
}

export function checkWCAGAAA(ratio: number, isLargeText: boolean = false): boolean {
  return isLargeText ? ratio >= 4.5 : ratio >= 7.0;
}

export function generateContrastReport(
  primary: ColorScale,
  neutral: ColorScale
): ContrastPair[] {
  const pairs: ContrastPair[] = [];

  // Test key text combinations
  const textColors = [neutral[900], neutral[800], neutral[700]];
  const bgColors = [neutral[50], neutral[100], primary[500], primary[600]];

  for (const fg of textColors) {
    for (const bg of bgColors) {
      const ratio = getContrastRatio(fg, bg);
      pairs.push({
        fg,
        bg,
        ratio,
        wcagAA: checkWCAGAA(ratio),
        wcagAAA: checkWCAGAAA(ratio),
      });
    }
  }

  // Sort by ratio descending
  return pairs.sort((a, b) => b.ratio - a.ratio);
}

export function validateColorScale(scale: ColorScale): {
  valid: boolean;
  issues: string[];
} {
  const issues: string[] = [];

  // Check that colors progress from light to dark
  const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] as const;

  // Basic validation that all keys exist
  for (const step of steps) {
    if (!scale[step]) {
      issues.push(`Missing color at step ${step}`);
    }
  }

  return {
    valid: issues.length === 0,
    issues,
  };
}

export function validatePalettePrintContrast(
  heroColor: string,
  textColor: string
): {
  safe: boolean;
  warning?: string;
} {
  const ratio = getContrastRatio(textColor, heroColor);

  if (ratio < 3.0) {
    return {
      safe: false,
      warning: `Low contrast (${ratio.toFixed(2)}:1). Text may not be readable on this background in print.`,
    };
  }

  if (ratio < 4.5) {
    return {
      safe: true,
      warning: `Moderate contrast (${ratio.toFixed(2)}:1). Use larger text sizes.`,
    };
  }

  return { safe: true };
}

// Validate that logo colors have sufficient differentiation
export function validateLogoColors(
  primary: string,
  secondary?: string
): {
  valid: boolean;
  issues: string[];
} {
  const issues: string[] = [];

  if (secondary) {
    const contrast = getContrastRatio(primary, secondary);
    if (contrast < 1.5) {
      issues.push("Primary and secondary colors are too similar. Increase differentiation.");
    }
  }

  return {
    valid: issues.length === 0,
    issues,
  };
}

// Check if a color is extreme (too bright or too dark)
export function isExtremeColor(hex: string): boolean {
  const ratio = getContrastRatio(hex, "#ffffff");
  return ratio < 1.2 || ratio > 20;
}
