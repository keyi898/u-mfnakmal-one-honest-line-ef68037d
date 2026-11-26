import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const LINE = "'You know what I mean' — I don't. I never have. I've just been nodding in bullet points.";

function validateLine(line: string): void {
  if (line.length === 0) {
    throw new Error("Line must not be empty.");
  }
  if (line.trim().length === 0) {
    throw new Error("Line must not be whitespace only.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must not contain a newline or carriage return.");
  }
  const count = [...line].length;
  if (count < 1 || count > 200) {
    throw new Error(`Line must be 1 to 200 characters; got ${count}.`);
  }
}

async function main(): Promise<void> {
  validateLine(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  await mkdir(outDir, { recursive: true });
  const outPath = path.join(outDir, "entry.txt");
  await writeFile(outPath, LINE, "utf8");
}

await main();
