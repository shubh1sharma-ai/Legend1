import { readFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";

const UPLOADS_DIR = process.env.UPLOADS_DIR ?? "./storage/uploads";

const CONTENT_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
};

// Serves locally-stored uploads (lawyer photos, insight covers) — see
// src/lib/storage.ts. Once we move to a cloud storage provider, this route
// becomes unnecessary since getUrl() will return a direct CDN URL instead.
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ key: string }> }
) {
  const { key } = await params;

  // Guard against path traversal — only allow a bare filename, no slashes.
  if (!key || key.includes("/") || key.includes("..")) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const ext = path.extname(key).toLowerCase();
  const contentType = CONTENT_TYPES[ext];
  if (!contentType) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  try {
    const filePath = path.join(/* turbopackIgnore: true */ UPLOADS_DIR, key);
    const file = await readFile(filePath);
    return new NextResponse(file, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}
