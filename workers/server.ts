import { Hono } from "hono";

const app = new Hono<{ Bindings: CloudflareBindings }>().basePath("/api");

app.get("/", ctx =>
  ctx.json({ message: "this message comes from worker's api" })
);

export default app;
