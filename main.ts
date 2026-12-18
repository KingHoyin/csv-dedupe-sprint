// Fastest CSV Dedupe Sprint in Node
// Reads CSV text and writes it back with exact duplicate data rows
// removed: the header is printed once unchanged, the first occurrence
// of each row wins, original order is kept, rows compare as whole
// lines, a single trailing empty line is ignored, and every output
// line ends in a newline.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export function solve(text: string): string {
  if (text === "") return "";
  const lines = text.split("\n");
  // A final newline produces one trailing empty element; drop it.
  if (lines[lines.length - 1] === "") lines.pop();

  const seen = new Set<string>();
  const out: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    if (line.charCodeAt(line.length - 1) === 13) line = line.slice(0, -1); // CRLF
    if (i === 0) {
      out.push(line); // header, unchanged, exactly once
    } else if (!seen.has(line)) {
      seen.add(line);
      out.push(line);
    }
  }
  return out.join("\n") + "\n";
}

function main(): void {
  // Grader file mode: /input/<id>.in -> /output/<id>.out
  if (existsSync("/input")) {
    const names = readdirSync("/input").filter((f) => f.endsWith(".in"));
    if (names.length > 0) {
      mkdirSync("/output", { recursive: true });
      for (const name of names) {
        const answer = solve(readFileSync(join("/input", name), "utf8"));
        writeFileSync(join("/output", name.slice(0, -3) + ".out"), answer);
      }
      return;
    }
  }
  process.stdout.write(solve(readFileSync(0, "utf8")));
}

main();
