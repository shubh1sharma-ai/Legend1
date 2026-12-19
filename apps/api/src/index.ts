import "./env.js";
import express from "express";
import cors from "cors";
import { publicRouter } from "./routes/public.js";
import { authRouter } from "./routes/auth.js";
import { adminRouter } from "./routes/admin.js";
import { securityHeaders } from "./security.js";

const app = express();
const port = Number(process.env.PORT ?? 4000);

const origins = (process.env.CORS_ORIGINS ?? "http://localhost:3000,http://localhost:3001")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

/** Vercel “Visit” links use deployment URLs under the same project name prefix. */
const LEGEND1_VERCEL_ORIGIN = /^https:\/\/legend1-[a-z0-9-]+\.vercel\.app$/i;

function isAllowedCorsOrigin(origin: string | undefined): boolean {
  if (!origin) return true;
  if (origins.includes(origin)) return true;
  return LEGEND1_VERCEL_ORIGIN.test(origin);
}

app.disable("x-powered-by");
app.use(securityHeaders);
app.use(
  cors({
    origin(origin, callback) {
      if (isAllowedCorsOrigin(origin)) {
        callback(null, origin ?? true);
      } else {
        callback(null, false);
      }
    },
    credentials: true,
  })
);
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));

app.use("/api", publicRouter);
app.use("/api/auth", authRouter);
app.use("/api/admin", adminRouter);

app.use(
  (
    err: Error,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
);

if (!process.env.VERCEL) {
  app.listen(port, () => {
    console.log(`ILS API listening on http://localhost:${port}`);
  });
}

export default app;

