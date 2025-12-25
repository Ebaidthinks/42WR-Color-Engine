import type { ContrastPair } from "@/lib/types";

interface ContrastReportProps {
  pairs: ContrastPair[];
}

export function ContrastReport({ pairs }: ContrastReportProps) {
  // Show top 6 passing pairs
  const topPairs = pairs.filter((p) => p.wcagAA).slice(0, 6);

  return (
    <div className="space-y-3">
      <h4 className="text-sm font-semibold text-gray-700">Contrast Report (WCAG)</h4>
      <div className="space-y-2">
        {topPairs.map((pair, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
          >
            <div className="flex items-center gap-3">
              <div className="flex">
                <div
                  className="w-8 h-8 rounded-l border border-gray-300"
                  style={{ backgroundColor: pair.bg }}
                />
                <div
                  className="w-8 h-8 rounded-r border border-gray-300"
                  style={{ backgroundColor: pair.fg }}
                />
              </div>
              <div className="text-xs space-y-1">
                <div className="font-mono text-gray-600">
                  Text: {pair.fg} / BG: {pair.bg}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-sm font-semibold text-gray-900">
                  {pair.ratio.toFixed(2)}:1
                </div>
                <div className="text-xs text-gray-500">
                  {pair.wcagAAA ? "AAA" : pair.wcagAA ? "AA" : "Fail"}
                </div>
              </div>
              {pair.wcagAA && (
                <div className="w-2 h-2 rounded-full bg-green-500" />
              )}
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-gray-500">
        Showing top {topPairs.length} passing combinations. AA requires 4.5:1 for normal text.
      </p>
    </div>
  );
}
