// Simple key-value storage.
// On Netlify it uses Netlify Blobs (free, built in, nothing to set up).
// On your own computer (npm run dev) it saves JSON files in a .data folder.
import { promises as fs } from "fs";
import path from "path";

type Store = {
  get<T>(key: string): Promise<T | null>;
  set(key: string, value: unknown): Promise<void>;
  delete(key: string): Promise<void>;
  list(prefix?: string): Promise<string[]>;
};

const onNetlify = !!(process.env.NETLIFY || process.env.NETLIFY_BLOBS_CONTEXT || process.env.SITE_ID);

function fileStore(name: string): Store {
  const dir = path.join(process.cwd(), ".data", name);
  const file = (key: string) => path.join(dir, encodeURIComponent(key) + ".json");
  return {
    async get<T>(key: string) {
      try {
        return JSON.parse(await fs.readFile(file(key), "utf8")) as T;
      } catch {
        return null;
      }
    },
    async set(key, value) {
      await fs.mkdir(dir, { recursive: true });
      await fs.writeFile(file(key), JSON.stringify(value));
    },
    async delete(key) {
      await fs.rm(file(key), { force: true });
    },
    async list(prefix = "") {
      try {
        const names = await fs.readdir(dir);
        return names.map((n) => decodeURIComponent(n.replace(/\.json$/, ""))).filter((k) => k.startsWith(prefix));
      } catch {
        return [];
      }
    },
  };
}

async function blobStore(name: string): Promise<Store> {
  const { getStore } = await import("@netlify/blobs");
  const s = getStore({ name, consistency: "strong" });
  return {
    async get<T>(key: string) {
      // Reading a missing key can hang on Netlify, so check it exists first.
      if (!(await s.getMetadata(key))) return null;
      return ((await s.get(key, { type: "json" })) as T) ?? null;
    },
    async set(key, value) {
      await s.setJSON(key, value);
    },
    async delete(key) {
      await s.delete(key);
    },
    async list(prefix = "") {
      const { blobs } = await s.list({ prefix });
      return blobs.map((b) => b.key);
    },
  };
}

export async function store(name: "orders" | "users" | "sessions"): Promise<Store> {
  return onNetlify ? blobStore(name) : fileStore(name);
}
