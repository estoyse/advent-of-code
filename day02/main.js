const fs = require("fs");

const input = fs.readFileSync(0, "utf8").trim();
const COLORS = "roygbv";

function totalDistance(program) {
  let position = 0;
  let total = 0;

  for (let ch of program.split("")) {
    const target = COLORS.indexOf(ch);
    total += ((((target - position - 1) % 6) + 6) % 6) + 1;
    position = target;
  }
  return total;
}

function bestDistance(program) {
  const count = [0, 0, 0, 0, 0, 0];
  for (const ch of program) {
    const i = COLORS.indexOf(ch);
    count[i]++;
  }

  let position = 0;
  let total = 0;

  for (let step = 0; step < program.length; step++) {
    for (let d = 6; d >= 1; d--) {
      const target = (position + d) % 6;
      if (count[target] > 0) {
        count[target]--;
        total += d;
        position = target;
        break;
      }
    }
  }
  return total;
}

let part1 = totalDistance(input);
let part2 = bestDistance(input);

console.log("Part 1:", part1);
console.log("Part 2:", part2);
