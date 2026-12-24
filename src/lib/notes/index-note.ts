import { parse } from "yaml";

import type { Assignment, ResourceLink } from "./types.ts";

export interface IndexNote {
  code: string;
  name: string;
  term: string;
  credits: number;
  teachers: string[];
  links: ResourceLink[];
  assignments: Assignment[];
}

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/;
const MARKDOWN_LINK = /\[[^\]]*\]\((https?:\/\/[^\s)]+)\)/;

/** Returns null when the note is not a subject index, that is, it has no `Código`. */
export function parseIndexNote(source: string, path: string): IndexNote | null {
  const match = FRONTMATTER.exec(source);
  if (!match) return null;

  let data: unknown;
  try {
    data = parse(match[1] ?? "");
  } catch (error) {
    throw new Error(`${path}: invalid frontmatter. ${String(error)}`);
  }
  if (typeof data !== "object" || data === null || !("Código" in data)) {
    return null;
  }

  const fields = data as Record<string, unknown>;
  const text = (key: string): string => {
    const value = fields[key];
    if (typeof value !== "string" && typeof value !== "number") {
      throw new Error(`${path}: missing or invalid field "${key}"`);
    }
    return String(value).trim();
  };

  const credits = Number(text("Créditos"));
  if (!Number.isFinite(credits)) {
    throw new Error(`${path}: "Créditos" is not a number`);
  }
  const teachers = fields["Docentes"];
  if (!Array.isArray(teachers)) {
    throw new Error(`${path}: "Docentes" is not a list`);
  }

  const body = source.slice(match[0].length);
  return {
    code: text("Código"),
    name: text("Nombre"),
    term: text("Cursada"),
    credits,
    teachers: teachers.map((teacher) => String(teacher).trim()),
    links: readTable(body, "Links Útiles").flatMap(([label, link]) => {
      const url = findUrl(link);
      return label && url ? [{ label, url }] : [];
    }),
    assignments: readTable(body, "Trabajos Prácticos").flatMap(
      ([kind, title, link]) =>
        title ? [{ kind: kind ?? "", title, url: findUrl(link) }] : [],
    ),
  };
}

function findUrl(cell: string | undefined): string | null {
  return MARKDOWN_LINK.exec(cell ?? "")?.[1] ?? null;
}

/** Rows of the table under a `##` heading. The heading may start with an emoji. */
function readTable(body: string, heading: string): string[][] {
  const lines = body.split(/\r?\n/);
  const start = lines.findIndex(
    (line) => line.startsWith("## ") && line.trimEnd().endsWith(heading),
  );
  if (start === -1) return [];

  const rest = lines.slice(start + 1);
  const end = rest.findIndex((line) => line.startsWith("## "));
  const rows = (end === -1 ? rest : rest.slice(0, end)).filter((line) =>
    line.trimStart().startsWith("|"),
  );
  // The first two rows are the header and its separator.
  return rows.slice(2).map((row) =>
    row
      .trim()
      .replace(/^\||\|$/g, "")
      .split(/(?<!\\)\|/)
      .map((cell) => cell.replaceAll("\\|", "|").trim()),
  );
}
