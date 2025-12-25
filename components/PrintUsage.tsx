import type { PrintUsageRatio } from "@/lib/types";

interface PrintUsageProps {
  usage: PrintUsageRatio[];
  warnings?: string[];
}

export function PrintUsage({ usage, warnings }: PrintUsageProps) {
  return (
    <div className="space-y-4">
      <h4 className="text-sm font-semibold text-gray-700">Print Usage Ratios</h4>

      {/* Usage ratios */}
      <div className="space-y-2">
        {usage.map((item, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-3">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded border border-gray-300"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-xs font-mono text-gray-900">{item.color}</span>
              </div>
              <span className="text-sm font-semibold text-gray-900">{item.percentage}%</span>
            </div>
            <p className="text-xs text-gray-600">{item.usage}</p>
          </div>
        ))}
      </div>

      {/* Warnings */}
      {warnings && warnings.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 space-y-1">
          <h5 className="text-xs font-semibold text-yellow-900">Print Warnings</h5>
          {warnings.map((warning, index) => (
            <p key={index} className="text-xs text-yellow-800">
              • {warning}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
