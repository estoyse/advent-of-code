const fs = require("fs");

const input = fs.readFileSync(0, "utf8").trim();

const treeMap = input
  .trim()
  .split(/\r?\n/)
  .map(line => line.split(""));

function countSquares(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  let count = 0;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (grid[row][col] !== "#") continue;

      for (let d = 1; row + d < rows && col + d < cols; d++) {
        if (
          grid[row + d][col] === "#" &&
          grid[row][col + d] === "#" &&
          grid[row + d][col + d] === "#"
        ) {
          count++;
        }
      }
    }
  }
  return count;
}

function countAllSquares(grid) {
  const rows = grid.length;
  const cols = grid[0].length;

  const isTree = (r, c) =>
    r >= 0 && r < rows && c >= 0 && c < cols && grid[r][c] === "#";

  let count = 0;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (grid[row][col] !== "#") continue;

      for (let dx = 1; col + dx < cols; dx++) {
        for (let dy = 0; dy <= col && row + dx + dy < rows; dy++) {
          if (
            isTree(row + dy, col + dx) &&
            isTree(row + dx + dy, col + dx - dy) &&
            isTree(row + dx, col - dy)
          ) {
            count++;
          }
        }
      }
    }
  }
  return count;
}

const part1 = countSquares(treeMap);
const part2 = countAllSquares(treeMap);

console.log("Part 1:", part1);
console.log("Part 2:", part2);
