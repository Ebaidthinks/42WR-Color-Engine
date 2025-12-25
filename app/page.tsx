import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-2xl w-full text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-6xl font-bold text-gray-900">
            42WR Color Engine
          </h1>
          <p className="text-xl text-gray-600">
            Generate elite color palettes for professional brand work
          </p>
        </div>

        <div className="space-y-4">
          <p className="text-gray-700">
            Answer a short branding brief and receive three algorithmic,
            production-ready color palette options with scales, role tokens,
            contrast checks, and export formats.
          </p>
        </div>

        <div className="flex gap-4 justify-center pt-8">
          <Link
            href="/new"
            className="px-8 py-4 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition-colors"
          >
            Start New Project
          </Link>
        </div>

        <div className="pt-8 text-sm text-gray-500">
          <p>Supports: Web UI · Packaging/Print · Logo · Brand Style Guide</p>
        </div>
      </div>
    </div>
  );
}
