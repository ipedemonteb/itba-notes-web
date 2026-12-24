// Downloads the last commit of itba-notes to .content/. Only the notes, not the
// images, which take about 710 MB.
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";

const REPO = "https://github.com/ipedemonteb/itba-notes.git";
const DIR = ".content";

const git = (...args: string[]) =>
  execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] });
const gitInNotes = (...args: string[]) => git("-C", DIR, ...args);

if (!existsSync(`${DIR}/.git`)) {
  git("clone", "--quiet", "--depth=1", "--filter=blob:none", "--no-checkout", REPO, DIR);
}
gitInNotes("sparse-checkout", "set", "--no-cone", "/0[1-6].*/**/*.md");
gitInNotes("fetch", "--quiet", "--depth=1", "origin", "main");
gitInNotes("checkout", "--quiet", "--force", "--detach", "FETCH_HEAD");
console.log(`Notes at ${gitInNotes("log", "-1", "--format=%h, %cI").trim()}`);
