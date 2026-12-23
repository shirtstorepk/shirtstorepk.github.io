/* Kit designer ke pattern. Har pattern poori flat shirt par banta hai: 0,0 = gale ka beech, naap metres mein.
   A = pattern ka pehla rang, B = doosra rang, z = pattern ka size. */
const KIT = (() => {
  const rnd = n => () => { n |= 0; n = n + 0x6D2B79F5 | 0; let t = Math.imul(n ^ n >>> 15, 1 | n); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const blend = (p, q, t) => "#" + [16, 8, 0].map(s => Math.round((parseInt(p.slice(1), 16) >> s & 255) * (1 - t) + (parseInt(q.slice(1), 16) >> s & 255) * t).toString(16).padStart(2, "0")).join("");
  const poly = (x, c, pts) => { x.fillStyle = c; x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); x.fill(); };
  const box = (x, c, a, b, w, h) => { x.fillStyle = c; x.fillRect(a, b, w, h); };
  const line = (x, c, w, pts) => { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); };
  const PAT = {
    plain: ["Plain", () => {}],
    stripes: ["Stripes", (x, A, B, z) => { const w = .068 * z; for (let i = -9; i <= 9; i++) { const c = i * 2 * w; box(x, A, c - w / 2, -.1, w, 1); box(x, B, c - w / 2 - .003, -.1, .006, 1); box(x, B, c + w / 2 - .003, -.1, .006, 1); } }],
    pins: ["Pinstripes", (x, A, B, z) => { const g = .034 * z; for (let i = -40; i <= 40; i++) box(x, i % 2 ? B : A, i * g - .002, -.1, .004, 1); }],
    hoops: ["Hoops", (x, A, B, z) => { const w = .062 * z; for (let y = .1, i = 0; y < .8; y += w * 2, i++) { box(x, A, -1, y, 2, w); box(x, B, -1, y + w, 2, w * .22); } }],
    halves: ["Halves", (x, A, B, z) => { box(x, A, 0, -.1, 1, 1); box(x, B, -.007 * z, -.1, .014 * z, 1); }],
    quarters: ["Quarters", (x, A, B, z) => { box(x, A, 0, -.1, 1, .45); box(x, A, -1, .35, 1, 1); box(x, B, -.005 * z, -.1, .01 * z, 1); box(x, B, -1, .35 - .005 * z, 2, .01 * z); }],
    sash: ["Sash", (x, A, B, z) => { x.save(); x.translate(0, .32); x.rotate(.86); const w = .11 * z; box(x, B, -1, -w / 2 - .014, 2, w + .028); box(x, A, -1, -w / 2, 2, w); x.restore(); }],
    band: ["Chest band", (x, A, B, z) => { const w = .11 * z; box(x, B, -1, .245 - w / 2 - .022, 2, .011); box(x, A, -1, .245 - w / 2, 2, w); box(x, B, -1, .245 + w / 2 + .011, 2, .011); }],
    chevron: ["Chevron", (x, A, B, z) => { const w = .052 * z; for (let i = 0; i < 3; i++) { const y = .13 + i * w * 1.5; poly(x, i % 2 ? B : A, [[-.6, y - .3], [0, y + .1], [.6, y - .3], [.6, y - .3 + w], [0, y + .1 + w], [-.6, y - .3 + w]]); } }],
    checks: ["Checks", (x, A, B, z) => { const w = .062 * z; for (let j = -2; j * w < .8; j++) for (let i = -14; i < 14; i++) if ((i + j) & 1) box(x, j & 1 ? A : B, i * w, j * w, w + .0004, w + .0004); }],
    diamonds: ["Diamonds", (x, A, B, z) => { const w = .068 * z, h = .1 * z; for (let j = -1; j * h < .9; j++) for (let i = -12; i <= 12; i++) if (!((i + j) & 1)) poly(x, i & 1 ? A : B, [[i * w, (j - .9) * h], [(i + .9) * w, j * h], [i * w, (j + .9) * h], [(i - .9) * w, j * h]]); }],
    zigzag: ["Zigzag", (x, A, B, z) => { const w = .05 * z; x.lineJoin = "miter"; for (let j = 0; j * w * 1.9 < .95; j++) { const p = []; for (let i = -16; i <= 16; i++) p.push([i * w, .02 + j * w * 1.9 + (i & 1 ? w * .8 : 0)]); line(x, j % 2 ? B : A, w * .62, p); } }],
    waves: ["Waves", (x, A, B, z) => { for (let j = 0; j * .06 * z < .85; j++) { const p = []; for (let q = -.8; q <= .8; q += .01) p.push([q, .06 + j * .06 * z + Math.sin(q * 17 / z + j * .55) * .021 * z]); line(x, j % 3 === 1 ? B : A, .024 * z, p); } }],
    fade: ["Fade", (x, A, B, z) => { const g = x.createLinearGradient(0, .1, 0, .7), m = Math.min(.8, .55 * z); g.addColorStop(0, A + "00"); g.addColorStop(m, A); g.addColorStop(1, B); x.fillStyle = g; x.fillRect(-1, -.1, 2, 1); }],
    halftone: ["Dots", (x, A, B, z) => { const g = .031 * z; for (let j = 0; j * g < .8; j++) for (let i = -30; i <= 30; i++) { const y = .04 + j * g, r = g * .62 * Math.min(1, Math.max(0, (y - .08) / .58)); if (r < .001) continue; x.fillStyle = y > .46 ? B : A; x.beginPath(); x.arc((i + (j & 1) / 2) * g, y, r, 0, 7); x.fill(); } }],
    rays: ["Rays", (x, A, B, z) => { const n = Math.round(14 / z) * 2; for (let i = 0; i < n; i++) if (!(i & 1)) { const a = i / n * 2 * Math.PI, b = (i + 1) / n * 2 * Math.PI; poly(x, i % 4 ? B : A, [[0, .3], [2 * Math.cos(a), .3 + 2 * Math.sin(a)], [2 * Math.cos(b), .3 + 2 * Math.sin(b)]]); } }],
    shards: ["Shards", (x, A, B, z, C) => { const r = rnd(11), g = .105 * z, n = Math.ceil(.8 / g), P = {}, all = [A, B, C, blend(A, C, .5), blend(B, C, .5), A]; for (let j = -1; j < n + 2; j++) for (let i = -n - 1; i <= n + 1; i++) P[i + "," + j] = [(i + (r() - .5) * .8) * g, (j + (r() - .5) * .8) * g];
      x.lineWidth = .001; for (let j = -1; j < n + 1; j++) for (let i = -n - 1; i <= n; i++) { const a = P[i + "," + j], b = P[i + 1 + "," + j], c = P[i + "," + (j + 1)], d = P[i + 1 + "," + (j + 1)]; for (const t of [[a, b, c], [b, d, c]]) { const k = all[Math.floor(r() * all.length)]; poly(x, k, t); x.strokeStyle = k; x.stroke(); } } }],
    camo: ["Camo", (x, A, B, z, C) => { const r = rnd(5); [A, B, blend(A, "#101014", .35)].forEach(c => { x.fillStyle = c; for (let i = 0; i < 46 / z; i++) { const cx = (r() - .5) * 1.5, cy = r() * .8, s = (.03 + r() * .035) * z, n = 9, p = []; for (let k = 0; k < n; k++) { const a = k / n * 2 * Math.PI, q = s * (.55 + r() * .9); p.push([cx + Math.cos(a) * q * 1.6, cy + Math.sin(a) * q * .8]); } x.beginPath(); for (let k = 0; k <= n; k++) { const a = p[k % n], b = p[(k + 1) % n], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; k ? x.quadraticCurveTo(a[0], a[1], m[0], m[1]) : x.moveTo(m[0], m[1]); } x.fill(); } }); }],
    brush: ["Brush", (x, A, B, z) => { const r = rnd(8); x.save(); x.translate(0, .33); x.rotate(-.5); x.lineCap = "round"; for (let k = -2; k <= 2; k++) for (let i = 0; i < 34; i++) { const y = k * .125 * z + (r() - .5) * .07 * z, a = -.5 + r() * .22, b = .5 - r() * .22; line(x, k & 1 ? B : A, .002 + r() * .009, [[a, y], [0, y + (r() - .5) * .008], [b, y + (r() - .5) * .012]]); } x.restore(); }],
    sides: ["Side panels", (x, A, B, z) => { for (const d of [1, -1]) { const e = .275 - .075 * z, p = (o, c) => { x.fillStyle = c; x.beginPath(); x.moveTo(d * .29, .2); x.quadraticCurveTo(d * (e - o), .42, d * (e + .02 - o), .75); x.lineTo(d * .4, .75); x.lineTo(d * .4, .2); x.fill(); }; p(.009, B); p(0, A); } }],
    yoke: ["Shoulders", (x, A, B, z) => { const y = .1 * z, p = (o, c) => poly(x, c, [[-1, -.1], [1, -.1], [1, y + .11 + o], [.26, y + .06 + o], [0, y + .09 + o], [-.26, y + .06 + o], [-1, y + .11 + o]]); p(.012, B); p(0, A); }],
  };
  const FONTS = { bold: ["Bold", "900 100px Archivo, Arial, sans-serif"], tall: ["Tall", "400 100px Anton, Impact, sans-serif"], college: ["College", "400 100px Graduate, Georgia, serif"], marker: ["Marker", "400 100px 'Permanent Marker', cursive"] };
  // text lines: [naam, font, kaun se weight]
  const TYPE = { modern: ["Modern", "Archivo", [300, 400, 700, 900]], clean: ["Clean", "Montserrat", [300, 400, 700, 900]], classic: ["Classic", "Playfair Display", [400, 700, 900]], slab: ["Slab", "Roboto Slab", [300, 400, 700, 900]], narrow: ["Narrow", "Oswald", [300, 400, 700]], tall: ["Tall", "Anton", [400, 700]], college: ["College", "Graduate", [400, 700]], future: ["Future", "Orbitron", [400, 700, 900]], script: ["Script", "Dancing Script", [400, 700]], brush: ["Brush", "Pacifico", [400, 700]], hand: ["Hand", "Caveat", [400, 700]], marker: ["Marker", "Permanent Marker", [400, 700]], typed: ["Typed", "Courier Prime", [400, 700]], urdu: ["اردو", "Noto Nastaliq Urdu", [400, 700]] };
  const face = l => `${l.i ? "italic " : ""}${l.w} 100px "${TYPE[l.f][1]}", Archivo, "Noto Nastaliq Urdu", sans-serif`;
  // long text wraps at the chosen size; everything gets smaller together only when it would reach the hem
  const WIDE = .37, lead = l => l.s * (l.f === "urdu" ? 2 : 1.22);
  const wrap = (x, l, k) => { x.font = face(l); const cut = max => { const rows = []; let row = ""; for (const w of l.t.trim().split(/\s+/)) { const t = row ? row + " " + w : w; if (row && x.measureText(t).width > max) { rows.push(row); row = w; } else row = t; } rows.push(row); return rows; }; let max = WIDE / (l.s * k / 100), best = cut(max); for (let i = 0; i < 12 && best.length > 1; i++) { max *= .95; const t = cut(max); if (t.length > best.length || t.some(q => x.measureText(q).width > max)) break; best = t; } return best; };
  const write = (x, list, y) => { y = Math.min(y, .5); const room = .665 - y; let k = 1, rows, sum;
    x.save(); for (let i = 0; i < 40; i++) { rows = list.map(l => wrap(x, l, k)); sum = k * list.reduce((n, l, j) => n + lead(l) * rows[j].length, 0); if (sum <= room) break; k *= Math.max(.8, Math.min(.98, Math.sqrt(room / sum))); } x.restore();
    list.forEach((l, j) => rows[j].forEach(t => { y += lead(l) * k; x.save(); x.font = face(l); x.direction = /[\u0590-\u08ff]/.test(t) ? "rtl" : "ltr"; x.textAlign = "center"; const w = x.measureText(t).width || 1, q = Math.min(l.s * k / 100, WIDE / w); x.translate(l.x, y - l.s * k * (l.f === "urdu" ? .75 : .24) + l.y); x.scale(q, q);
      if (l.o) { const n = parseInt(l.c.slice(1), 16), light = .3 * (n >> 16) + .59 * (n >> 8 & 255) + .11 * (n & 255) > 128; x.lineJoin = "round"; x.lineWidth = l.w < 700 ? 8 : 11; x.strokeStyle = light ? "#141418" : "#ffffff"; x.strokeText(t, 0, 0); if (l.u) x.strokeRect(-w / 2, 13, w, 6); }
      x.fillStyle = l.c; x.fillText(t, 0, 0); if (l.u) x.fillRect(-w / 2, 13, w, 6); x.restore(); })); };
  const SLEEVES = { plain: "Plain", same: "Same as body", stripe: "Long stripe", hoops: "Bands" };
  // colours of one shirt: body, pattern 1, pattern 2, sleeves, cuffs, collar, text
  const MIX = [["#d8291b", "#f3f1ec", "#1d1e23", "#f3f1ec", "#d8291b", "#1d1e23", "#1d1e23"], ["#1b3fbf", "#f0b417", "#f3f1ec", "#1b3fbf", "#f0b417", "#f0b417", "#f3f1ec"], ["#0f6b46", "#f3f1ec", "#f0b417", "#0f6b46", "#f3f1ec", "#f3f1ec", "#f3f1ec"], ["#1d1e23", "#e8641b", "#6d717c", "#1d1e23", "#e8641b", "#e8641b", "#f3f1ec"], ["#8fc7ee", "#f3f1ec", "#14264d", "#8fc7ee", "#14264d", "#14264d", "#14264d"], ["#6b1530", "#8fc7ee", "#f3f1ec", "#8fc7ee", "#6b1530", "#8fc7ee", "#f3f1ec"], ["#f3f1ec", "#5a2c91", "#f2a0ba", "#5a2c91", "#f2a0ba", "#5a2c91", "#1d1e23"], ["#f2a0ba", "#1d1e23", "#f3f1ec", "#1d1e23", "#f2a0ba", "#1d1e23", "#1d1e23"], ["#14264d", "#13a08f", "#f3f1ec", "#13a08f", "#14264d", "#f3f1ec", "#f3f1ec"], ["#f0b417", "#0f6b46", "#1d1e23", "#0f6b46", "#f0b417", "#0f6b46", "#1d1e23"]];

  const geo = kind => { const an = (kind === "long" ? 30 : 28) * Math.PI / 180; return { an, L: kind === "long" ? .56 : .235, O: kind === "long" ? .115 : .195 }; };
  const paint = (x, s, back, kind) => {
    x.save(); if (back) x.scale(-1, 1); x.lineCap = "butt"; (PAT[s.pat] || PAT.plain)[1](x, s.a, s.b, s.z, s.color); x.restore();
    const { an, L, O } = geo(kind);
    for (const d of [1, -1]) { x.save(); x.scale(d, 1); x.beginPath(); x.moveTo(.232, -.1); x.lineTo(.232, .04); x.quadraticCurveTo(.222, .16, .275, .285); x.lineTo(.285, .295); x.lineTo(.285, 1); x.lineTo(2, 1); x.lineTo(2, -.1); x.clip();
      if (s.sm !== "same") box(x, s.slv, 0, -.1, 2, 1.1);
      x.translate(.232, .046); x.rotate(an);
      if (s.sm === "stripe") { box(x, s.a, -.1, -.03, 1, .06); box(x, s.b, -.1, .038, 1, .009); }
      if (s.sm === "hoops") { box(x, s.a, L * .42, -.1, .042, .6); box(x, s.b, L * .42 + .054, -.1, .014, .6); }
      box(x, s.cuff, L - .028, -.1, .2, .6); x.restore(); }
  };
  // outline of the flat shirt, for small pictures
  const outline = (x, neck) => { const { an, L, O } = geo("short"), c = Math.cos(an), s = Math.sin(an), R = [[.092, 0], [.232, .046], [.232 + L * c, .046 + L * s], [.232 + L * c - O * s, .046 + L * s + O * c], [.275, .285], [.272, .7]]; x.beginPath(); x.moveTo(-.092, 0); x.quadraticCurveTo(0, neck * 2, .092, 0); R.slice(1).forEach(p => x.lineTo(...p)); R.slice().reverse().forEach(p => x.lineTo(-p[0], p[1])); x.closePath(); };
  return { TYPE, face, write, PAT, FONTS, SLEEVES, MIX, paint, outline };
})();
