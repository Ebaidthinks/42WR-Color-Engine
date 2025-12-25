// Brand Style Guide preset strategy

import type { Brief, Palette } from "@/lib/types";
import { generateColorScale, generateNeutralScale, generateFunctionalScales } from "../scaleGenerator";
import type { ColorStrategy } from "../colorStrategy";
import { strategyToBaseColors } from "../colorStrategy";

export function generateBrandStyleGuidePalette(
  brief: Brief,
  strategy: ColorStrategy,
  distinctiveness: "appropriate" | "balanced" | "distinctive",
  paletteId: string
): Palette {
  const baseColors = strategyToBaseColors(strategy);

  // Generate full scales
  const primary = generateColorScale(baseColors.primary);
  const secondary = baseColors.secondary
    ? generateColorScale(baseColors.secondary)
    : undefined;
  const accent = baseColors.accent
    ? generateColorScale(baseColors.accent)
    : undefined;
  const neutral = generateNeutralScale(strategy.neutralTint);

  // Generate functional colors
  const functionalColors = generateFunctionalScales();

  // Generate usage rules
  const usageRules = generateUsageRules(distinctiveness);

  const now = new Date().toISOString();

  return {
    id: paletteId,
    name: "",
    rationale: "",
    distinctiveness,
    primary,
    secondary,
    accent,
    neutral,
    functionalColors,
    usageRules,
    createdAt: now,
    briefId: brief.id,
  };
}

function generateUsageRules(
  distinctiveness: "appropriate" | "balanced" | "distinctive"
): string[] {
  const baseRules = [
    "Use primary color for main brand elements and CTAs",
    "Reserve accent colors for highlights and important UI states",
    "Use neutral colors for text, backgrounds, and borders",
    "Maintain consistent color ratios: 60% neutral, 30% primary, 10% accent",
  ];

  if (distinctiveness === "appropriate") {
    return [
      ...baseRules,
      "Prefer subtle color combinations for professional appearance",
      "Use lighter tints for backgrounds and surfaces",
    ];
  } else if (distinctiveness === "balanced") {
    return [
      ...baseRules,
      "Balance boldness with readability",
      "Use secondary color to create visual hierarchy",
    ];
  } else {
    return [
      ...baseRules,
      "Embrace bold color contrasts for memorable brand presence",
      "Use full color palette to create dynamic compositions",
      "Ensure sufficient contrast for accessibility",
    ];
  }
}
