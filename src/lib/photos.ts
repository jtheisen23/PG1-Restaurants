import fs from "node:fs";
import path from "node:path";

/**
 * Resolves a person's headshot from `public/team/`.
 *
 * The directory is read once at build time, so adding a correctly named file
 * is the only step needed to put a face on the site — no code change. Anyone
 * without a photo falls back to an initials monogram, so a partial set still
 * looks deliberate.
 */

const DIR = path.join(process.cwd(), "public", "team");
const EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".avif"];

export function slugifyName(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function buildIndex(): Map<string, string> {
  const index = new Map<string, string>();
  let entries: string[];
  try {
    entries = fs.readdirSync(DIR);
  } catch {
    return index; // directory absent — everyone falls back to initials
  }
  for (const entry of entries) {
    const ext = path.extname(entry).toLowerCase();
    if (!EXTENSIONS.includes(ext)) continue;
    index.set(path.basename(entry, ext).toLowerCase(), `/team/${entry}`);
  }
  return index;
}

const index = buildIndex();

export function photoFor(name: string): string | null {
  return index.get(slugifyName(name)) ?? null;
}

export function initialsFor(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
