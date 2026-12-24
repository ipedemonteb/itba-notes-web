export type Year = "1" | "2" | "3" | "4" | "5" | "e";

export type Section = "theory" | "practice" | "loose";

export interface ResourceLink {
  label: string;
  url: string;
}

export interface Assignment {
  kind: string;
  title: string;
  url: string | null;
}

export interface Unit {
  /** Path in the repo. Titles repeat across subjects, paths do not. */
  id: string;
  section: Section;
  /** Two digits, as written in the file name. Loose notes have none. */
  number: string | null;
  title: string;
  url: string;
  isEmpty: boolean;
}

export interface Subject {
  /** Folder path in the repo. */
  id: string;
  code: string;
  name: string;
  shortName: string;
  year: Year;
  term: string;
  credits: number;
  teachers: string[];
  links: ResourceLink[];
  assignments: Assignment[];
  units: Unit[];
  url: string;
}
