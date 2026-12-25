import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { sentence } from "./sentence.ts";

export function validateSentence(value: string): string {
  if (value.length < 1 || value.length > 199) {
    throw new Error(`Sentence must be 1-199 characters; got ${value.length}.`);
  }
  if (value !== value.trimEnd()) {
    throw new Error("Sentence must not end with whitespace.");
  }
  return value;
}

export async function main(): Promise<void> {
  const outputPath = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");
  const entry = validateSentence(sentence);
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, entry, "utf8");
  console.log(`Wrote ${entry.length} chars to ${outputPath}`);
}

const invoked = process.argv[1] ? pathToFileURL(resolve(process.argv[1])).href : "";
if (import.meta.url === invoked) {
  await main();
}