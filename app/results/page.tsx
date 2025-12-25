"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import type { SavedProject } from "@/lib/types";
import { getProject } from "@/lib/storage";
import { PaletteCard } from "@/components/PaletteCard";

function ResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const projectId = searchParams.get("project");

  const [project, setProject] = useState<SavedProject | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!projectId) {
      router.push("/");
      return;
    }

    const loadedProject = getProject(projectId);
    if (!loadedProject) {
      router.push("/");
      return;
    }

    setProject(loadedProject);
    setLoading(false);
  }, [projectId, router]);

  if (loading || !project) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-lg text-gray-600">Loading palettes...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                {project.brief.projectName}
              </h1>
              <p className="text-gray-600">
                Generated {new Date(project.createdAt).toLocaleDateString()} •{" "}
                {project.brief.industry} • {project.brief.deliverables.join(", ")}
              </p>
            </div>
            <div className="flex gap-3">
              <Link
                href={`/project/${project.id}`}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                View Project
              </Link>
              <Link
                href="/new"
                className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
              >
                New Project
              </Link>
            </div>
          </div>

          {/* Brief Summary */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-sm font-semibold text-gray-700 mb-3">Brief Summary</h2>
            <div className="grid grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-gray-500">Deliverables:</span>
                <p className="text-gray-900 font-medium capitalize">
                  {project.brief.deliverables.join(", ").replace(/_/g, " ")}
                </p>
              </div>
              <div>
                <span className="text-gray-500">Industry:</span>
                <p className="text-gray-900 font-medium capitalize">
                  {project.brief.industry.replace(/_/g, " ")}
                </p>
              </div>
              <div>
                <span className="text-gray-500">Vibe:</span>
                <p className="text-gray-900 font-medium capitalize">
                  {project.brief.vibeTags.join(", ")}
                </p>
              </div>
              {project.brief.needsDarkMode && (
                <div>
                  <span className="text-gray-500">Dark Mode:</span>
                  <p className="text-gray-900 font-medium">Yes</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Palette Options */}
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Your 3 Palette Options
            </h2>
            <div className="space-y-8">
              <PaletteCard palette={project.palettes.appropriate} rank={1} />
              <PaletteCard palette={project.palettes.balanced} rank={2} />
              <PaletteCard palette={project.palettes.distinctive} rank={3} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-lg text-gray-600">Loading palettes...</div>
        </div>
      </div>
    }>
      <ResultsContent />
    </Suspense>
  );
}
