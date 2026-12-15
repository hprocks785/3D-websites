import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-2d218cf1/health", (c) => {
  return c.json({ status: "ok" });
});

app.post("/make-server-2d218cf1/submit-consultation", async (c) => {
  try {
    const body = await c.req.json();
    const { name, email, phone } = body;
    
    if (!name || !email || !phone) {
      return c.json({ error: "All fields are required" }, 400);
    }

    const id = crypto.randomUUID();
    const submission = { id, name, email, phone, timestamp: new Date().toISOString() };
    
    // Store in kv_store using a prefix
    await kv.set(`consultation:${id}`, submission);
    
    return c.json({ success: true, id });
  } catch (error) {
    console.error("Error submitting consultation:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

Deno.serve(app.fetch);