// Web UI preset strategy

import type { Brief, Palette, ColorRole, ColorScale, OKLCHColor } from "@/lib/types";
import { generateColorScale, generateNeutralScale } from "../scaleGenerator";
import { generateContrastReport } from "../validation";
import { adjustLightness, adjustChroma } from "../oklch";
import type { ColorStrategy } from "../colorStrategy";
import { strategyToBaseColors } from "../colorStrategy";

export function generateWebUIPalette(
  brief: Brief,
  strategy: ColorStrategy,
  distinctiveness: "appropriate" | "balanced" | "distinctive",
  paletteId: string
): Palette {
  const baseColors = strategyToBaseColors(strategy);

  // Generate scales
  const primary = generateColorScale(baseColors.primary);
  const secondary = baseColors.secondary
    ? generateColorScale(baseColors.secondary)
    : undefined;
  const accent = baseColors.accent
    ? generateColorScale(baseColors.accent)
    : undefined;
  const neutral = generateNeutralScale(strategy.neutralTint);

  // Generate role tokens for web UI
  const roles: ColorRole[] = [
    {
      name: "text-primary",
      hex: neutral[900],
      usage: "Main text content",
    },
    {
      name: "text-secondary",
      hex: neutral[600],
      usage: "Secondary text, captions",
    },
    {
      name: "text-tertiary",
      hex: neutral[500],
      usage: "Placeholder text, disabled states",
    },
    {
      name: "bg-primary",
      hex: neutral[50],
      usage: "Main background",
    },
    {
      name: "bg-secondary",
      hex: neutral[100],
      usage: "Cards, panels",
    },
    {
      name: "border",
      hex: neutral[200],
      usage: "Borders, dividers",
    },
    {
      name: "brand-primary",
      hex: primary[500],
      usage: "Primary brand color, CTAs",
    },
    {
      name: "brand-hover",
      hex: primary[600],
      usage: "Hover states for primary",
    },
    {
      name: "brand-active",
      hex: primary[700],
      usage: "Active/pressed states",
    },
  ];

  if (accent) {
    roles.push({
      name: "accent",
      hex: accent[500],
      usage: "Highlights, notifications",
    });
  }

  // Generate contrast report
  const contrastReport = generateContrastReport(primary, neutral);

  // Generate dark mode if requested
  let darkMode: Palette["darkMode"] = undefined;

  if (brief.needsDarkMode) {
    darkMode = generateDarkMode(baseColors, strategy);
  }

  const now = new Date().toISOString();

  return {
    id: paletteId,
    name: "", // Will be set by naming function
    rationale: "", // Will be set by naming function
    distinctiveness,
    primary,
    secondary,
    accent,
    neutral,
    roles,
    contrastReport,
    darkMode,
    createdAt: now,
    briefId: brief.id,
  };
}

function generateDarkMode(
  baseColors: { primary: OKLCHColor; secondary?: OKLCHColor; accent?: OKLCHColor },
  strategy: ColorStrategy
): NonNullable<Palette["darkMode"]> {
  // Adjust colors for dark mode
  const darkPrimary = adjustLightness(baseColors.primary, 0.1);
  const darkSecondary = baseColors.secondary
    ? adjustLightness(baseColors.secondary, 0.1)
    : undefined;
  const darkAccent = baseColors.accent
    ? adjustLightness(baseColors.accent, 0.1)
    : undefined;

  // Generate dark neutral scale (inverted)
  const darkNeutral: ColorScale = {
    50: "#0a0a0a",
    100: "#1a1a1a",
    200: "#2a2a2a",
    300: "#3a3a3a",
    400: "#5a5a5a",
    500: "#7a7a7a",
    600: "#9a9a9a",
    700: "#bababa",
    800: "#dadada",
    900: "#fafafa",
  };

  const darkRoles: ColorRole[] = [
    {
      name: "text-primary",
      hex: darkNeutral[900],
      usage: "Main text content",
    },
    {
      name: "text-secondary",
      hex: darkNeutral[700],
      usage: "Secondary text, captions",
    },
    {
      name: "text-tertiary",
      hex: darkNeutral[600],
      usage: "Placeholder text, disabled states",
    },
    {
      name: "bg-primary",
      hex: darkNeutral[50],
      usage: "Main background",
    },
    {
      name: "bg-secondary",
      hex: darkNeutral[100],
      usage: "Cards, panels",
    },
    {
      name: "border",
      hex: darkNeutral[200],
      usage: "Borders, dividers",
    },
    {
      name: "brand-primary",
      hex: generateColorScale(darkPrimary)[500],
      usage: "Primary brand color, CTAs",
    },
  ];

  return {
    primary: generateColorScale(darkPrimary),
    secondary: darkSecondary ? generateColorScale(darkSecondary) : undefined,
    accent: darkAccent ? generateColorScale(darkAccent) : undefined,
    neutral: darkNeutral,
    roles: darkRoles,
  };
}
