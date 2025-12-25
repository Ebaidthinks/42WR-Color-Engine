import type { LogoColorSet } from "@/lib/types";

interface LogoColorsProps {
  logoColors: LogoColorSet;
}

export function LogoColors({ logoColors }: LogoColorsProps) {
  return (
    <div className="space-y-4">
      <h4 className="text-sm font-semibold text-gray-700">Logo Color Modes</h4>

      <div className="grid grid-cols-2 gap-4">
        {/* Full Color */}
        <div className="border border-gray-200 rounded-lg p-4 space-y-3">
          <h5 className="text-xs font-semibold text-gray-600">Full Color</h5>
          <div className="flex gap-2">
            <div
              className="w-16 h-16 rounded border border-gray-300"
              style={{ backgroundColor: logoColors.primary }}
            />
            {logoColors.secondary && (
              <div
                className="w-16 h-16 rounded border border-gray-300"
                style={{ backgroundColor: logoColors.secondary }}
              />
            )}
          </div>
          <div className="space-y-1 text-xs">
            <p className="font-mono text-gray-700">Primary: {logoColors.primary}</p>
            {logoColors.secondary && (
              <p className="font-mono text-gray-700">Secondary: {logoColors.secondary}</p>
            )}
          </div>
        </div>

        {/* Monochrome */}
        <div className="border border-gray-200 rounded-lg p-4 space-y-3">
          <h5 className="text-xs font-semibold text-gray-600">Monochrome</h5>
          <div className="flex gap-2">
            <div
              className="w-16 h-16 rounded border border-gray-300"
              style={{ backgroundColor: logoColors.mono }}
            />
          </div>
          <div className="space-y-1 text-xs">
            <p className="font-mono text-gray-700">Mono: {logoColors.mono}</p>
          </div>
        </div>

        {/* Reverse */}
        <div className="border border-gray-200 rounded-lg p-4 space-y-3 bg-gray-900">
          <h5 className="text-xs font-semibold text-gray-300">Reverse (Dark BG)</h5>
          <div className="flex gap-2">
            <div
              className="w-16 h-16 rounded border border-gray-600"
              style={{ backgroundColor: logoColors.reverse }}
            />
          </div>
          <div className="space-y-1 text-xs">
            <p className="font-mono text-gray-300">Reverse: {logoColors.reverse}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
