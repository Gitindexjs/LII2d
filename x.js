let l = [];

let s = [2, 1];

let p = 100;

let M = 50;

let d = [];

for (let i = 0; i < p; i++) {
  let I = 0;
  l = [];
  let IC = true;
  while (IC) {
    let t = [(2 * Math.random() - 1) * s[0], (2 * Math.random() + 1) * s[1]];
    for (let j = 0; j < l.length; j++) {
      let xI = (l[j][1] - t[1]) / (t[0] - l[j][0]);
      if (xI ** 2 + (l[j][0] * xI + l[j][1]) ** 2 > M ** 2) {
        IC = false;
        break;
      }
    }
    if (IC) {
      l.push([(2 * Math.random() - 1) * s[0], (2 * Math.random() + 1) * s[1]]);
      I++;
    }
  }
  d.push(I);
}

let md = (DV) => {
  let s = DV.reduce((acc, x) => acc + x);
  return s / DV.length;
};

let vd = (DV) => {
  return md(DV.map((x) => x ** 2)) - md(DV) ** 2;
};

d = d.sort((a, b) => a - b);

console.log(d, md(d), vd(d));
