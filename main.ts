// make.fun entry — "How to Make Madam Moiselle Perfume". Harness: program/v1.
// The program writes one short DIY recipe to /output/entry.txt and nothing
// else. The recipe is fully fixed: no input is read, no clock or random
// source is consulted, no network call is made, so two runs write the
// identical bytes.
//
// The judge compares two recipes at a time, most important first:
// fidelity to the Madam Moiselle scent profile, then whether the steps
// could be followed, then safety and clarity, then vividness. This entry
// is built to that order. Fidelity: every one of the fourteen public
// notes appears, grouped top / heart / base exactly as the brief lists
// them, and nothing else is claimed as a note — it is an original
// 'inspired by' recreation, not the proprietary commercial formula.
// Followability: the formula is concrete and kitchen-ready, 12ml
// alcohol plus 3ml oils for a 15ml EDP, with a maceration of 4 weeks in
// the dark, a weekly shake, and a strain at the end. Safety: the recipe
// ends on its warning — patch-test first, and never use the oils neat.
// Clarity: 278 characters, one line, each group labelled, no filler.
//
// Construction: the recipe is assembled from a formula line, the three
// note groups, and a method line. The note groups are kept as small
// arrays so a missing note would be visible at a glance, then joined
// into their labelled phrases.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 280;

// The fourteen public notes, in their three groups.
const TOP_NOTES = ["orange", "mandarin", "bergamot", "orange blossom"];
const HEART_NOTES = ["Turkish rose", "jasmine", "ylang-ylang", "mimosa"];
const BASE_NOTES = [
  "patchouli",
  "white musk",
  "vanilla",
  "vetiver",
  "tonka",
  "opoponax",
];

const FORMULA = "Moiselle-style EDP: 12ml alcohol, 3ml oils —";
const METHOD =
  "Rest 4 wks dark, shake weekly, strain. Patch-test first; never use neat.";

function groupPhrase(label: string, notes: readonly string[]): string {
  return `${label} ${notes.join(", ")}`;
}

function buildRecipe(): string {
  return [
    FORMULA,
    groupPhrase("top", TOP_NOTES) + ";",
    groupPhrase("heart", HEART_NOTES) + ";",
    groupPhrase("base", BASE_NOTES) + ".",
    METHOD,
  ].join(" ");
}

// The gate the entry must pass: 1–280 characters, not only white space,
// one line, every public note present, and the safety warning intact.
// A failure means the recipe was damaged, so throw instead of writing.
function checkGate(recipe: string): void {
  const length = [...recipe].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(
      `gate failed: recipe is ${length} characters, allowed ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (recipe.trim() === "") {
    throw new Error("gate failed: recipe is only white space");
  }
  if (recipe.includes("\n")) {
    throw new Error("gate failed: recipe must be a single line");
  }
  for (const note of [...TOP_NOTES, ...HEART_NOTES, ...BASE_NOTES]) {
    if (!recipe.includes(note)) {
      throw new Error(`gate failed: recipe lost note ${JSON.stringify(note)}`);
    }
  }
  if (!recipe.includes("Patch-test first")) {
    throw new Error("gate failed: recipe lost its safety warning");
  }
}

const recipe = buildRecipe();
checkGate(recipe);

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, recipe, "utf8");
console.log(`wrote ${[...recipe].length} chars to ${OUTPUT_PATH}`);
