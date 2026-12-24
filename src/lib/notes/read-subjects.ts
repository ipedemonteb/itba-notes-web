import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

import { parseIndexNote } from "./index-note.ts";
import { slugify } from "./slug.ts";
import type { Section, Subject, Unit, Year } from "./types.ts";

const YEAR_FOLDER = /^0([1-6])\. /;
const NUMBERED_NOTE = /^(\d{2})\. (.+)$/;
/** Not public. It is ignored by git, but it exists in the local copy. */
const EXCLUDED_FOLDER = /^72\.45 - /;
const SECTION_FOLDERS: Record<string, Section> = {
  Teoría: "theory",
  Práctica: "practice",
};
const SECTION_ORDER: Section[] = ["theory", "practice", "loose"];

/** Reads every public subject, sorted by year and code. */
export async function readSubjects(root: string): Promise<Subject[]> {
  const yearFolders = (await list(root)).folders.filter((name) =>
    YEAR_FOLDER.test(name),
  );
  if (yearFolders.length === 0) {
    throw new Error(
      `No notes found in "${root}". Run "pnpm fetch-notes" or set NOTES_DIR.`,
    );
  }

  const subjects = await Promise.all(
    yearFolders.flatMap((yearFolder) =>
      readYear(root, yearFolder, toYear(yearFolder)),
    ),
  );
  const sorted = subjects
    .flat()
    .sort((a, b) => a.year.localeCompare(b.year) || a.code.localeCompare(b.code));
  assertUniqueUrls(sorted);
  return sorted;
}

function toYear(folder: string): Year {
  const digit = YEAR_FOLDER.exec(folder)?.[1];
  return digit === "6" ? "e" : (digit as Year);
}

async function readYear(
  root: string,
  yearFolder: string,
  year: Year,
): Promise<Subject[]> {
  const { folders } = await list(join(root, yearFolder));
  return Promise.all(
    folders
      .filter((name) => !EXCLUDED_FOLDER.test(name))
      .map((name) => readSubject(root, `${yearFolder}/${name}`, year)),
  );
}

async function readSubject(
  root: string,
  folder: string,
  year: Year,
): Promise<Subject> {
  const { files, folders } = await list(join(root, folder));
  const notes = await Promise.all(
    files.filter(isPublicNote).map(async (file) => {
      const path = `${folder}/${file}`;
      const source = await readFile(join(root, path), "utf8");
      return { file, source, index: parseIndexNote(source, clean(path)) };
    }),
  );

  const indexNotes = notes.flatMap(({ file, index }) =>
    index ? [{ file, index }] : [],
  );
  const [found] = indexNotes;
  if (!found || indexNotes.length > 1) {
    throw new Error(
      `${clean(folder)}: expected one index note, found ${indexNotes.length}`,
    );
  }

  const url = `/${slugify(found.index.name)}/`;
  const loose = notes
    .filter(({ index }) => !index)
    .map(({ file, source }) => toUnit(folder, file, source, "loose", url));
  const sections = await Promise.all(
    folders.flatMap((name) => {
      const section = SECTION_FOLDERS[clean(name)];
      return section
        ? [readSection(root, `${folder}/${name}`, section, url)]
        : [];
    }),
  );

  return {
    id: clean(folder),
    ...found.index,
    shortName: title(found.file),
    year,
    units: [...sections.flat(), ...loose].sort(compareUnits),
    url,
  };
}

async function readSection(
  root: string,
  folder: string,
  section: Section,
  subjectUrl: string,
): Promise<Unit[]> {
  const { files } = await list(join(root, folder));
  return Promise.all(
    files.filter(isPublicNote).map(async (file) => {
      const source = await readFile(join(root, folder, file), "utf8");
      return toUnit(folder, file, source, section, subjectUrl);
    }),
  );
}

function toUnit(
  folder: string,
  file: string,
  source: string,
  section: Section,
  subjectUrl: string,
): Unit {
  const name = title(file);
  const numbered = NUMBERED_NOTE.exec(name);
  const prefix = section === "practice" ? "practica/" : "";
  return {
    id: clean(`${folder}/${file}`),
    section,
    number: numbered?.[1] ?? null,
    title: numbered?.[2] ?? name,
    url: `${subjectUrl}${prefix}${slugify(name)}/`,
    isEmpty: source.trim() === "",
  };
}

function compareUnits(a: Unit, b: Unit): number {
  return (
    SECTION_ORDER.indexOf(a.section) - SECTION_ORDER.indexOf(b.section) ||
    (a.number ?? "").localeCompare(b.number ?? "") ||
    a.title.localeCompare(b.title, "es")
  );
}

function isPublicNote(file: string): boolean {
  return (
    file.endsWith(".md") &&
    !file.endsWith(".excalidraw.md") &&
    !file.startsWith("Repaso")
  );
}

/** macOS may return accents as separate characters. */
function clean(path: string): string {
  return path.normalize("NFC");
}

function title(file: string): string {
  return clean(file).slice(0, -".md".length);
}

async function list(
  folder: string,
): Promise<{ files: string[]; folders: string[] }> {
  const entries = await readdir(folder, { withFileTypes: true }).catch(
    (error: NodeJS.ErrnoException) => {
      if (error.code === "ENOENT") return [];
      throw error;
    },
  );
  const names = (keep: (entry: (typeof entries)[number]) => boolean) =>
    entries
      .filter((entry) => keep(entry) && !entry.name.startsWith("."))
      .map((entry) => entry.name)
      .sort();
  return {
    files: names((entry) => entry.isFile()),
    folders: names((entry) => entry.isDirectory()),
  };
}

function assertUniqueUrls(subjects: Subject[]): void {
  const seen = new Map<string, string>();
  for (const { id, url } of subjects.flatMap((subject) => [
    subject,
    ...subject.units,
  ])) {
    const other = seen.get(url);
    if (other) throw new Error(`Same URL ${url} for "${other}" and "${id}"`);
    seen.set(url, id);
  }
}
