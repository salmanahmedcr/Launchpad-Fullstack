import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createProject, deleteProject, listProjects, updateProject } from "./store.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const port = process.env.PORT || 4500;

app.use(helmet({ contentSecurityPolicy: false }));
app.use(morgan("dev"));
app.use(express.json());
app.use(express.static(join(__dirname, "..", "public")));

app.get("/api/projects", async (request, response, next) => {
  try {
    response.json(await listProjects());
  } catch (error) {
    next(error);
  }
});

app.post("/api/projects", async (request, response, next) => {
  try {
    response.status(201).json(await createProject(request.body));
  } catch (error) {
    next(error);
  }
});

app.patch("/api/projects/:id", async (request, response, next) => {
  try {
    response.json(await updateProject(request.params.id, request.body));
  } catch (error) {
    next(error);
  }
});

app.delete("/api/projects/:id", async (request, response, next) => {
  try {
    await deleteProject(request.params.id);
    response.status(204).end();
  } catch (error) {
    next(error);
  }
});

app.use((error, request, response, next) => {
  const status = error.message.includes("not found") ? 404 : 400;
  response.status(status).json({ error: error.message });
});

app.listen(port, () => {
  console.log(`LaunchPad running at http://localhost:${port}`);
});

