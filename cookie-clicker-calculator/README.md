# Cookie Clicker calculator: which building to buy next

This script reads a Cookie Clicker save code and ranks all 20 buildings by payback time: the price of the next one divided by the cookies per second it would add. If you pass your production, it also counts the time you still need to save up.

There is a [version with a form](https://idlecookie.com/cookie-clicker-calculator) on Idle Cookie, the fan site this code was written for.

## Run it

You need Node 16 or later. There is nothing to install.

```
node cli.js example-save.txt 25222
```

`25222` is the cookies per second the game showed for the example save. To use your own bakery, open Options in the game, click Export save, and put the whole code in a text file.

## Use it in your own script

```js
const calc = require('./calculator-core.js');

const state = calc.decode(saveCode);        // throws if the code is cut off
const result = calc.analyze(state, 25222);  // the second value is your cookies per second

result.best;          // name of the building to buy
result.buildings[1];  // { name, owned, price, gain, payback, wait }, times in seconds
calc.plan(state, 25222, 10);  // the next ten purchases
```

In a browser, load `calculator-core.js` with a script tag and use `CookieCalculator`.

## What the save code gives you

`decode` reads the buildings, their levels, owned upgrades, the bank, dragon auras and the achievements that count toward milk. The code does not hold your current cookies per second, so you have to pass that yourself. Without it the order ignores saving time, and `gain` and `payback` leave out bonuses that apply to the whole bakery.

## How it was checked

We built 300 random bakeries in the web version of the game (2.052), exported each save, and compared this script with the game's own numbers. All 6,000 prices matched, and the best buy was the same in all 300.

## What it does not cover

- Upgrades. It compares buildings only, and an upgrade is often the better buy.
- The Garden and Pantheon minigames, which can change prices and production.
- Temporary effects such as a Frenzy or a seasonal discount.

## License

The code is under the MIT License. Cookie Clicker is made by Orteil and Opti. This is an unofficial fan project, not affiliated with DashNet.
