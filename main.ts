// Machine-Written Warning Labels, One Line Each.
// The program writes one warning-label line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The label is fixed text, chosen before the build: a machine filing an
// honest complaint about the human who blames it for typos it watched
// them type. One sentence, one joke, punchline on the last three words.
const ENTRY =
  "WARNING: This human blames the machine for typos it watched them type.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
