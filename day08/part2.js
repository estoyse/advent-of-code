const SEED = "krtmwjgn";
const PASSWORD_START = 100000000000000 + 1268;
const PASSWORD_LENGTH = 16;

const blockStart = n => SEED.length + (n * (n - 1)) / 2;

function charAt(i) {
  while (i >= SEED.length) {
    let n = Math.floor((1 + Math.sqrt(1 + 8 * (i - SEED.length))) / 2);
    while (blockStart(n) > i) n--;
    while (blockStart(n + 1) <= i) n++;

    const j = i - blockStart(n);
    i = 2 * n - 2 - j;
  }
  return SEED[i];
}

function findPassword(start, length) {
  let result = "";
  for (let k = 0; k < length; k++) {
    result += charAt(start - 1 + k);
  }
  return result;
}

console.log(findPassword(PASSWORD_START, PASSWORD_LENGTH));
