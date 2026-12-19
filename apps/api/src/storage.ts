import { randomUUID } from "crypto";
import { mkdir, unlink, writeFile } from "fs/promises";
import path from "path";

export type StorageAdapter = {
  save(file: {
    buffer: Buffer;
    filename: string;
    contentType: string;
  }): Promise<{ key: string; url: string }>;
  /** `stored` is either `/api/uploads/<key>` or a full blob HTTPS URL. */
  delete(stored: string): Promise<void>;
  getUrl(key: string): string;
};

const UPLOADS_DIR =
  process.env.UPLOADS_DIR ??
  (process.env.VERCEL ? "/tmp/uploads" : "./storage/uploads");
const PUBLIC_ROUTE_PREFIX = "/api/uploads";

function sanitizeExtension(filename: string) {
  const ext = path.extname(filename).toLowerCase();
  const allowed = [".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg"];
  return allowed.includes(ext) ? ext : "";
}

function keyFromStoredPath(stored: string): string | null {
  if (stored.startsWith("http://") || stored.startsWith("https://")) {
    const name = stored.split("/").pop();
    return name || null;
  }
  const prefix = `${PUBLIC_ROUTE_PREFIX}/`;
  if (stored.startsWith(prefix)) return stored.slice(prefix.length);
  return stored.includes("/") ? null : stored;
}

class LocalStorageAdapter implements StorageAdapter {
  async save(file: {
    buffer: Buffer;
    filename: string;
    contentType: string;
  }) {
    await mkdir(UPLOADS_DIR, { recursive: true });
    const ext = sanitizeExtension(file.filename);
    const key = `${randomUUID()}${ext}`;
    await writeFile(path.join(UPLOADS_DIR, key), file.buffer);
    return { key, url: this.getUrl(key) };
  }

  async delete(stored: string) {
    const key = keyFromStoredPath(stored);
    if (!key) return;
    await unlink(path.join(UPLOADS_DIR, key)).catch(() => {});
  }

  getUrl(key: string) {
    return `${PUBLIC_ROUTE_PREFIX}/${key}`;
  }
}

class VercelBlobStorageAdapter implements StorageAdapter {
  private token = process.env.BLOB_READ_WRITE_TOKEN!;

  async save(file: {
    buffer: Buffer;
    filename: string;
    contentType: string;
  }) {
    const { put, del } = await import("@vercel/blob");
    const ext = sanitizeExtension(file.filename);
    const key = `${randomUUID()}${ext}`;
    const blob = await put(key, file.buffer, {
      access: "public",
      token: this.token,
      contentType: file.contentType,
    });
    return { key, url: blob.url };
  }

  async delete(stored: string) {
    const { del } = await import("@vercel/blob");
    if (stored.startsWith("http://") || stored.startsWith("https://")) {
      await del(stored, { token: this.token }).catch(() => {});
      return;
    }
    // Legacy row still pointing at /api/uploads — nothing to delete in blob.
  }

  getUrl(_key: string): string {
    throw new Error("Blob adapter does not serve local upload paths");
  }
}

function createStorage(): StorageAdapter {
  if (process.env.BLOB_READ_WRITE_TOKEN?.trim()) {
    return new VercelBlobStorageAdapter();
  }
  return new LocalStorageAdapter();
}

export const storage: StorageAdapter = createStorage();
export { UPLOADS_DIR };
