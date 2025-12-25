// Brief input schema

export type DeliverableType =
  | "web_ui"
  | "packaging_print"
  | "logo"
  | "brand_style_guide";

export type VibeTag =
  | "professional"
  | "playful"
  | "elegant"
  | "bold"
  | "minimal"
  | "vibrant"
  | "warm"
  | "cool"
  | "earthy"
  | "technical";

export type Industry =
  | "tech"
  | "finance"
  | "healthcare"
  | "food_beverage"
  | "fashion"
  | "education"
  | "entertainment"
  | "real_estate"
  | "nonprofit"
  | "other";

export type DistinctivenessLevel = "appropriate" | "balanced" | "distinctive";

export interface Brief {
  // Core questions
  projectName: string;
  deliverables: DeliverableType[];
  industry: Industry;
  vibeTags: VibeTag[];
  distinctiveness?: DistinctivenessLevel; // Optional, we generate all 3

  // Conditional fields based on deliverables

  // For web_ui
  needsDarkMode?: boolean;

  // For packaging_print
  printSubstrate?: "white" | "kraft" | "black" | "metallic";

  // For logo
  logoMaxColors?: 1 | 2;

  // Additional context
  brandKeywords?: string[];
  avoidColors?: string[]; // e.g., ["red", "blue"]

  // Metadata
  createdAt: string;
  id: string;
}

export interface BriefFormData extends Omit<Brief, "id" | "createdAt"> {}
