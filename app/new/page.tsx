"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { nanoid } from "nanoid";
import type { BriefFormData, DeliverableType, VibeTag, Industry } from "@/lib/types";
import { generatePalettes } from "@/lib/colorEngine";
import { saveProject } from "@/lib/storage";

const deliverables: { value: DeliverableType; label: string }[] = [
  { value: "web_ui", label: "Web UI" },
  { value: "packaging_print", label: "Packaging/Print" },
  { value: "logo", label: "Logo" },
  { value: "brand_style_guide", label: "Brand Style Guide" },
];

const vibeTags: { value: VibeTag; label: string }[] = [
  { value: "professional", label: "Professional" },
  { value: "playful", label: "Playful" },
  { value: "elegant", label: "Elegant" },
  { value: "bold", label: "Bold" },
  { value: "minimal", label: "Minimal" },
  { value: "vibrant", label: "Vibrant" },
  { value: "warm", label: "Warm" },
  { value: "cool", label: "Cool" },
  { value: "earthy", label: "Earthy" },
  { value: "technical", label: "Technical" },
];

const industries: { value: Industry; label: string }[] = [
  { value: "tech", label: "Technology" },
  { value: "finance", label: "Finance" },
  { value: "healthcare", label: "Healthcare" },
  { value: "food_beverage", label: "Food & Beverage" },
  { value: "fashion", label: "Fashion" },
  { value: "education", label: "Education" },
  { value: "entertainment", label: "Entertainment" },
  { value: "real_estate", label: "Real Estate" },
  { value: "nonprofit", label: "Non-profit" },
  { value: "other", label: "Other" },
];

export default function NewProjectPage() {
  const router = useRouter();
  const [isGenerating, setIsGenerating] = useState(false);

  const [formData, setFormData] = useState<BriefFormData>({
    projectName: "",
    deliverables: [],
    industry: "other",
    vibeTags: [],
    needsDarkMode: false,
    printSubstrate: "white",
    logoMaxColors: 1,
    brandKeywords: [],
    avoidColors: [],
  });

  const handleDeliverablesChange = (deliverable: DeliverableType) => {
    setFormData((prev) => {
      const selected = prev.deliverables.includes(deliverable);
      return {
        ...prev,
        deliverables: selected
          ? prev.deliverables.filter((d) => d !== deliverable)
          : [...prev.deliverables, deliverable],
      };
    });
  };

  const handleVibeTagsChange = (tag: VibeTag) => {
    setFormData((prev) => {
      const selected = prev.vibeTags.includes(tag);
      return {
        ...prev,
        vibeTags: selected
          ? prev.vibeTags.filter((t) => t !== tag)
          : [...prev.vibeTags, tag],
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);

    try {
      // Create brief
      const brief = {
        ...formData,
        id: nanoid(),
        createdAt: new Date().toISOString(),
      };

      // Generate palettes
      const palettes = generatePalettes(brief);

      // Save project
      const project = saveProject(brief, palettes);

      // Navigate to results
      router.push(`/results?project=${project.id}`);
    } catch (error) {
      console.error("Failed to generate palettes:", error);
      alert("Failed to generate palettes. Please try again.");
      setIsGenerating(false);
    }
  };

  const showWebUIFields = formData.deliverables.includes("web_ui");
  const showPrintFields = formData.deliverables.includes("packaging_print");
  const showLogoFields = formData.deliverables.includes("logo");

  const isValid =
    formData.projectName.trim() !== "" &&
    formData.deliverables.length > 0 &&
    formData.vibeTags.length > 0;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">New Project</h1>
          <p className="text-gray-600">
            Answer a few questions to generate your color palettes
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm p-8 space-y-8">
          {/* Project Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Project Name *
            </label>
            <input
              type="text"
              value={formData.projectName}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, projectName: e.target.value }))
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              placeholder="My Brand Project"
              required
            />
          </div>

          {/* Deliverables */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">
              Deliverables * <span className="font-normal text-gray-600">(select at least one)</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              {deliverables.map((d) => (
                <label
                  key={d.value}
                  className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    formData.deliverables.includes(d.value)
                      ? "border-gray-900 bg-gray-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={formData.deliverables.includes(d.value)}
                    onChange={() => handleDeliverablesChange(d.value)}
                    className="w-4 h-4 text-gray-900 mr-3"
                  />
                  <span className="text-sm font-medium text-gray-900">{d.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Industry */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Industry *
            </label>
            <select
              value={formData.industry}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, industry: e.target.value as Industry }))
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
            >
              {industries.map((i) => (
                <option key={i.value} value={i.value}>
                  {i.label}
                </option>
              ))}
            </select>
          </div>

          {/* Vibe Tags */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">
              Vibe * <span className="font-normal text-gray-600">(select 1-3 tags)</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {vibeTags.map((tag) => (
                <label
                  key={tag.value}
                  className={`flex items-center justify-center p-3 border-2 rounded-lg cursor-pointer transition-all ${
                    formData.vibeTags.includes(tag.value)
                      ? "border-gray-900 bg-gray-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={formData.vibeTags.includes(tag.value)}
                    onChange={() => handleVibeTagsChange(tag.value)}
                    className="sr-only"
                  />
                  <span className="text-sm font-medium text-gray-900">{tag.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Conditional: Web UI */}
          {showWebUIFields && (
            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Web UI Options</h3>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.needsDarkMode}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, needsDarkMode: e.target.checked }))
                  }
                  className="w-4 h-4 text-gray-900 mr-3"
                />
                <span className="text-sm text-gray-900">Generate dark mode palette</span>
              </label>
            </div>
          )}

          {/* Conditional: Packaging/Print */}
          {showPrintFields && (
            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Print Options</h3>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Print Substrate
              </label>
              <select
                value={formData.printSubstrate}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    printSubstrate: e.target.value as "white" | "kraft" | "black" | "metallic",
                  }))
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              >
                <option value="white">White</option>
                <option value="kraft">Kraft/Brown</option>
                <option value="black">Black</option>
                <option value="metallic">Metallic</option>
              </select>
            </div>
          )}

          {/* Conditional: Logo */}
          {showLogoFields && (
            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Logo Options</h3>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Maximum Colors
              </label>
              <select
                value={formData.logoMaxColors}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    logoMaxColors: parseInt(e.target.value) as 1 | 2,
                  }))
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              >
                <option value={1}>1 Color</option>
                <option value={2}>2 Colors</option>
              </select>
            </div>
          )}

          {/* Submit */}
          <div className="flex gap-4 pt-6">
            <button
              type="button"
              onClick={() => router.push("/")}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!isValid || isGenerating}
              className="flex-1 px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              {isGenerating ? "Generating Palettes..." : "Generate Palettes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
