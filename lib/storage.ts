// localStorage persistence layer

import type { SavedProject, Brief, PaletteSet } from "./types";
import { nanoid } from "nanoid";

const STORAGE_KEY = "42wr-color-engine-projects";

export function saveProject(brief: Brief, palettes: PaletteSet): SavedProject {
  const now = new Date().toISOString();
  const project: SavedProject = {
    id: nanoid(),
    brief,
    palettes,
    createdAt: now,
    updatedAt: now,
  };

  const projects = getAllProjects();
  projects.push(project);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));

  return project;
}

export function getProject(id: string): SavedProject | null {
  const projects = getAllProjects();
  return projects.find((p) => p.id === id) || null;
}

export function getAllProjects(): SavedProject[] {
  if (typeof window === "undefined") return [];

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Failed to load projects:", error);
    return [];
  }
}

export function deleteProject(id: string): void {
  const projects = getAllProjects();
  const filtered = projects.filter((p) => p.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}

export function updateProject(id: string, updates: Partial<SavedProject>): void {
  const projects = getAllProjects();
  const index = projects.findIndex((p) => p.id === id);

  if (index !== -1) {
    projects[index] = {
      ...projects[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }
}
