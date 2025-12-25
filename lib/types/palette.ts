// Palette output schema

export interface OKLCHColor {
  l: number; // lightness 0-1
  c: number; // chroma 0-0.4
  h: number; // hue 0-360
}

export interface ColorScale {
  50: string;  // hex
  100: string;
  200: string;
  300: string;
  400: string;
  500: string; // base color
  600: string;
  700: string;
  800: string;
  900: string;
}

export interface ColorRole {
  name: string;
  hex: string;
  usage: string;
}

export interface ContrastPair {
  fg: string; // hex
  bg: string; // hex
  ratio: number;
  wcagAA: boolean;
  wcagAAA: boolean;
}

export interface PrintUsageRatio {
  color: string; // hex
  percentage: number; // 0-100
  usage: string;
}

export interface LogoColorSet {
  primary: string; // hex
  secondary?: string; // hex (if 2-color)
  mono: string; // hex for monochrome version
  reverse: string; // hex for reverse (light bg) version
}

export interface Palette {
  id: string;
  name: string; // e.g., "Ocean Breeze"
  rationale: string; // Short explanation
  distinctiveness: "appropriate" | "balanced" | "distinctive";

  // Core scales
  primary: ColorScale;
  secondary?: ColorScale;
  accent?: ColorScale;
  neutral: ColorScale;

  // Conditional outputs based on preset

  // For web_ui
  roles?: ColorRole[];
  contrastReport?: ContrastPair[];
  darkMode?: {
    primary: ColorScale;
    secondary?: ColorScale;
    accent?: ColorScale;
    neutral: ColorScale;
    roles?: ColorRole[];
  };

  // For packaging_print
  printUsage?: PrintUsageRatio[];
  printWarnings?: string[];

  // For logo
  logoColors?: LogoColorSet;

  // For brand_style_guide
  functionalColors?: {
    success: ColorScale;
    warning: ColorScale;
    error: ColorScale;
    info: ColorScale;
  };
  usageRules?: string[];

  // Metadata
  createdAt: string;
  briefId: string;
}

export interface PaletteSet {
  appropriate: Palette;
  balanced: Palette;
  distinctive: Palette;
}

export interface SavedProject {
  id: string;
  brief: import("./brief").Brief;
  palettes: PaletteSet;
  createdAt: string;
  updatedAt: string;
}
