const fs = require("fs");

const input = fs.readFileSync(0, "utf8").trim();

const MAX_PRESSES = 3;
const MAX_DIGITS = 4;

function press(value, button, limit = Infinity) {
  const b = button.slice(1, -1);
  let r;
  if (b.includes("->")) {
    const [from, to] = b.split("->");
    r = +String(value).replaceAll(from, to);
  } else if (b.startsWith("*")) r = value * +b.slice(1);
  else if (b.startsWith("/")) r = Math.floor(value / +b.slice(1));
  else if (b === "oct") r = +value.toString(8);
  else if (b === "bksp") r = Math.floor(value / 10);
  else r = +(String(value) + b);

  return r > limit ? value : r;
}

const parse = input => input.trim().split(/\s+/);
const sum = set => [...set].reduce((a, b) => a + b, 0);

function part1(input) {
  const buttons = parse(input);
  const seen = new Set([0]);
  let frontier = new Set([0]);
  for (let i = 0; i < MAX_PRESSES; i++) {
    const next = new Set();
    for (const v of frontier) for (const b of buttons) next.add(press(v, b));
    next.forEach(v => seen.add(v));
    frontier = next;
  }
  return sum(seen);
}

function part2(input) {
  const buttons = parse(input);
  const limit = 10 ** MAX_DIGITS - 1;
  const seen = new Set([0]);
  const queue = [0];
  while (queue.length) {
    const v = queue.pop();
    for (const b of buttons) {
      const n = press(v, b, limit);
      if (!seen.has(n)) {
        seen.add(n);
        queue.push(n);
      }
    }
  }
  return sum(seen);
}

console.log("Part 1:", part1(input));
console.log("Part 2:", part2(input));
