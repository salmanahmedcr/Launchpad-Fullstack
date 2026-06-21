import { randomUUID } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataPath = join(__dirname, "..", "data", "projects.json");
const statuses = new Set(["Planning", "Building", "Review", "Done"]);

async function readProjects() {
  const file = await readFile(dataPath, "utf8");
  return JSON.parse(file);
}

async function writeProjects(projects) {
  await writeFile(dataPath, `${JSON.stringify(projects, null, 2)}\n`);
}

export async function listProjects() {
  return readProjects();
}

export async function createProject(input) {
  if (!input.name?.trim()) throw new Error("Project name is required");
  if (!input.owner?.trim()) throw new Error("Owner is required");

  const projects = await readProjects();
  const project = {
    id: randomUUID(),
    name: input.name.trim(),
    owner: input.owner.trim(),
    status: statuses.has(input.status) ? input.status : "Planning",
    deadline: input.deadline || "",
  };

  projects.unshift(project);
  await writeProjects(projects);
  return project;
}

export async function updateProject(id, input) {
  const projects = await readProjects();
  const project = projects.find((item) => item.id === id);

  if (!project) throw new Error("Project not found");
  if (input.owner !== undefined) project.owner = input.owner.trim();
  if (input.status !== undefined && statuses.has(input.status)) project.status = input.status;
  if (input.deadline !== undefined) project.deadline = input.deadline;

  await writeProjects(projects);
  return project;
}

export async function deleteProject(id) {
  const projects = await readProjects();
  const nextProjects = projects.filter((project) => project.id !== id);

  if (nextProjects.length === projects.length) throw new Error("Project not found");

  await writeProjects(nextProjects);
}

