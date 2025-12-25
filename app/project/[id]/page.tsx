"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import type { SavedProject } from "@/lib/types";
import { getProject, deleteProject } from "@/lib/storage";
import { PaletteCard } from "@/components/PaletteCard";

export default function ProjectPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.id as string;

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

  const handleDelete = () => {
    if (!project) return;

    const confirmed = confirm(
      `Are you sure you want to delete "${project.brief.projectName}"?`
    );

    if (confirmed) {
      deleteProject(project.id);
      router.push("/");
    }
  };

  if (loading || !project) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-lg text-gray-600">Loading project...</div>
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
              <Link
                href="/"
                className="text-sm text-gray-500 hover:text-gray-700 mb-2 inline-block"
              >
                ← Back to Home
              </Link>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                {project.brief.projectName}
              </h1>
              <p className="text-gray-600">
                Created {new Date(project.createdAt).toLocaleDateString()} •
                Last updated {new Date(project.updatedAt).toLocaleDateString()}
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleDelete}
                className="px-4 py-2 border border-red-300 text-red-700 rounded-lg hover:bg-red-50 transition-colors"
              >
                Delete Project
              </button>
              <Link
                href="/new"
                className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
              >
                New Project
              </Link>
            </div>
          </div>

          {/* Project Details */}
          <div className="bg-white rounded-lg shadow-sm p-6 space-y-4">
            <div>
              <h2 className="text-sm font-semibold text-gray-700 mb-3">Project Details</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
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
                <div>
                  <span className="text-gray-500">Project ID:</span>
                  <p className="text-gray-900 font-mono text-xs">{project.id}</p>
                </div>
              </div>
            </div>

            {/* Conditional fields */}
            {(project.brief.needsDarkMode ||
              project.brief.printSubstrate ||
              project.brief.logoMaxColors) && (
              <div className="border-t pt-4">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">
                  Additional Options
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  {project.brief.needsDarkMode && (
                    <div>
                      <span className="text-gray-500">Dark Mode:</span>
                      <p className="text-gray-900 font-medium">Enabled</p>
                    </div>
                  )}
                  {project.brief.printSubstrate && (
                    <div>
                      <span className="text-gray-500">Print Substrate:</span>
                      <p className="text-gray-900 font-medium capitalize">
                        {project.brief.printSubstrate}
                      </p>
                    </div>
                  )}
                  {project.brief.logoMaxColors && (
                    <div>
                      <span className="text-gray-500">Logo Max Colors:</span>
                      <p className="text-gray-900 font-medium">
                        {project.brief.logoMaxColors}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Palettes */}
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Color Palettes</h2>
            <div className="space-y-8">
              <div>
                <div className="mb-3">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Appropriate
                  </span>
                </div>
                <PaletteCard palette={project.palettes.appropriate} />
              </div>

              <div>
                <div className="mb-3">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Balanced
                  </span>
                </div>
                <PaletteCard palette={project.palettes.balanced} />
              </div>

              <div>
                <div className="mb-3">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Distinctive
                  </span>
                </div>
                <PaletteCard palette={project.palettes.distinctive} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
