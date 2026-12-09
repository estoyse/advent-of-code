const fs = require("fs");

const input = fs.readFileSync(0, "utf8").trim().split(/\r?\n/);

function parse(instructions) {
  const result = [];

  for (let instruction of instructions) {
    if (instruction.indexOf("is at") !== -1) {
      const [location, rest] = instruction.split("is at");
      result.push({
        location: location.trim(),
        type: "absolute",
        coordinates: rest.trim().split(",").map(Number),
      });
      continue;
    }
    if (instruction.indexOf("from") !== -1) {
      const temp = instruction.split(" ");
      result.push({
        location: temp[0],
        type: "relative",
        dloc: temp[2].split(",").map(Number),
        relativeTo: temp[4],
      });
      continue;
    }
    if (instruction.indexOf("is between") !== -1) {
      const temp = instruction.split(" ");
      result.push({
        location: temp[0],
        type: "between",
        relativeTo: [temp[3], temp[5]],
      });
      continue;
    }
    console.log("UNPARSED:", JSON.stringify(instruction));
  }
  return result;
}

const instructions = parse(input);

const index = new Map();
const idx = name => {
  if (!index.has(name)) index.set(name, index.size);
  return index.get(name);
};
for (const e of instructions) {
  idx(e.location);
  if (e.type === "relative") idx(e.relativeTo);
  if (e.type === "between") e.relativeTo.forEach(idx);
}

const n = index.size;
const w = n + 2;

const rows = instructions.map(e => {
  const row = new Float64Array(w);
  const loc = idx(e.location);

  if (e.type === "absolute") {
    row[loc] = 1;
    row[n] = e.coordinates[0];
    row[n + 1] = e.coordinates[1];
  } else if (e.type === "relative") {
    row[loc] += 1;
    row[idx(e.relativeTo)] -= 1;
    row[n] = e.dloc[0];
    row[n + 1] = e.dloc[1];
  } else {
    row[loc] += 2;
    row[idx(e.relativeTo[0])] -= 1;
    row[idx(e.relativeTo[1])] -= 1;
  }
  return row;
});

const EPS = 1e-9;
const pivotRowOfCol = new Array(n).fill(-1);
let r = 0;

for (let c = 0; c < n && r < rows.length; c++) {
  let best = r;
  for (let i = r + 1; i < rows.length; i++) {
    if (Math.abs(rows[i][c]) > Math.abs(rows[best][c])) best = i;
  }
  if (Math.abs(rows[best][c]) < EPS) continue;

  [rows[r], rows[best]] = [rows[best], rows[r]];

  const pivot = rows[r][c];
  for (let j = c; j < w; j++) rows[r][j] /= pivot;

  for (let i = 0; i < rows.length; i++) {
    if (i === r) continue;
    const factor = rows[i][c];
    if (Math.abs(factor) < EPS) continue;
    for (let j = c; j < w; j++) rows[i][j] -= factor * rows[r][j];
  }

  pivotRowOfCol[c] = r;
  r++;
}

function lookup(name) {
  const c = index.get(name);
  const pr = pivotRowOfCol[c];
  return [rows[pr][n], rows[pr][n + 1]];
}

console.log("Part 1: ", lookup("SHOVEL"));
console.log("Part 2: ", lookup("X"));
