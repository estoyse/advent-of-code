const fs = require("fs");

const input = fs.readFileSync(0, "utf8").trim();

function parse(text) {
  const adj = new Map();
  const link = (a, b) => {
    if (!adj.has(a)) adj.set(a, new Set());
    adj.get(a).add(b);
  };
  for (const line of text.trim().split("\n")) {
    const [a, rest] = line.trim().split("-");
    for (let b of rest.split(",")) {
      b = b.trim();
      if (b) {
        link(a, b);
        link(b, a);
      }
    }
  }
  return adj;
}

function bfs(adj, src) {
  const dist = new Map([[src, 0]]);
  const q = [src];
  for (let i = 0; i < q.length; i++) {
    const u = q[i];
    for (const v of adj.get(u)) {
      if (!dist.has(v)) {
        dist.set(v, dist.get(u) + 1);
        q.push(v);
      }
    }
  }
  return dist;
}

const getCorners = adj =>
  [...adj].filter(([, nb]) => nb.size === 2).map(([n]) => n);

function part1(adj) {
  const dists = getCorners(adj).map(c => bfs(adj, c));
  let best = null,
    bestVal = Infinity;
  for (const n of adj.keys()) {
    const m = Math.max(...dists.map(d => d.get(n)));
    if (m < bestVal) {
      bestVal = m;
      best = n;
    }
  }
  return best;
}

function part2(adj, query, targets) {
  const corners = getCorners(adj);
  const A = corners[0];
  const dA = bfs(adj, A);
  const B = corners.slice(1).sort((x, y) => dA.get(x) - dA.get(y))[0];
  const dB = bfs(adj, B);
  const M = dA.get(B); // N - 1

  const local = id => [
    (dA.get(id) + dB.get(id) - M) / 2,
    (dA.get(id) - dB.get(id) + M) / 2,
  ];

  const L = ["1", "2", "3"].map(local);

  for (const swap of [false, true]) {
    for (const sx of [1, -1]) {
      for (const sy of [1, -1]) {
        const f = ([r, c]) => {
          const [p, q] = swap ? [c, r] : [r, c];
          return [sx * p, sy * q];
        };
        const f1 = f(L[0]);
        const t = [targets[0][0] - f1[0], targets[0][1] - f1[1]];
        const g = lp => {
          const v = f(lp);
          return [v[0] + t[0], v[1] + t[1]];
        };
        if (
          L.every(
            (lp, i) => g(lp)[0] === targets[i][0] && g(lp)[1] === targets[i][1]
          )
        ) {
          return g(local(query)).join(",");
        }
      }
    }
  }
  return "no orientation matches";
}

const adj = parse(input);
console.log("Part 1:", part1(adj));
console.log(
  "Part 2:",
  part2(adj, "2026", [
    [47, 30],
    [29, 59],
    [56, 35],
  ])
);
