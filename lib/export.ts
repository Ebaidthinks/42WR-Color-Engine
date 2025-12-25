// Export functionality for palettes

import type { Palette, ColorScale } from "./types";

export function exportAsCSS(palette: Palette): string {
  let css = `:root {\n`;

  // Primary scale
  css += `  /* Primary */\n`;
  css += scaleToCSS("primary", palette.primary);

  // Secondary scale
  if (palette.secondary) {
    css += `\n  /* Secondary */\n`;
    css += scaleToCSS("secondary", palette.secondary);
  }

  // Accent scale
  if (palette.accent) {
    css += `\n  /* Accent */\n`;
    css += scaleToCSS("accent", palette.accent);
  }

  // Neutral scale
  css += `\n  /* Neutral */\n`;
  css += scaleToCSS("neutral", palette.neutral);

  // Functional colors
  if (palette.functionalColors) {
    css += `\n  /* Functional Colors */\n`;
    css += scaleToCSS("success", palette.functionalColors.success);
    css += scaleToCSS("warning", palette.functionalColors.warning);
    css += scaleToCSS("error", palette.functionalColors.error);
    css += scaleToCSS("info", palette.functionalColors.info);
  }

  // Role tokens
  if (palette.roles) {
    css += `\n  /* Role Tokens */\n`;
    palette.roles.forEach((role) => {
      css += `  --${role.name}: ${role.hex};\n`;
    });
  }

  css += `}\n`;

  return css;
}

function scaleToCSS(name: string, scale: ColorScale): string {
  let css = "";
  const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] as const;

  steps.forEach((step) => {
    css += `  --${name}-${step}: ${scale[step]};\n`;
  });

  return css;
}

export function exportAsTailwind(palette: Palette): string {
  const config: any = {
    colors: {},
  };

  // Primary scale
  config.colors.primary = scaleToObject(palette.primary);

  // Secondary scale
  if (palette.secondary) {
    config.colors.secondary = scaleToObject(palette.secondary);
  }

  // Accent scale
  if (palette.accent) {
    config.colors.accent = scaleToObject(palette.accent);
  }

  // Neutral scale
  config.colors.neutral = scaleToObject(palette.neutral);

  // Functional colors
  if (palette.functionalColors) {
    config.colors.success = scaleToObject(palette.functionalColors.success);
    config.colors.warning = scaleToObject(palette.functionalColors.warning);
    config.colors.error = scaleToObject(palette.functionalColors.error);
    config.colors.info = scaleToObject(palette.functionalColors.info);
  }

  const js = `// Add to tailwind.config.ts theme.extend
export default {
  theme: {
    extend: {
      colors: ${JSON.stringify(config.colors, null, 8)}
    }
  }
}`;

  return js;
}

function scaleToObject(scale: ColorScale): Record<string, string> {
  return {
    50: scale[50],
    100: scale[100],
    200: scale[200],
    300: scale[300],
    400: scale[400],
    500: scale[500],
    600: scale[600],
    700: scale[700],
    800: scale[800],
    900: scale[900],
  };
}

export function exportAsJSON(palette: Palette): string {
  const tokens: any = {
    $schema: "https://tr.designtokens.org/format/",
    name: palette.name,
    colors: {
      primary: scaleToObject(palette.primary),
      neutral: scaleToObject(palette.neutral),
    },
  };

  if (palette.secondary) {
    tokens.colors.secondary = scaleToObject(palette.secondary);
  }

  if (palette.accent) {
    tokens.colors.accent = scaleToObject(palette.accent);
  }

  if (palette.functionalColors) {
    tokens.colors.functional = {
      success: scaleToObject(palette.functionalColors.success),
      warning: scaleToObject(palette.functionalColors.warning),
      error: scaleToObject(palette.functionalColors.error),
      info: scaleToObject(palette.functionalColors.info),
    };
  }

  if (palette.roles) {
    tokens.semantic = {};
    palette.roles.forEach((role) => {
      tokens.semantic[role.name] = {
        value: role.hex,
        description: role.usage,
      };
    });
  }

  return JSON.stringify(tokens, null, 2);
}

export function downloadFile(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
