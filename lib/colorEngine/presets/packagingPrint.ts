// Packaging/Print preset strategy

import type { Brief, Palette, PrintUsageRatio } from "@/lib/types";
import { generateColorScale, generateNeutralScale } from "../scaleGenerator";
import { validatePalettePrintContrast } from "../validation";
import type { ColorStrategy } from "../colorStrategy";
import { strategyToBaseColors } from "../colorStrategy";

export function generatePackagingPrintPalette(
  brief: Brief,
  strategy: ColorStrategy,
  distinctiveness: "appropriate" | "balanced" | "distinctive",
  paletteId: string
): Palette {
  const baseColors = strategyToBaseColors(strategy);

  // Generate scales
  const primary = generateColorScale(baseColors.primary); // Hero color
  const secondary = baseColors.secondary
    ? generateColorScale(baseColors.secondary)
    : undefined; // Support color
  const accent = baseColors.accent
    ? generateColorScale(baseColors.accent)
    : undefined; // Accent color
  const neutral = generateNeutralScale(strategy.neutralTint);

  // Adjust for print substrate
  const substrate = brief.printSubstrate || "white";
  const adjustedNeutral = adjustForSubstrate(neutral, substrate);

  // Generate usage ratios
  const printUsage: PrintUsageRatio[] = [
    {
      color: primary[500],
      percentage: 40,
      usage: "Hero/primary brand color",
    },
    {
      color: secondary ? secondary[500] : neutral[700],
      percentage: 30,
      usage: "Supporting elements",
    },
    {
      color: accent ? accent[500] : primary[300],
      percentage: 15,
      usage: "Accent highlights",
    },
    {
      color: adjustedNeutral[900],
      percentage: 15,
      usage: "Text and fine details",
    },
  ];

  // Generate print warnings
  const printWarnings: string[] = [];

  // Check contrast for text on hero color
  const heroTextCheck = validatePalettePrintContrast(primary[500], adjustedNeutral[900]);
  if (heroTextCheck.warning) {
    printWarnings.push(`Hero color: ${heroTextCheck.warning}`);
  }

  // Check substrate compatibility
  if (substrate === "kraft") {
    printWarnings.push(
      "Kraft substrate: Light colors may not show well. Prefer darker tones and high contrast."
    );
  } else if (substrate === "black") {
    printWarnings.push(
      "Black substrate: Use lighter tones for visibility. Metallic or white ink recommended for text."
    );
  } else if (substrate === "metallic") {
    printWarnings.push(
      "Metallic substrate: Test color reproduction. Colors may appear different on reflective surface."
    );
  }

  const now = new Date().toISOString();

  return {
    id: paletteId,
    name: "",
    rationale: "",
    distinctiveness,
    primary,
    secondary,
    accent,
    neutral: adjustedNeutral,
    printUsage,
    printWarnings,
    createdAt: now,
    briefId: brief.id,
  };
}

function adjustForSubstrate(
  neutral: import("@/lib/types").ColorScale,
  substrate: "white" | "kraft" | "black" | "metallic"
): import("@/lib/types").ColorScale {
  // For non-white substrates, adjust neutral scale
  switch (substrate) {
    case "kraft":
      // Kraft is brownish, so neutrals should be darker for visibility
      return {
        ...neutral,
        50: "#8b7355",
        100: "#765e47",
        200: "#5c4a38",
      };
    case "black":
      // Invert neutrals for black substrate
      return {
        50: neutral[900],
        100: neutral[800],
        200: neutral[700],
        300: neutral[600],
        400: neutral[500],
        500: neutral[400],
        600: neutral[300],
        700: neutral[200],
        800: neutral[100],
        900: neutral[50],
      };
    case "metallic":
      // Metallic needs high contrast
      return neutral;
    default:
      return neutral;
  }
}
