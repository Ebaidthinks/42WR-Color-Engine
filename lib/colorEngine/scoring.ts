// Palette scoring and optimization

import type { Palette, Brief } from "@/lib/types";
import { getContrastRatio } from "./oklch";

export interface PaletteScore {
  total: number;
  contrastScore: number;
  harmonyScore: number;
  distinctivenessScore: number;
  breakdown: string[];
}

export function scorePalette(palette: Palette, brief: Brief): PaletteScore {
  let total = 0;
  const breakdown: string[] = [];

  // Score contrast (if web_ui)
  let contrastScore = 0;
  if (palette.contrastReport && brief.deliverables.includes("web_ui")) {
    const passingPairs = palette.contrastReport.filter((p) => p.wcagAA).length;
    const totalPairs = palette.contrastReport.length;
    contrastScore = (passingPairs / totalPairs) * 30;
    total += contrastScore;
    breakdown.push(`Contrast: ${contrastScore.toFixed(1)}/30`);
  }

  // Score harmony (color relationships)
  const harmonyScore = scoreHarmony(palette);
  total += harmonyScore;
  breakdown.push(`Harmony: ${harmonyScore.toFixed(1)}/40`);

  // Score distinctiveness match
  const distinctivenessScore = scoreDistinctiveness(palette, brief);
  total += distinctivenessScore;
  breakdown.push(`Distinctiveness: ${distinctivenessScore.toFixed(1)}/30`);

  return {
    total,
    contrastScore,
    harmonyScore,
    distinctivenessScore,
    breakdown,
  };
}

function scoreHarmony(palette: Palette): number {
  let score = 40; // Start with perfect score

  // Check if scales are well-formed (simple check)
  if (!palette.primary) score -= 10;
  if (!palette.neutral) score -= 10;

  // For distinctive palettes, reward having accent colors
  if (palette.distinctiveness === "distinctive") {
    if (palette.accent) score += 5;
    if (palette.secondary) score += 5;
  }

  return Math.max(0, score);
}

function scoreDistinctiveness(palette: Palette, brief: Brief): number {
  let score = 30;

  // Check if palette matches expected distinctiveness
  const hasSecondary = !!palette.secondary;
  const hasAccent = !!palette.accent;

  switch (palette.distinctiveness) {
    case "appropriate":
      // Appropriate should be simpler
      if (hasAccent && hasSecondary) score -= 5;
      break;
    case "balanced":
      // Balanced should have some variety
      if (!hasSecondary && !hasAccent) score -= 10;
      break;
    case "distinctive":
      // Distinctive should have full palette
      if (!hasSecondary) score -= 5;
      if (!hasAccent) score -= 5;
      break;
  }

  return Math.max(0, score);
}

// Generate names and rationales for palettes
export function namePalette(
  palette: Palette,
  brief: Brief
): { name: string; rationale: string } {
  const names = generatePaletteNames(palette.distinctiveness, brief.industry);
  const name = names[Math.floor(Math.random() * names.length)];

  const rationale = generateRationale(palette, brief);

  return { name, rationale };
}

function generatePaletteNames(
  distinctiveness: "appropriate" | "balanced" | "distinctive",
  industry: import("@/lib/types").Industry
): string[] {
  const industryNames: Record<string, string[]> = {
    tech: ["Digital Horizon", "Code Stream", "Binary Blue", "Data Flow"],
    finance: ["Trust Blue", "Wealth Accent", "Stable Growth", "Capital Green"],
    healthcare: ["Care Blue", "Wellness Green", "Medical Mint", "Health Harmony"],
    food_beverage: ["Fresh Palette", "Taste Spectrum", "Flavor Fusion", "Culinary Canvas"],
    fashion: ["Runway Ready", "Style Statement", "Vogue Violet", "Trend Palette"],
    education: ["Knowledge Blue", "Learning Curve", "Academic Accent", "Scholar Spectrum"],
    entertainment: ["Show Stopper", "Stage Lights", "Creative Spark", "Entertainment Edge"],
    real_estate: ["Property Pride", "Home Harmony", "Estate Elegance", "Foundation Colors"],
    nonprofit: ["Mission Blue", "Purpose Palette", "Impact Colors", "Cause Canvas"],
    other: ["Professional Palette", "Brand Essence", "Color Foundation", "Visual Identity"],
  };

  const baseNames = industryNames[industry] || industryNames.other;

  if (distinctiveness === "distinctive") {
    return baseNames.map((n) => `Bold ${n}`);
  } else if (distinctiveness === "balanced") {
    return baseNames;
  } else {
    return baseNames.map((n) => `Classic ${n}`);
  }
}

function generateRationale(palette: Palette, brief: Brief): string {
  const vibeDescriptions: Record<string, string> = {
    professional: "professional and trustworthy",
    playful: "energetic and approachable",
    elegant: "sophisticated and refined",
    bold: "confident and impactful",
    minimal: "clean and focused",
    vibrant: "dynamic and engaging",
    warm: "welcoming and friendly",
    cool: "calm and reliable",
    earthy: "grounded and authentic",
    technical: "precise and modern",
  };

  const primaryVibe = brief.vibeTags[0];
  const vibeText = vibeDescriptions[primaryVibe] || "balanced and versatile";

  const rationales = [
    `This palette creates a ${vibeText} foundation for your ${brief.industry} brand. ` +
      `The color harmony is designed to ${palette.distinctiveness === "distinctive" ? "stand out" : "communicate clearly"} while maintaining ${brief.deliverables.includes("web_ui") ? "excellent readability" : "visual impact"}.`,

    `Built for ${brief.deliverables.join(", ")}, this ${palette.distinctiveness} palette combines ` +
      `${vibeText} tones with practical ${brief.deliverables.includes("web_ui") ? "UI requirements" : "brand applications"}. ` +
      `The color relationships are carefully balanced for ${brief.industry} contexts.`,

    `A ${vibeText} approach that aligns with ${brief.industry} industry standards. ` +
      `This palette offers ${palette.distinctiveness === "appropriate" ? "reliable and familiar" : palette.distinctiveness === "balanced" ? "balanced and flexible" : "bold and memorable"} color combinations ` +
      `suitable for ${brief.deliverables.join(", ")}.`,
  ];

  return rationales[Math.floor(Math.random() * rationales.length)];
}
