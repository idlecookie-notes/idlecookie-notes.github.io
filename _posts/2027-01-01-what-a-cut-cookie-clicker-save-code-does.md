---
layout: post
title: "What a cut Cookie Clicker save code does to your game"
description: "We cut a Cookie Clicker save code at 12 points and imported each piece over a good bakery. Most of them overwrote part of it before failing."
date: 2027-01-01 09:00:00 +0700
---

A Cookie Clicker save code that was cut short does not always fail cleanly. We imported 12 shortened codes over a good bakery. Nine of them stopped with an error after replacing part of that bakery, and three loaded without any warning. So look at the last characters of a code before you import it, and keep a copy of the bakery you have now. The [export and import steps](https://idlecookie.com/cookie-clicker-save) are the same for both.

## The test

The bakery being overwritten had 50 Cursors, 40 Grandmas, 25 Farms, 10 Mines and 3 upgrades. The code being imported came from a smaller one with 30 Cursors, 20 Grandmas, 10 Farms and 2 upgrades. We kept only the first part of that code, removed the `%21END%21` at the end, and passed it to the game's own import function.

| Kept | What the game did | Bakery afterwards |
|---|---|---|
| 5% | Error | New bank, old buildings |
| 10% and 15% | Error | New bank and buildings, old upgrades and achievements |
| 20% to 70% | Error | New bank, buildings and upgrades, old achievements |
| 80%, 90% and 99% | Loaded, no warning | The new bakery |

The game reads a code from left to right and writes each part into your bakery as it goes. When it runs into the cut it stops, and what it has already written stays. Saving after that keeps the mix: we exported the bakery right after a failed import, loaded that export, and the mixed bakery came back.

## The cuts that load are not harmless

From about 80% the import succeeds, because by then only the achievements are incomplete. We repeated the test with every second achievement unlocked, 322 in total, and counted what was left.

| Kept | Achievements after import |
|---|---|
| 78% | 6 |
| 80% | 34 |
| 85% | 106 |
| 90% | 180 |
| 95% | 252 |
| 98% | 295 |
| All of it | 322 |

The missing ones are at the end of the list. Milk comes from achievements, so losing them also lowers what your kittens make.

## Damage the game does not notice

- One character changed in the middle: loads, no warning. There is no checksum.
- `%21END%21` missing but the rest complete: loads. The marker is not needed, it only shows you that you have the whole code.
- A space and a line break in the middle: loads.

A cut can also be refused outright, with nothing changed. Base64 works in groups of four characters, and a group with only one character left cannot be read at all.

## A script that shows what is in a code

This tells you what a code holds without touching your game. Save the code as `save.txt` next to it and run it with Node. It needs no packages.

```js
const fs = require('fs');

// save.txt holds the text you copy from Options > Export save
const code = decodeURIComponent(fs.readFileSync('save.txt', 'utf8').trim());
const text = Buffer.from(code.split('!END!')[0], 'base64').toString('utf8');
const parts = text.split('|');

const run = parts[2].split(';');
const misc = parts[4].split(';');
console.log('Bakery  :', run[3]);
console.log('Started :', new Date(Number(run[0])).toISOString());
console.log('Bank    :', Number(misc[0]));
console.log('Baked   :', Number(misc[1]));

const names = ['Cursor', 'Grandma', 'Farm', 'Mine', 'Factory', 'Bank', 'Temple'];
parts[5].split(';').slice(0, names.length).forEach((entry, i) => {
  const [owned, bought, made, level] = entry.split(',');
  if (Number(bought)) console.log(names[i], { owned, bought, made, level });
});

// parts[6] has two characters per upgrade: unlocked, then bought
const upgrades = parts[6].match(/../g);
console.log('Upgrades bought:', upgrades.filter(u => u === '11').length, 'of', upgrades.length);
// parts[7] has one character per achievement
console.log('Achievements   :', [...parts[7]].filter(c => c === '1').length, 'of', parts[7].length);
```

For a small test bakery it prints:

```
Bakery  : Test
Started : 2026-12-26T14:19:22.440Z
Bank    : 44096
Baked   : 50000
Cursor { owned: '10', bought: '10', made: '0', level: '0' }
Grandma { owned: '5', bought: '5', made: '0', level: '0' }
Farm { owned: '3', bought: '3', made: '0', level: '0' }
Upgrades bought: 2 of 875
Achievements   : 4 of 643
```

If the script stops with an error, or the last line does not end in `of 643`, the code is cut. The number is the count of achievements in the version we tested, so a newer version of the game can have more.

The code is base64 text with ten sections split by `|`, and the script reads five of them. The [Cookie Clicker wiki](https://cookieclicker.wiki.gg/wiki/Save) lists every field in all ten.

The codes are long, so a missing end is easy to overlook. A new bakery already exports about 3,900 characters, since the game stores two characters for each of its 875 upgrades whether you own them or not.

*Tested on 26 December 2026 in the browser version of the game.*
