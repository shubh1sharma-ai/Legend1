import { randomUUID } from "crypto";
import { mkdir, unlink, writeFile } from "fs/promises";
import path from "path";

/**
 * Storage adapter interface — every admin upload feature (lawyer photos,
 * gallery, client logos, insight covers) goes through this, not the
 * filesystem directly. Today this file has one implementation (local disk).
 * Moving to a cloud storage provider later means adding one new
 * implementation of this interface, not touching admin pages.
 */
export type StorageAdapter = {
  save(file: { buffer: Buffer; filename: string; contentType: string }): Promise<{
    key: string;
    url: string;
  }>;
  delete(key: string): Promise<void>;
  getUrl(key: string): string;
};

const UPLOADS_DIR = process.env.UPLOADS_DIR ?? "./storage/uploads";
const PUBLIC_ROUTE_PREFIX = "/api/uploads";

function sanitizeExtension(filename: string) {
  const ext = path.extname(filename).toLowerCase();
  const allowed = [".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg"];
  return allowed.includes(ext) ? ext : "";
}

class LocalStorageAdapter implements StorageAdapter {
  async save(file: { buffer: Buffer; filename: string; contentType: string }) {
    await mkdir(UPLOADS_DIR, { recursive: true });
    const ext = sanitizeExtension(file.filename);
    const key = `${randomUUID()}${ext}`;
    await writeFile(path.join(UPLOADS_DIR, key), file.buffer);
    return { key, url: this.getUrl(key) };
  }

  async delete(key: string) {
    await unlink(path.join(UPLOADS_DIR, key)).catch(() => {
      // Already gone — treat as success.
    });
  }

  getUrl(key: string) {
    return `${PUBLIC_ROUTE_PREFIX}/${key}`;
  }
}

// Swap this for a cloud adapter later, e.g.:
//   export const storage: StorageAdapter =
//     process.env.STORAGE_PROVIDER === "s3" ? new S3StorageAdapter() : new LocalStorageAdapter();
export const storage: StorageAdapter = new LocalStorageAdapter();
