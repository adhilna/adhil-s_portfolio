import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import chat from "./api/chat.js";
import refine from "./api/refine.js";

// Local dev only: mount the Vercel serverless functions (api/*.js) on the Vite
// dev server so /api/generate and /api/refine work with plain `npm run dev`.
// On Vercel these run as real functions — this plugin is inert in builds.
// The Gemini key is read from .env.local (GOOGLE_API_KEY) and stays server-side.
function localApi(env: Record<string, string>): Plugin {
  const handlers: Record<string, (req: never, res: never) => Promise<unknown>> = {
    "/api/chat": chat as never,
    "/api/generate": chat as never,
    "/api/refine": refine as never,
  };
  return {
    name: "local-api",
    configureServer(server) {
      if (env.GOOGLE_API_KEY) process.env.GOOGLE_API_KEY = env.GOOGLE_API_KEY;
      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split("?")[0] ?? "";
        const handler = handlers[url];
        if (!handler) return next();
        // Collect the JSON body like Vercel's runtime, then adapt req/res.
        const chunks: Buffer[] = [];
        for await (const chunk of req) chunks.push(Buffer.from(chunk as string));
        const raw = Buffer.concat(chunks).toString("utf8");
        (req as unknown as { body: unknown }).body = raw ? JSON.parse(raw) : {};
        type VercelRes = {
          statusCode: number;
          setHeader: (k: string, v: string) => void;
          status: (code: number) => { json: (obj: unknown) => void };
        };
        const vres = res as unknown as VercelRes;
        const nativeSetHeader = res.setHeader.bind(res);
        vres.status = (code: number) => {
          res.statusCode = code;
          return { json: (obj: unknown) => { nativeSetHeader("Content-Type", "application/json"); res.end(JSON.stringify(obj)); } };
        };
        vres.setHeader = (k: string, v: string) => nativeSetHeader(k, v);
        try {
          await handler(req as never, res as never);
        } catch (err) {
          console.error("[local-api]", err);
          if (!res.writableEnded) { res.statusCode = 500; res.end(JSON.stringify({ error: "Local API error" })); }
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    server: { host: "::", port: 8080 },
    plugins: [react(), localApi(env)],
    resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
  };
});
