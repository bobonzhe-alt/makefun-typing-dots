import { mkdirSync, writeFileSync } from "node:fs";

// Triple twist on the vanished dots, landed on a small true-to-life detail.
const line =
  "Three minutes of dots, then nothing: dumped, spared, or outbid — and I'm just eating toast over the sink in yesterday's socks.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  // Stdout still carries the line if /output is not writable.
}

console.log(line);
