import type { ColorRole } from "@/lib/types";

interface RoleTokensProps {
  roles: ColorRole[];
}

export function RoleTokens({ roles }: RoleTokensProps) {
  return (
    <div className="space-y-3">
      <h4 className="text-sm font-semibold text-gray-700">Role Tokens</h4>
      <div className="grid grid-cols-3 gap-3">
        {roles.map((role) => (
          <div key={role.name} className="border border-gray-200 rounded-lg p-3 space-y-2">
            <div className="flex items-center gap-2">
              <div
                className="w-6 h-6 rounded border border-gray-300"
                style={{ backgroundColor: role.hex }}
              />
              <span className="text-xs font-mono text-gray-900">{role.name}</span>
            </div>
            <p className="text-xs text-gray-500">{role.usage}</p>
            <p className="text-xs font-mono text-gray-400">{role.hex}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
