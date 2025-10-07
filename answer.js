const fs = require('fs');

const WORD = 'XMAS';
const DIRS = [
  [-1, -1], [-1, 0], [-1, 1],
  [0, -1],           [0, 1],
  [1, -1],  [1, 0],  [1, 1],
];

function readGridFromFile(path) {
  const txt = fs.readFileSync(path, 'utf8');
  return txt
    .split(/\r?\n/)
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .map(line => line.split(''));
}

function countWord(grid, word) {
  const R = grid.length;
  if (R === 0) return 0;
  const C = grid[0].length;
  const L = word.length;
  let count = 0;

  for (let r = 0; r < R; r++) {
    for (let c = 0; c < C; c++) {
      if (grid[r][c] !== word[0]) continue;
      for (const [dr, dc] of DIRS) {
        let rr = r, cc = c;
        let matched = true;
        for (let k = 0; k < L; k++) {
          if (rr < 0 || rr >= R || cc < 0 || cc >= C || grid[rr][cc] !== word[k]) {
            matched = false;
            break;
          }
          rr += dr;
          cc += dc;
        }
        if (matched) count++;
      }
    }
  }
  return count;
}

function main() {
  const arg = process.argv[2];
  if (!arg) {
    console.error('Usage: node day4.js <input-file>');
    process.exit(2);
  }
  const grid = readGridFromFile(arg);
  const result = countWord(grid, WORD);
  console.log(result);
}

if (require.main === module) main();
