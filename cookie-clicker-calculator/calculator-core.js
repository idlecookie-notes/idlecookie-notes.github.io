/* Cookie Clicker: rank buildings by payback time from a save code.
 * Works in Node and in the browser. Nothing is sent anywhere.
 * Prices, formulas and upgrade ids were read from the web version 2.052 of the game.
 * Copyright (c) 2027 Idle Cookie. MIT License, see LICENSE. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CookieCalculator = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  // name, base price, base CpS, [tier upgrade id, unshackled tier id], unshackle id, fortune id, grandma type id, [synergy id, major building, minor building]
  var B = [
    ["Cursor",15,0.1,[],768,621,0,[[534,0,15]]],
    ["Grandma",100,1,[[7,787],[8,788],[9,789],[44,790],[110,791],[192,792],[294,793],[307,794],[428,795],[480,796],[506,797],[662,798],[700,799],[743,800],[840,863]],769,622,0,[[605,1,16]]],
    ["Farm",1100,8,[[10,787],[11,788],[12,789],[45,790],[111,791],[193,792],[295,793],[308,794],[429,795],[481,796],[507,797],[663,798],[701,799],[744,800],[841,863]],770,623,57,[[369,2,11],[370,2,6],[380,2,7],[385,2,10],[762,2,18]]],
    ["Mine",12000,47,[[16,787],[17,788],[18,789],[47,790],[113,791],[195,792],[296,793],[309,794],[430,795],[482,796],[508,797],[664,798],[702,799],[745,800],[842,863]],771,624,58,[[371,3,7],[372,3,8],[381,3,8],[383,3,9],[424,3,14]]],
    ["Factory",130000,260,[[13,787],[14,788],[15,789],[46,790],[112,791],[194,792],[297,793],[310,794],[431,795],[483,796],[509,797],[665,798],[703,799],[746,800],[843,863]],772,625,59,[[373,4,12],[374,4,11],[376,4,5],[382,4,8]]],
    ["Bank",1400000,1400,[[232,787],[233,788],[234,789],[235,790],[236,791],[237,792],[298,793],[311,794],[432,795],[484,796],[510,797],[666,798],[704,799],[747,800],[844,863]],773,626,250,[[375,5,10],[376,4,5],[384,5,9],[389,5,12]]],
    ["Temple",20000000,7800,[[238,787],[239,788],[240,789],[241,790],[242,791],[243,792],[299,793],[312,794],[433,795],[485,796],[511,797],[667,798],[705,799],[748,800],[845,863]],774,627,251,[[370,2,6],[377,6,10],[378,6,12],[392,6,13],[761,6,18]]],
    ["Wizard tower",330000000,44000,[[244,787],[245,788],[246,789],[247,790],[248,791],[249,792],[300,793],[313,794],[434,795],[486,796],[512,797],[668,798],[706,799],[749,800],[846,863]],775,628,252,[[371,3,7],[379,7,9],[380,2,7],[391,7,13]]],
    ["Shipment",5100000000,260000,[[19,787],[20,788],[21,789],[48,790],[114,791],[196,792],[301,793],[314,794],[435,795],[487,796],[513,797],[669,798],[707,799],[750,800],[847,863]],776,629,60,[[372,3,8],[381,3,8],[382,4,8],[387,8,11]]],
    ["Alchemy lab",75000000000,1600000,[[22,787],[23,788],[24,789],[49,790],[115,791],[197,792],[302,793],[315,794],[436,795],[488,796],[514,797],[670,798],[708,799],[751,800],[848,863]],777,630,61,[[379,7,9],[383,3,9],[384,5,9],[390,9,12]]],
    ["Portal",1000000000000,10000000,[[25,787],[26,788],[27,789],[50,790],[116,791],[198,792],[303,793],[316,794],[437,795],[489,796],[515,797],[671,798],[709,799],[752,800],[849,863]],778,631,62,[[375,5,10],[377,6,10],[385,2,10],[386,10,13],[696,10,17]]],
    ["Time machine",14000000000000,65000000,[[28,787],[29,788],[30,789],[51,790],[117,791],[199,792],[304,793],[317,794],[438,795],[490,796],[516,797],[672,798],[710,799],[753,800],[850,863]],779,632,63,[[369,2,11],[374,4,11],[387,8,11],[388,11,13],[859,11,19]]],
    ["Antimatter condenser",170000000000000,430000000,[[99,787],[100,788],[101,789],[102,790],[118,791],[200,792],[305,793],[318,794],[439,795],[491,796],[517,797],[673,798],[711,799],[754,800],[851,863]],780,633,103,[[373,4,12],[378,6,12],[389,5,12],[390,9,12],[443,12,14]]],
    ["Prism",2100000000000000,2900000000,[[175,787],[176,788],[177,789],[178,790],[179,791],[201,792],[306,793],[319,794],[440,795],[492,796],[518,797],[674,798],[712,799],[755,800],[852,863]],781,634,180,[[386,10,13],[388,11,13],[391,7,13],[392,6,13],[533,13,15]]],
    ["Chancemaker",26000000000000000,21000000000,[[416,787],[417,788],[418,789],[419,790],[420,791],[421,792],[422,793],[423,794],[441,795],[493,796],[519,797],[675,798],[713,799],[756,800],[853,863]],782,635,415,[[424,3,14],[443,12,14],[606,14,16]]],
    ["Fractal engine",310000000000000000,150000000000,[[522,787],[523,788],[524,789],[525,790],[526,791],[527,792],[528,793],[529,794],[530,795],[531,796],[532,797],[676,798],[714,799],[757,800],[854,863]],783,636,521,[[533,13,15],[534,0,15],[697,15,17]]],
    ["Javascript console",71000000000000000000,1100000000000,[[594,787],[595,788],[596,789],[597,790],[598,791],[599,792],[600,793],[601,794],[602,795],[603,796],[604,797],[677,798],[715,799],[758,800],[855,863]],784,637,593,[[605,1,16],[606,14,16],[860,16,19]]],
    ["Idleverse",1.2e+22,8300000000000,[[684,787],[685,788],[686,789],[687,790],[688,791],[689,792],[690,793],[691,794],[692,795],[693,796],[694,797],[695,798],[716,799],[759,800],[856,863]],785,698,683,[[696,10,17],[697,15,17]]],
    ["Cortex baker",1.9000000000000003e+24,64000000000000,[[730,787],[731,788],[732,789],[733,790],[734,791],[735,792],[736,793],[737,794],[738,795],[739,796],[740,797],[741,798],[742,799],[760,800],[857,863]],786,763,729,[[761,6,18],[762,2,18]]],
    ["You",5.4e+26,510000000000000,[[826,787],[827,788],[828,789],[829,790],[830,791],[831,792],[832,793],[833,794],[834,795],[835,796],[836,797],[837,798],[838,799],[839,800],[858,863]],864,861,825,[[859,11,19],[860,16,19]]]
  ];
  var GRANDMA_TYPES = [57,58,59,60,61,62,63,103,180,250,251,252,415,521,593,683,729,825], KITTENS = [31,32,54,108,187,291,320,321,322,425,442,462,494,613,641,646,766,865];
  var FINGERS = [[4, 5], [5, 10], [6, 20], [43, 20], [82, 20], [109, 20], [188, 20], [189, 20], [660, 20], [764, 20], [873, 20], [768, 25]];
  var PRESTIGE_POOL = { 768: 1, 717: 1, 718: 1, 285: 1 };
  var NOT_MILK = [70, 78, 93, 94, 95, 96, 97, 98, 99, 104, 159, 160, 207, 262, 271, 324, 367, 397, 463, 491, 597];

  function blank() {
    return { amt: B.map(function () { return 0; }), lvl: B.map(function () { return 0; }), up: {}, milk: 0, mode: 0, dragon: 0, aura: [0, 0], save: false };
  }
  var S = blank();

  function has(id) { return S.mode === 1 && PRESTIGE_POOL[id] ? 0 : (S.up[id] ? 1 : 0); }
  function aura(id) {
    var n = S.aura[0] === id || S.aura[1] === id ? 1 : 0;
    if ((S.aura[0] === 18 || S.aura[1] === 18) && S.dragon >= id + 4) n += 0.1;
    return n;
  }
  function tierMult(i, a) {
    var b = B[i], m = 1;
    b[3].forEach(function (t) {
      if (!has(t[0])) return;
      var x = 2;
      if (S.mode !== 1 && S.up[b[4]] && S.up[t[1]]) x += i === 1 ? 0.5 : (20 - i) * 0.1;
      m *= x;
    });
    b[7].forEach(function (s) {
      if (!has(s[0])) return;
      if (s[1] === i) m *= 1 + 0.05 * a[s[2]]; else if (s[2] === i) m *= 1 + 0.001 * a[s[1]];
    });
    if (b[5] && S.mode !== 1 && has(b[5])) m *= 1.07;
    if (b[6] && has(b[6])) m *= 1 + a[1] * 0.01 / (i - 1);
    return m;
  }
  // production of one building of type i, before the bonuses that apply to the whole bakery
  function each(i, a) {
    var total = a.reduce(function (x, y) { return x + y; }, 0), v, m = tierMult(i, a);
    if (i === 0) {
      var add = has(3) ? 0.1 : 0;
      FINGERS.forEach(function (f) { if (has(f[0])) add *= f[1]; });
      v = (0.1 * Math.pow(2, has(0) + has(1) + has(2)) + add * (total - a[0])) * m;
    } else if (i === 1) {
      GRANDMA_TYPES.forEach(function (g) { if (has(g)) m *= 2; });
      if (has(64)) m *= 4;
      if (has(67)) m *= 2;
      if (has(162)) m *= 2;
      if (has(470)) m *= 1.02;
      if (has(717)) KITTENS.forEach(function (k) { if (has(k)) m *= 1.29; });
      m *= 1 + aura(3) * 0.01 * (total - a[1]);
      v = (1 + (has(69) ? a[1] * 0.02 : 0) + (has(71) ? a[1] * 0.02 : 0) + (has(73) ? a[10] * 0.05 : 0)) * m;
      if (has(718)) v *= 1 + 0.05 * S.milk * (has(166) ? 1.05 : 1) * (1 + aura(1) * 0.05);
    } else v = B[i][2] * m;
    return S.mode === 1 ? v : v * (1 + S.lvl[i] * 0.01);
  }
  function sum(a) { var t = 0; for (var i = 0; i < a.length; i++) if (a[i]) t += a[i] * each(i, a); return t; }
  function price(i, n) {
    var p = B[i][1] * Math.pow(1.15, n);
    [160, 168, 223, 285].forEach(function (u) { if (has(u)) p *= 0.99; });
    if (S.mode !== 1 && has(638)) p *= 0.99;
    p *= 1 - aura(7) * 0.02;
    if (B[i][5] && S.mode !== 1 && has(B[i][5])) p *= 0.93;
    return Math.ceil(p);
  }
  function rank(a, bank, cps) {
    var now = sum(a), k = cps > 0 && now > 0 ? cps / now : 1;
    return B.map(function (b, i) {
      var c = a.slice(); c[i]++;
      var gain = (sum(c) - now) * k, p = price(i, a[i]);
      var wait = cps > 0 ? Math.max(p - bank, 0) / cps : 0;
      return { i: i, price: p, gain: gain, pay: p / gain, wait: wait, score: p / gain + wait };
    });
  }
  function best(r, a) {
    // an empty bakery makes nothing, so start with what 15 clicks can pay for
    if (!a.some(function (n) { return n > 0; })) return r[0];
    return r.reduce(function (x, y) { return y.score < x.score ? y : x; });
  }

  // save code (Options, Export save) to a plain state object
  function decode(code) {
    var full = unescape(code.replace(/\s+/g, ''));
    if (full.indexOf('!END!') < 0) throw new Error('cut');
    var raw = decodeURIComponent(atob(full.split('!END!')[0]).split('').map(function (c) { return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2); }).join(''));
    var p = raw.split('|');
    if (p.length < 8 || !(parseFloat(p[0]) >= 2.03)) throw new Error('old');
    var s = blank(), g = p[4].split(';'), i;
    p[5].split(';').forEach(function (x, j) {
      if (!x || j >= B.length) return;
      var q = x.split(','); s.amt[j] = parseInt(q[0], 10) || 0; s.lvl[j] = parseInt(q[3], 10) || 0;
    });
    for (i = 0; i * 2 + 1 < p[6].length; i++) if (p[6].charAt(i * 2 + 1) === '1') s.up[i] = 1;
    var ach = 0;
    for (i = 0; i < p[7].length; i++) if (p[7].charAt(i) === '1' && NOT_MILK.indexOf(i) < 0) ach++;
    s.milk = ach / 25; s.mode = parseInt(g[29], 10) || 0; s.dragon = parseInt(g[35], 10) || 0;
    s.aura = [parseInt(g[36], 10) || 0, parseInt(g[37], 10) || 0]; s.save = true;
    s.bank = parseFloat(g[0]) || 0;
    return s;
  }

  // state from decode(); cps is the number the game shows, 0 if unknown.
  // Without cps the order is right, but gain and pay leave out bonuses that apply to the whole bakery.
  function analyze(state, cps) {
    S = state;
    var r = rank(S.amt, S.bank || 0, cps || 0), top = best(r, S.amt);
    return {
      best: B[top.i][0],
      buildings: r.map(function (x) {
        return { name: B[x.i][0], owned: S.amt[x.i], price: x.price, gain: x.gain, payback: x.pay, wait: x.wait };
      })
    };
  }

  // the next n purchases, one after another
  function plan(state, cps, n) {
    S = state;
    var a = S.amt.slice(), bank = S.bank || 0, c = cps || 0, list = [];
    for (var k = 0; k < (n || 10); k++) {
      var y = best(rank(a, bank, c), a);
      if (c > 0) { bank = Math.max(bank - y.price, 0); c += y.gain; }
      a[y.i]++;
      list.push(B[y.i][0]);
    }
    return list;
  }

  return { decode: decode, analyze: analyze, plan: plan, names: B.map(function (b) { return b[0]; }) };
});
