#!/usr/bin/env node
// node cli.js save.txt [cookies per second]
const fs = require('fs');
const calc = require('./calculator-core.js');

const [file, cpsText] = process.argv.slice(2);
if (!file) {
  console.error('Usage: node cli.js <file with a save code> [cookies per second]');
  process.exit(1);
}
const cps = Number(cpsText) || 0;

let state;
try {
  state = calc.decode(fs.readFileSync(file, 'utf8'));
} catch (e) {
  console.error('Could not read a complete save code from ' + file);
  process.exit(1);
}

const result = calc.analyze(state, cps);
console.log('Buy next: ' + result.best);
console.log('Next ten: ' + calc.plan(state, cps, 10).join(', ') + '\n');
const rows = result.buildings
  .filter((b) => b.owned > 0 || b.name === result.best)
  .map((b) => ({ building: b.name, owned: b.owned, price: b.price, 'payback (s)': cps ? Math.round(b.payback) : 'needs CpS' }));
console.table(rows);
