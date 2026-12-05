const fs = require("fs");

const input = fs.readFileSync(0, "utf8").trim();
const lines = input.split("\n");

function minInstructions(code) {
  const n = code.length;
  for (let L = 1; L <= n; L++) {
    const seen = new Array(L).fill(null);
    let ok = true;
    for (let i = 0; i < n; i++) {
      const c = code[i];
      if (c === "?") continue;
      const r = i % L;
      if (seen[r] === null) seen[r] = c;
      else if (seen[r] !== c) {
        ok = false;
        break;
      }
    }
    if (ok) return L;
  }
  return Math.max(n, 1);
}

const part1 = lines.reduce((sum, line) => sum + minInstructions(line), 0);
const part2 = minInstructions(lines.join(""));

console.log("Part 1:", part1);
console.log("Part 2:", part2);
