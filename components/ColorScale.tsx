import type { ColorScale as ColorScaleType } from "@/lib/types";

interface ColorScaleProps {
  scale: ColorScaleType;
  name: string;
}

export function ColorScale({ scale, name }: ColorScaleProps) {
  const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] as const;

  return (
    <div className="space-y-2">
      <h4 className="text-sm font-semibold text-gray-700 capitalize">{name}</h4>
      <div className="grid grid-cols-10 gap-1">
        {steps.map((step) => (
          <div key={step} className="space-y-1">
            <div
              className="h-16 rounded-lg border border-gray-200 shadow-sm"
              style={{ backgroundColor: scale[step] }}
              title={`${name}-${step}: ${scale[step]}`}
            />
            <div className="text-xs text-center text-gray-500">{step}</div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-10 gap-1 text-xs">
        {steps.map((step) => (
          <div key={step} className="text-center font-mono text-gray-400 truncate">
            {scale[step]}
          </div>
        ))}
      </div>
    </div>
  );
}
