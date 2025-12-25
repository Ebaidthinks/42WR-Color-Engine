# 42WR Color Engine

An algorithmic color palette generation tool that produces production-ready color systems for professional brand work.

## Features

- **Algorithmic Generation**: Uses OKLCH color space for perceptually uniform palettes
- **Multiple Presets**: Supports Web UI, Packaging/Print, Logo, and Brand Style Guide deliverables
- **3 Palette Options**: Every run produces Appropriate, Balanced, and Distinctive variants
- **Complete Color Systems**:
  - Full scales (50-900) for primary, secondary, accent, and neutral colors
  - Role tokens for semantic color usage
  - WCAG contrast validation for accessibility
  - Print-specific guidance and warnings
  - Logo color modes (full color, monochrome, reverse)
- **Multiple Export Formats**:
  - CSS Variables
  - Tailwind theme extension
  - JSON design tokens
- **Local Persistence**: Projects saved to browser localStorage

## Tech Stack

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **colorjs.io** for OKLCH color math and conversions
- **nanoid** for unique ID generation

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Usage

1. **Create a New Project** (`/new`)
   - Enter project name
   - Select deliverable types (Web UI, Print, Logo, etc.)
   - Choose industry
   - Select vibe tags
   - Configure deliverable-specific options

2. **Review Generated Palettes** (`/results`)
   - View 3 algorithmic palette options
   - Inspect color scales, role tokens, and contrast reports
   - Export in your preferred format

3. **Manage Projects** (`/project/[id]`)
   - View saved project details
   - Access all palette information
   - Delete projects when done

## Architecture

```
/app                      # Next.js app router pages
  /new                   # Brief form
  /results               # Generated palettes
  /project/[id]          # Saved project view

/lib
  /colorEngine           # Core palette generation
    /presets             # Deliverable-specific strategies
    oklch.ts            # OKLCH color math utilities
    scaleGenerator.ts   # Color scale generation
    colorStrategy.ts    # Color harmony strategies
    validation.ts       # WCAG & print validation
    scoring.ts          # Palette scoring & naming
    generator.ts        # Main orchestration
  /types                # TypeScript schemas
  storage.ts            # localStorage persistence
  export.ts             # Export functionality

/components             # React components
  ColorScale.tsx        # Color scale display
  RoleTokens.tsx        # Role token display
  ContrastReport.tsx    # WCAG contrast report
  PrintUsage.tsx        # Print usage ratios
  LogoColors.tsx        # Logo color modes
  PaletteCard.tsx       # Complete palette view
```

## Color Generation Algorithm

1. **Strategy Selection**: Choose color harmony based on distinctiveness level
   - Appropriate: Analogous colors
   - Balanced: Split-complementary
   - Distinctive: Triadic

2. **Base Color Generation**:
   - Determine hue from industry + vibe
   - Calculate chroma and lightness from vibe tags
   - Generate neutral tint (warm/cool/neutral)

3. **Scale Creation**:
   - Generate 50-900 lightness scales in OKLCH
   - Apply chroma adjustments at extremes
   - Clamp to sRGB gamut

4. **Validation & Optimization**:
   - Check WCAG contrast ratios
   - Validate color relationships
   - Generate warnings for edge cases

5. **Naming & Scoring**:
   - Generate contextual names
   - Score based on contrast, harmony, and distinctiveness
   - Create rationale text

## Deliverable Presets

### Web UI
- Light mode palette with role tokens
- Optional dark mode
- WCAG AA/AAA contrast validation
- Semantic color roles (text, background, border, brand)

### Packaging/Print
- Hero, support, and accent colors
- Print usage ratios
- Substrate-specific adjustments (white, kraft, black, metallic)
- Low-contrast warnings

### Logo
- 1-2 color options
- Monochrome version
- Reverse (light background) version
- Color differentiation validation

### Brand Style Guide
- Complete brand palette
- Functional colors (success, warning, error, info)
- Usage guidelines
- Full scale system

## Export Formats

### CSS Variables
```css
:root {
  --primary-500: #3b82f6;
  --text-primary: #1f2937;
  /* ... */
}
```

### Tailwind Theme
```js
colors: {
  primary: {
    500: '#3b82f6',
    // ...
  }
}
```

### JSON Tokens
```json
{
  "colors": {
    "primary": {
      "500": "#3b82f6"
    }
  }
}
```

## License

MIT

## Author

42WR
