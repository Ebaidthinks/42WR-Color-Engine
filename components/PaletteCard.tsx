import type { Palette } from "@/lib/types";
import { ColorScale } from "./ColorScale";
import { RoleTokens } from "./RoleTokens";
import { ContrastReport } from "./ContrastReport";
import { PrintUsage } from "./PrintUsage";
import { LogoColors } from "./LogoColors";
import { exportAsCSS, exportAsTailwind, exportAsJSON, downloadFile } from "@/lib/export";

interface PaletteCardProps {
  palette: Palette;
  rank?: number;
}

export function PaletteCard({ palette, rank }: PaletteCardProps) {
  const handleExport = (format: "css" | "tailwind" | "json") => {
    let content = "";
    let filename = "";
    let mimeType = "";

    switch (format) {
      case "css":
        content = exportAsCSS(palette);
        filename = `${palette.name.toLowerCase().replace(/\s+/g, "-")}.css`;
        mimeType = "text/css";
        break;
      case "tailwind":
        content = exportAsTailwind(palette);
        filename = `${palette.name.toLowerCase().replace(/\s+/g, "-")}-tailwind.js`;
        mimeType = "application/javascript";
        break;
      case "json":
        content = exportAsJSON(palette);
        filename = `${palette.name.toLowerCase().replace(/\s+/g, "-")}-tokens.json`;
        mimeType = "application/json";
        break;
    }

    downloadFile(content, filename, mimeType);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          {rank && (
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
              Option {rank}
            </div>
          )}
          <h3 className="text-2xl font-bold text-gray-900">{palette.name}</h3>
          <p className="text-sm text-gray-600 mt-2 capitalize">
            {palette.distinctiveness} • {palette.id}
          </p>
        </div>
      </div>

      {/* Rationale */}
      <div className="bg-gray-50 rounded-lg p-4">
        <p className="text-sm text-gray-700 leading-relaxed">{palette.rationale}</p>
      </div>

      {/* Color Scales */}
      <div className="space-y-6">
        <ColorScale scale={palette.primary} name="primary" />
        {palette.secondary && <ColorScale scale={palette.secondary} name="secondary" />}
        {palette.accent && <ColorScale scale={palette.accent} name="accent" />}
        <ColorScale scale={palette.neutral} name="neutral" />
      </div>

      {/* Functional Colors (Brand Style Guide) */}
      {palette.functionalColors && (
        <div className="space-y-4 border-t pt-6">
          <h4 className="text-sm font-semibold text-gray-700">Functional Colors</h4>
          <div className="grid grid-cols-2 gap-4">
            <ColorScale scale={palette.functionalColors.success} name="success" />
            <ColorScale scale={palette.functionalColors.error} name="error" />
            <ColorScale scale={palette.functionalColors.warning} name="warning" />
            <ColorScale scale={palette.functionalColors.info} name="info" />
          </div>
        </div>
      )}

      {/* Web UI specific */}
      {palette.roles && (
        <div className="border-t pt-6">
          <RoleTokens roles={palette.roles} />
        </div>
      )}

      {palette.contrastReport && (
        <div className="border-t pt-6">
          <ContrastReport pairs={palette.contrastReport} />
        </div>
      )}

      {/* Print specific */}
      {palette.printUsage && (
        <div className="border-t pt-6">
          <PrintUsage usage={palette.printUsage} warnings={palette.printWarnings} />
        </div>
      )}

      {/* Logo specific */}
      {palette.logoColors && (
        <div className="border-t pt-6">
          <LogoColors logoColors={palette.logoColors} />
        </div>
      )}

      {/* Usage Rules (Brand Style Guide) */}
      {palette.usageRules && (
        <div className="border-t pt-6 space-y-3">
          <h4 className="text-sm font-semibold text-gray-700">Usage Guidelines</h4>
          <ul className="space-y-2">
            {palette.usageRules.map((rule, index) => (
              <li key={index} className="text-sm text-gray-600 flex gap-2">
                <span className="text-gray-400">•</span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Export Options */}
      <div className="border-t pt-6">
        <h4 className="text-sm font-semibold text-gray-700 mb-3">Export</h4>
        <div className="flex gap-2">
          <button
            onClick={() => handleExport("css")}
            className="px-4 py-2 bg-gray-100 text-gray-900 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors"
          >
            CSS Variables
          </button>
          <button
            onClick={() => handleExport("tailwind")}
            className="px-4 py-2 bg-gray-100 text-gray-900 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors"
          >
            Tailwind
          </button>
          <button
            onClick={() => handleExport("json")}
            className="px-4 py-2 bg-gray-100 text-gray-900 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors"
          >
            JSON Tokens
          </button>
        </div>
      </div>
    </div>
  );
}
