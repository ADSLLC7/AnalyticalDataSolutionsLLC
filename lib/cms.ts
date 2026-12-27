import { promises as fs } from "fs";
import path from "path";
import { POSTS as SEED_POSTS, type Post } from "./posts";

if (process.env.ADS_FIXTURES === "1" && (process.env.VERCEL_ENV === "production" || process.env.VERCEL_TARGET_ENV === "production")) {
  throw new Error("Fixture storage is disabled in production");
}

const DATA_DIR = path.join(process.cwd(), process.env.ADS_FIXTURES === "1" ? "data/fixtures" : "data");
export const UPLOADS_DIR = path.join(DATA_DIR, "uploads");

// Small, frequently-mutated JSON records (jobs, applications, posts,
// messages) live in Redis. Blob storage is a
// CDN-backed store meant for large, mostly-static files — overwriting the
// same blob key repeatedly (what every one of these stores does) is only
// eventually consistent there, which showed up as a write succeeding while
// an immediate read-back returned stale or empty data. Redis (Upstash, via
// Vercel's KV integration — the old @vercel/kv product is deprecated in
// favor of this) gives real read-your-writes consistency for exactly this
// kind of small mutable key-value data. Actual resume files stay on Blob
// (see saveResumeFile/readResumeFile below) — that's the workload Blob is
// actually built for.
const useRedis = process.env.ADS_FIXTURES !== "1" && (
  !!(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) ||
  !!(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN));

let redisClient: import("@upstash/redis").Redis | null = null;
async function getRedis() {
  if (!redisClient) {
    const { Redis } = await import("@upstash/redis");
    redisClient = new Redis({
      url: process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL!,
      token: process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN!,
    });
  }
  return redisClient;
}

const useBlob = process.env.ADS_FIXTURES !== "1" && !!process.env.BLOB_READ_WRITE_TOKEN;
// Secret path prefix so JSON stores are not at guessable blob/key names.
const STORE_PREFIX = `cms-${process.env.CMS_SECRET || "dev"}`;

export type Job = {
  id: string;
  title: string;
  location: string;
  type: "Full-time" | "Contract" | "Contract-to-hire";
  practice: string;
  summary: string;
  responsibilities: string[];
  qualifications: string[];
  status: "open" | "closed";
  postedAt: string;
};

export type Application = {
  id: string;
  jobId: string;
  jobTitle: string;
  name: string;
  email: string;
  phone?: string;
  note?: string;
  resumeFile: string;
  resumeOriginalName: string;
  submittedAt: string;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  company?: string;
  message: string;
  submittedAt: string;
};



async function ensureDataDir() {
  await fs.mkdir(UPLOADS_DIR, { recursive: true });
}

// Private blobs require the read-write token as a bearer credential even to
// fetch the URL back; head()/put() return a real URL either way, but a plain
// unauthenticated fetch() to it 403s on a private-mode store.
async function fetchBlob(url: string): Promise<Response> {
  return fetch(url, {
    cache: "no-store",
    headers: { Authorization: `Bearer ${process.env.BLOB_READ_WRITE_TOKEN}` },
  });
}

async function readStore<T>(file: string, fallback: T): Promise<T> {
  if (useRedis) {
    try {
      const redis = await getRedis();
      const raw = await redis.get<T>(`${STORE_PREFIX}:${file}`);
      return raw ?? fallback;
    } catch {
      throw new Error("CMS read failed");
    }
  }
  if (useBlob) {
    const { head, BlobNotFoundError } = await import("@vercel/blob");
    try {
      const meta = await head(`${STORE_PREFIX}/${file}`);
      const res = await fetchBlob(meta.url);
      if (!res.ok) {
        throw new Error("CMS read failed");
      }
      return (await res.json()) as T;
    } catch (error) {
      if (error instanceof BlobNotFoundError) return fallback;
      throw new Error("CMS read failed");
    }
  }
  await ensureDataDir();
  const fp = path.join(DATA_DIR, file);
  try {
    const raw = await fs.readFile(fp, "utf-8");
    return JSON.parse(raw) as T;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    return fallback;
  }
}

async function writeStore<T>(file: string, data: T): Promise<void> {
  if (useRedis) {
    const redis = await getRedis();
    await redis.set(`${STORE_PREFIX}:${file}`, data);
    return;
  }
  if (useBlob) {
    const { put } = await import("@vercel/blob");
    await put(`${STORE_PREFIX}/${file}`, JSON.stringify(data), {
      access: "private",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
    });
    return;
  }
  await ensureDataDir();
  const fp = path.join(DATA_DIR, file);
  await fs.writeFile(fp, JSON.stringify(data, null, 2), "utf-8");
}

// readStore + mutate + writeStore is a read-modify-write cycle, and none of
// these stores support a compare-and-swap write — two requests that both
// read before either writes (e.g. a fast double-click on Delete, or two
// browser tabs) each compute their own "after" list from the same "before"
// snapshot, and whichever write lands last silently undoes the other's
// change. Serializing
// read-modify-write cycles per file, within this server process, closes
// that race for the common case (repeated requests hitting the same warm
// instance) without needing real distributed locking.
const fileLocks = new Map<string, Promise<unknown>>();

async function withFileLock<T>(file: string, fn: () => Promise<T>): Promise<T> {
  const prior = fileLocks.get(file) ?? Promise.resolve();
  const run = prior.then(fn, fn);
  fileLocks.set(file, run.catch(() => {}));
  return run;
}

/* ── Resume file storage ──────────────────────────────────── */

// Returns the stored reference: a blob URL on Vercel, a bare filename locally.
export async function saveResumeFile(
  safeName: string,
  buffer: Buffer,
  contentType: string
): Promise<string> {
  if (useBlob) {
    const { put } = await import("@vercel/blob");
    const blob = await put(`resumes/${safeName}`, buffer, {
      access: "private",
      contentType,
    });
    return blob.url;
  }
  await fs.mkdir(UPLOADS_DIR, { recursive: true });
  await fs.writeFile(path.join(UPLOADS_DIR, safeName), buffer);
  return safeName;
}

export async function readResumeFile(ref: string): Promise<Buffer | null> {
  try {
    if (ref.startsWith("http")) {
      if (!useBlob) return null;
      const res = await fetchBlob(ref);
      if (!res.ok) return null;
      return Buffer.from(await res.arrayBuffer());
    }
    return await fs.readFile(path.join(UPLOADS_DIR, path.basename(ref)));
  } catch {
    return null;
  }
}

/* ── Jobs ─────────────────────────────────────────────────── */

export async function getJobs(): Promise<Job[]> {
  const jobs = await readStore<Job[] | null>("jobs.json", null);
  if (jobs === null) {
    return [];
  }
  return jobs;
}

export async function getOpenJobs(): Promise<Job[]> {
  return (await getJobs()).filter((j) => j.status === "open");
}

export async function getJob(id: string): Promise<Job | undefined> {
  return (await getJobs()).find((j) => j.id === id);
}

export async function saveJob(job: Job): Promise<void> {
  await withFileLock("jobs.json", async () => {
    const jobs = await getJobs();
    const idx = jobs.findIndex((j) => j.id === job.id);
    if (idx >= 0) jobs[idx] = job;
    else jobs.unshift(job);
    await writeStore("jobs.json", jobs);
  });
}

export async function deleteJob(id: string): Promise<void> {
  await withFileLock("jobs.json", async () => {
    const jobs = (await getJobs()).filter((j) => j.id !== id);
    await writeStore("jobs.json", jobs);
  });
}

/* ── Applications ─────────────────────────────────────────── */

export async function getApplications(): Promise<Application[]> {
  return readStore<Application[]>("applications.json", []);
}

export async function saveApplication(app: Application): Promise<void> {
  await withFileLock("applications.json", async () => {
    const apps = await getApplications();
    apps.unshift(app);
    await writeStore("applications.json", apps);
  });
}

/* ── Blog posts ───────────────────────────────────────────── */

export type { Post };

export async function getPosts(): Promise<Post[]> {
  const posts = await readStore<Post[] | null>("posts.json", null);
  if (posts === null) {
    return SEED_POSTS;
  }
  return posts;
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  return (await getPosts()).find((p) => p.slug === slug);
}

export async function savePost(post: Post): Promise<void> {
  await withFileLock("posts.json", async () => {
    const posts = await getPosts();
    const idx = posts.findIndex((p) => p.slug === post.slug);
    if (idx >= 0) posts[idx] = post;
    else posts.unshift(post);
    posts.sort((a, b) => (a.date < b.date ? 1 : -1));
    await writeStore("posts.json", posts);
  });
}

export async function deletePost(slug: string): Promise<void> {
  await withFileLock("posts.json", async () => {
    const posts = (await getPosts()).filter((p) => p.slug !== slug);
    await writeStore("posts.json", posts);
  });
}

/* ── Contact messages ─────────────────────────────────────── */

export async function getMessages(): Promise<ContactMessage[]> {
  return readStore<ContactMessage[]>("messages.json", []);
}

export async function saveMessage(msg: ContactMessage): Promise<void> {
  await withFileLock("messages.json", async () => {
    const msgs = await getMessages();
    msgs.unshift(msg);
    await writeStore("messages.json", msgs);
  });
}
