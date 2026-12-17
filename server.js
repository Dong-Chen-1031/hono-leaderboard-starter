import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import { Hono } from "hono";
import { cors } from "hono/cors";

const app = new Hono();
app.use(cors());
app.use("/game/*", serveStatic({ root: "./" }));

// ↓ 今天的程式寫在這裡

// ↑ 寫到這裡

serve({ fetch: app.fetch, port: 3000 });
