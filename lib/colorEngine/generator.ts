// Main palette generator - orchestrates everything

import { nanoid } from "nanoid";
import type { Brief, PaletteSet, Palette } from "@/lib/types";
import { generateColorStrategy } from "./colorStrategy";
import { generateWebUIPalette } from "./presets/webUI";
import { generatePackagingPrintPalette } from "./presets/packagingPrint";
import { generateLogoPalette } from "./presets/logo";
import { generateBrandStyleGuidePalette } from "./presets/brandStyleGuide";
import { scorePalette, namePalette } from "./scoring";

export function generatePalettes(brief: Brief): PaletteSet {
  const primaryDeliverable = brief.deliverables[0];

  // Generate strategies for each distinctiveness level
  const appropriateStrategy = generateColorStrategy(
    brief.industry,
    brief.vibeTags,
    "appropriate",
    0.3
  );

  const balancedStrategy = generateColorStrategy(
    brief.industry,
    brief.vibeTags,
    "balanced",
    0.5
  );

  const distinctiveStrategy = generateColorStrategy(
    brief.industry,
    brief.vibeTags,
    "distinctive",
    0.7
  );

  // Generate palettes based on primary deliverable
  const appropriate = generatePaletteForDeliverable(
    brief,
    primaryDeliverable,
    appropriateStrategy,
    "appropriate"
  );

  const balanced = generatePaletteForDeliverable(
    brief,
    primaryDeliverable,
    balancedStrategy,
    "balanced"
  );

  const distinctive = generatePaletteForDeliverable(
    brief,
    primaryDeliverable,
    distinctiveStrategy,
    "distinctive"
  );

  // Name and score palettes
  const appropriateNamed = namePaletteWithScore(appropriate, brief);
  const balancedNamed = namePaletteWithScore(balanced, brief);
  const distinctiveNamed = namePaletteWithScore(distinctive, brief);

  return {
    appropriate: appropriateNamed,
    balanced: balancedNamed,
    distinctive: distinctiveNamed,
  };
}

function generatePaletteForDeliverable(
  brief: Brief,
  deliverable: import("@/lib/types").DeliverableType,
  strategy: import("./colorStrategy").ColorStrategy,
  distinctiveness: "appropriate" | "balanced" | "distinctive"
): Palette {
  const paletteId = nanoid();

  switch (deliverable) {
    case "web_ui":
      return generateWebUIPalette(brief, strategy, distinctiveness, paletteId);
    case "packaging_print":
      return generatePackagingPrintPalette(brief, strategy, distinctiveness, paletteId);
    case "logo":
      return generateLogoPalette(brief, strategy, distinctiveness, paletteId);
    case "brand_style_guide":
      return generateBrandStyleGuidePalette(brief, strategy, distinctiveness, paletteId);
  }
}

function namePaletteWithScore(palette: Palette, brief: Brief): Palette {
  const { name, rationale } = namePalette(palette, brief);
  const score = scorePalette(palette, brief);

  // Add score to rationale (for internal use)
  const enhancedRationale = `${rationale} (Score: ${score.total.toFixed(1)}/100)`;

  return {
    ...palette,
    name,
    rationale: enhancedRationale,
  };
}
