import path from "path";

import { promises as fs } from "fs";

const dataPath = path.join(process.cwd(), "public", "data", "projects.json");

export async function getProjects(): Promise<Project[]> {
  const raw = await fs.readFile(dataPath, "utf8");
  return JSON.parse(raw);
}

export async function getProject(id: string): Promise<Project | undefined> {
  const projects = await getProjects();
  return projects.find((project) => project.id === id);
}

export async function getNextProject(id: string): Promise<Project | undefined> {
  const projects = await getProjects();
  if (projects.length < 2) return undefined;
  const index = projects.findIndex((project) => project.id === id);
  return projects[(index + 1) % projects.length];
}
