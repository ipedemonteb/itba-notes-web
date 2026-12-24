import { readSubjects } from "./read-subjects.ts";
import type { Subject } from "./types.ts";

export type * from "./types.ts";

export const NOTES_DIR = process.env["NOTES_DIR"] ?? ".content";

let subjects: Promise<Subject[]> | undefined;

/** Read once per build. In development, every request reads the files again. */
export function getSubjects(): Promise<Subject[]> {
  if (import.meta.env.DEV) return readSubjects(NOTES_DIR);
  return (subjects ??= readSubjects(NOTES_DIR));
}
