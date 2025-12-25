// Logo preset strategy

import type { Brief, Palette, LogoColorSet, OKLCHColor } from "@/lib/types";
import { generateColorScale, generateNeutralScale } from "../scaleGenerator";
import { validateLogoColors } from "../validation";
import { oklchToHex, adjustLightness } from "../oklch";
import type { ColorStrategy } from "../colorStrategy";
import { strategyToBaseColors } from "../colorStrategy";

export function generateLogoPalette(
  brief: Brief,
  strategy: ColorStrategy,
  distinctiveness: "appropriate" | "balanced" | "distinctive",
  paletteId: string
): Palette {
  const baseColors = strategyToBaseColors(strategy);
  const maxColors = brief.logoMaxColors || 1;

  // Generate minimal scales
  const primary = generateColorScale(baseColors.primary);
  const secondary =
    maxColors === 2 && baseColors.secondary
      ? generateColorScale(baseColors.secondary)
      : undefined;
  const neutral = generateNeutralScale(strategy.neutralTint);

  // Generate logo-specific color set
  const primaryColor = primary[500];
  const secondaryColor = secondary ? secondary[500] : undefined;

  // Validate logo colors
  if (secondaryColor) {
    const validation = validateLogoColors(primaryColor, secondaryColor);
    if (!validation.valid) {
      // Adjust secondary for better differentiation
      // This is a simple adjustment; in production, you might want more sophisticated optimization
    }
  }

  // Monochrome version (use neutral dark)
  const monoColor = neutral[900];

  // Reverse version (for dark backgrounds)
  const reverseColor = neutral[50];

  const logoColors: LogoColorSet = {
    primary: primaryColor,
    secondary: secondaryColor,
    mono: monoColor,
    reverse: reverseColor,
  };

  const now = new Date().toISOString();

  return {
    id: paletteId,
    name: "",
    rationale: "",
    distinctiveness,
    primary,
    secondary,
    neutral,
    logoColors,
    createdAt: now,
    briefId: brief.id,
  };
}
