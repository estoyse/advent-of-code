const SEED = "krtmwjgn";
const PASSWORD_START = 100000000000000 + 1268;
const PASSWORD_LENGTH = 16;

let n = 1;

function findPassword(seed, n) {
  if (seed.length >= PASSWORD_LENGTH + PASSWORD_START) {
    return seed.substring(
      PASSWORD_START - 1,
      PASSWORD_LENGTH + PASSWORD_START - 1
    );
  }

  const newText = seed
    .substring(n - 1, n - 1 + n)
    .split("")
    .reverse()
    .join("");

  const nextSeed = seed + newText;

  return findPassword(nextSeed, n + 1);
}

const result = findPassword(SEED, n);

console.log(result);
