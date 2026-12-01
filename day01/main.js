const fs = require("fs");

const input = fs.readFileSync(0, "utf8").trim();

const counts = countIds(input);
console.log("Part 1:", part1(counts));
console.log("Part 2:", part2(counts));

function countIds(input) {
  const counts = new Map();
  for (const id of input.split("\n")) {
    counts.set(id, (counts.get(id) || 0) + 1);
  }
  return [...counts];
}

// Product of the 3 most repeated ids
function part1(counts) {
  return productOfTop3([...counts].sort((a, b) => b[1] - a[1]));
}

// Product of the 3 least repeated ids
function part2(counts) {
  return productOfTop3([...counts].sort((a, b) => a[1] - b[1]));
}

function productOfTop3(sorted) {
  return sorted.slice(0, 3).reduce((product, [id]) => product * Number(id), 1);
}
