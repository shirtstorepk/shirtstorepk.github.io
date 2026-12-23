/* Motion graphics, scroll aur bag. Shirts badalne ke liye shirts.js kholein. */
{
const $ = i => document.getElementById(i), esc = v => String(v ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const calm = SHOP.animation !== "on" && matchMedia("(prefers-reduced-motion:reduce)").matches; document.documentElement.classList.toggle("calm", calm);
const money = n => SHOP.currency + " " + Number(n).toLocaleString("en"), clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, ss = t => t * t * (3 - 2 * t);
const on = h => Shirt3D.lum(h) > .6 ? "#141418" : "#ffffff", mid = s => s.sizes[Math.min(1, s.sizes.length - 1)];
document.title = SHOP.name; document.querySelectorAll("[data-shop]").forEach(e => e.textContent = SHOP[e.dataset.shop]); $("mail").textContent = SHOP.email; $("mail").href = "mailto:" + SHOP.email;

/* ---------- giant word ---------- */
let word = "";
const fit = () => { const w = $("word"), t = document.createElement("span"); t.textContent = word; t.style.cssText = "position:absolute;visibility:hidden;font-size:100px"; w.append(t); const n = t.offsetWidth || 1; t.remove(); w.style.fontSize = Math.min(innerWidth * .94 / n * 100, innerHeight * .56) + "px"; };
const setWord = t => { if (t === word) return; word = t; const w = $("word"); w.innerHTML = [...t].map(c => `<span>${esc(c)}</span>`).join(""); fit();
  if (!calm) [...w.children].forEach((e, i) => e.animate([{ transform: "translateY(105%) scaleY(1.7)", fontStretch: "62%" }, { transform: "translateY(0) scaleY(1)", fontStretch: "125%" }], { duration: 850, delay: i * 55, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" })); };
const setBg = (c, dir = 1) => { const w = $("wipe"), root = document.documentElement.style; root.setProperty("--on", on(c)); if (calm || !w.childElementCount) { w.innerHTML = "<i></i>".repeat(7); root.setProperty("--bg", c); return; }
  const id = setBg.id = (setBg.id || 0) + 1; [...w.children].forEach((e, i) => { e.getAnimations().forEach(a => a.cancel()); e.style.background = c; e.style.transformOrigin = i % 2 ? "top" : "bottom"; const a = e.animate([{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], { duration: 620, delay: (dir > 0 ? i : 6 - i) * 45, easing: "cubic-bezier(.7,0,.2,1)", fill: "both" });
    if (i === (dir > 0 ? 6 : 0)) a.onfinish = () => { if (id !== setBg.id) return; root.setProperty("--bg", c); [...w.children].forEach(x => x.getAnimations().forEach(b => b.cancel())); }; }); };

/* ---------- 3D ---------- */
let S = null; try { S = Shirt3D.studio($("gl")); } catch (e) { console.warn("3D is not available here", e); }
const pics = {}, loadPic = s => !s.image ? null : new Promise(r => { const i = new Image(); i.onload = () => { pics[s.name] = i; try { const c = document.createElement("canvas").getContext("2d"); c.drawImage(i, 0, 0); c.getImageData(0, 0, 1, 1); s.pic = i; } catch { console.warn("Open the site with START.bat to use pictures"); } r(); }; i.onerror = r; i.src = s.image; });
const small = Math.min(innerWidth, innerHeight) < 600, RES = small ? 1024 : 2048;
let at = 0, live = null, liveB = {}, spin = 0, spinV = 0, dragY = 0, dragV = 0, pend = null, clones = [], ring = null, hold = false;
const FIRST = { name: "Your design", print: "kit", bg: "#ffbe1a", pic: null, color: "#1b3fbf", a: "#f3f1ec", b: "#d8291b", slv: "#1b3fbf", cuff: "#d8291b", col: "#f3f1ec", txt: "#f3f1ec", pat: "sash", z: 1, sm: "plain", sleeve: "short", says: "", nm: "", no: "", font: "bold", pl: "chest", pz: 1, lines: [] };
const kit = { ...FIRST, lines: [] }; let dirty = false, turnTo = null;
const get = s => { const k = s.sleeve === "long" ? "long" : "short"; if (!liveB[k]) { liveB[k] = Shirt3D.make(s, RES); S.s.add(liveB[k]); } else liveB[k].userData.set(s); for (const q in liveB) liveB[q].visible = q === k; return live = liveB[k]; };
const ringText = (t, c) => { const cv = ring.material.map.image, x = cv.getContext("2d"); x.clearRect(0, 0, cv.width, cv.height); x.fillStyle = c; x.font = "800 84px Archivo, Arial"; x.textBaseline = "middle"; const one = t + "   /   ", n = Math.max(1, Math.round(cv.width / x.measureText(one).width)), k = cv.width / (x.measureText(one).width * n); x.scale(k, 1); for (let i = 0; i < n; i++) x.fillText(one, i * x.measureText(one).width, 72); x.setTransform(1, 0, 0, 1, 0, 0); ring.material.map.needsUpdate = true; };
if (S) {
  const cv = Object.assign(document.createElement("canvas"), { width: 4096, height: 142 }), tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = THREE.RepeatWrapping; tx.anisotropy = 8;
  ring = new THREE.Mesh(new THREE.CylinderGeometry(.44, .44, .095, 128, 1, true), new THREE.MeshBasicMaterial({ map: tx, transparent: true, side: THREE.DoubleSide, depthWrite: false })); S.s.add(ring);
}

/* ---------- choose a shirt ---------- */
$("pick").innerHTML = SHIRTS.map((s, i) => `<button type="button" style="--c:${esc(s.color)}" aria-label="${esc(s.name)}" data-i="${i}"></button>`).join("");
let scene = 0, mode = "film", timer;
const words = () => [SHIRTS[at].word, "SOFT", "COLLAR", "BACK", "COLOUR"];
const choose = (i, dir = 1, quiet) => { const n = SHIRTS.length; at = (i + n) % n; const s = SHIRTS[at];
  [...$("pick").children].forEach((b, k) => b.setAttribute("aria-pressed", k === at));
  $("hName").textContent = s.name; $("hText").textContent = s.text; $("hAdd").textContent = "Add to bag, " + money(s.price);
  if (!calm && !quiet) [$("hName"), $("hText")].forEach((e, k) => e.animate([{ clipPath: "inset(0 0 100% 0)", transform: "translateY(60%)" }, { clipPath: "inset(-10% 0 -20% 0)", transform: "none" }], { duration: 650, delay: 120 + k * 80, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }));
  setBg(s.bg, dir); setWord(words()[scene]); if (!S) return;
  if (calm || quiet || !live) { get(s); ringText(s.name + "   /   " + SHOP.name, on(s.bg)); } else { pend = s; spinV += dir * 17; } };
const auto = () => { clearInterval(timer); if (!calm) timer = setInterval(() => { if (mode === "film" && scene === 0 && !document.hidden && !hold && !$("bag").open) choose(at + 1); }, 5200); };
$("pick").onclick = e => { const b = e.target.closest("button"); if (b && +b.dataset.i !== at) { choose(+b.dataset.i, +b.dataset.i > at ? 1 : -1); auto(); } };
$("hAdd").onclick = () => add({ name: SHIRTS[at].name, size: mid(SHIRTS[at]) });
{ let x = 0; const g = $("gl"); g.onpointerdown = e => { hold = true; x = e.clientX; g.setPointerCapture(e.pointerId); }; g.onpointermove = e => { if (hold) { dragV = (e.clientX - x) * .01; dragY += dragV; x = e.clientX; } }; g.onpointerup = g.onpointercancel = () => { hold = false; auto(); }; }

/* ---------- scroll story: pose for each scene ---------- */
// x,y in screen halves, s = size, rx/ry = turn
const POSE = [
  { x: 0, y: .0, s: 1, rx: .02, ry: 0, ring: 1 }, { x: -.42, y: -.05, s: 2.3, rx: -.12, ry: .55, ring: 0 },
  { x: .36, y: -1.02, s: 2.9, rx: .42, ry: -.35, ring: 0 }, { x: -.3, y: .02, s: 1.12, rx: 0, ry: Math.PI - .28, ring: 0 }, { x: 0, y: .06, s: .84, rx: 0, ry: Math.PI * 2, ring: 0 },
];
const POSE_M = [
  { x: 0, y: .2, s: 1, rx: .02, ry: 0, ring: 1 }, { x: .2, y: .1, s: 2, rx: -.12, ry: .55, ring: 0 },
  { x: 0, y: -.42, s: 2.1, rx: .42, ry: -.35, ring: 0 }, { x: 0, y: .22, s: 1.08, rx: 0, ry: Math.PI - .28, ring: 0 }, { x: 0, y: .16, s: .74, rx: 0, ry: Math.PI * 2, ring: 0 },
];
let P = { x: 0, y: 0, s: 1, rx: 0, ry: 0, ring: 1, fan: 0 }, then = 0, tapeX = 0, sy = scrollY;
const secs = [...document.querySelectorAll(".scene")];
const layout = () => { if (S) { const w = innerWidth, h = innerHeight; S.r.setPixelRatio(Math.min(devicePixelRatio, small ? 2 : 1.75)); S.r.setSize(w, h, false); S.cam.aspect = w / h; S.cam.updateProjectionMatrix(); } fit(); };
addEventListener("resize", layout);
const place = (o, p, f) => { const H = S.cam.position.z * Math.tan(13 * Math.PI / 180), w = H * S.cam.aspect; o.scale.setScalar(p.s * f); o.position.set(p.x * w, p.y * H, 0); };
const tick = now => {
  requestAnimationFrame(tick); const dt = clamp((now - then) / 1000, .001, .1); then = now;
  const vh = innerHeight, phone = innerWidth <= 820, top = secs[0].getBoundingClientRect().top, shop = $("shop").getBoundingClientRect(), st = $("studio").getBoundingClientRect();
  // which scene are we in
  let p = 0; secs.forEach((e, i) => { const r = e.getBoundingClientRect(); if (r.top <= 0) p = i + clamp(-r.top / r.height); }); p = Math.min(p, 4);
  const next = st.top < vh * .7 ? "studio" : "film";
  if (next !== mode) { mode = next; dragY = 0; turnTo = null; $("vF").setAttribute("aria-pressed", true); $("vB").setAttribute("aria-pressed", false); if (mode === "studio") { setBg(kit.bg); setWord("YOURS"); S && get(kit); } else { setBg(SHIRTS[at].bg, -1); setWord(words()[scene]); S && get(SHIRTS[at]); S && ringText(SHIRTS[at].name + "   /   " + SHOP.name, on(SHIRTS[at].bg)); } }
  const near = clamp(Math.round(p + .02), 0, 4); if (near !== scene) { scene = near; if (mode === "film") setWord(words()[scene]); }
  $("word").classList.toggle("dim", mode === "film" && scene > 0 && scene < 4);
  document.querySelector("header").classList.toggle("solid", shop.top < 40 && st.top > 40);
  // tape and scroll speed
  const vel = (scrollY - sy) / dt; sy = scrollY; if (!calm) { tapeX -= (70 + Math.abs(vel) * .25) * dt; const half = $("tape").offsetWidth / 2 || 1; if (-tapeX > half) tapeX += half; $("tape").style.transform = `translateX(${tapeX}px) skewX(${clamp(-vel / 130, -14, 14)}deg)`; }
  $("word").style.transform = `translateY(-50%) skewX(${clamp(vel / 260, -9, 9)}deg)`;
  if (!S || !live) return; if (shop.top <= 0 && shop.bottom >= vh) return;
  const A = phone ? POSE_M : POSE, i = Math.min(3, Math.floor(p)), q = ss(clamp((p - i - .18) / .64)); let G = {};
  if (mode === "studio") G = phone ? { x: 0, y: .42, s: 1.02, rx: 0, ry: 0, ring: 0, fan: 0 } : { x: .38, y: .04, s: 1.12, rx: 0, ry: 0, ring: 0, fan: 0 };
  else { for (const k in A[0]) G[k] = mix(A[i][k], A[i + 1][k], q); G.fan = i === 3 ? q : 0; }
  const f = Math.min(1.36, S.cam.aspect * 1.42 / .8 * (live.userData.kind === "long" ? .82 : .8));
  if (mode === "studio" && phone) { const low = $("vF").getBoundingClientRect().top - st.top - 8, high = 68, all = 2 * S.cam.position.z * Math.tan(13 * Math.PI / 180); G.s = Math.min(1.05, (low - high) / vh * all / .8 / f); G.y = 1 - (low + high) / vh; }
  const e = calm ? 1 : 1 - Math.exp(-dt * 7); for (const k in P) P[k] += (G[k] - P[k]) * e;
  // spin with weight: design swaps at the fastest point
  spinV *= Math.exp(-dt * 3.1); spin += spinV * dt; if (pend && Math.abs(spin) > 1.45) { get(pend); ringText(pend.name + "   /   " + SHOP.name, on(pend.bg)); pend = null; }
  if (Math.abs(spinV) < 1.2 && !pend) { const goal = Math.round(spin / (2 * Math.PI)) * 2 * Math.PI; spin += (goal - spin) * (1 - Math.exp(-dt * 3.2)); if (Math.abs(goal - spin) < .001) spin = 0; }
  if (pend && Math.abs(spinV) < 1.5) spinV += Math.sign(spinV || 1) * 6;
  if (dirty && mode === "studio") { dirty = false; get(kit); }
  if (hold) turnTo = null; if (turnTo !== null) { dragV = 0; dragY += (turnTo - P.ry - dragY) * (calm ? 1 : 1 - Math.exp(-dt * 6)); if (Math.abs(turnTo - P.ry - dragY) < .002) turnTo = null; }
  if (!hold) { dragV *= Math.exp(-dt * 3); dragY += dragV * dt * 30; if (mode === "film") dragY *= Math.exp(-dt * .9); }
  const t = now / 1000, idle = calm ? 0 : Math.sin(t * .7) * (mode === "studio" ? .06 : .2), turn = P.ry + spin + dragY + idle, U = Shirt3D.U; U.time.value = calm ? 0 : t;
  const om = tick.last === undefined ? 0 : (turn - tick.last) / dt; tick.last = turn; tick.tw = (tick.tw || 0) + (clamp(-om * .075, -.75, .75) - (tick.tw || 0)) * (1 - Math.exp(-dt * 9)); U.twist.value = tick.tw;
  place(live, P, f); live.rotation.set(P.rx + (calm ? 0 : Math.sin(t * .9) * .025), turn, clamp(-om * .02, -.12, .12));
  if (!calm) live.position.y += Math.sin(t * 1.1) * .012;
  ring.visible = P.ring > .02 && mode === "film"; ring.position.copy(live.position); ring.position.y -= .2 * f; ring.scale.setScalar(f * mix(1.7, 1, P.ring) * P.s); ring.material.opacity = clamp(P.ring * 1.6 - .6); ring.rotation.set(.1, -t * .28 - spin * .35, -.05);
  // shirts fan out of the middle one
  if (P.fan > .01 && clones.at !== at) { clones.forEach(c => S.s.remove(c)); clones = SHIRTS.map((s, k) => k === at ? { color: "#f0b417" } : s).map(s => { const c = Shirt3D.plain(s.color, "short"); S.s.add(c); return c; }); clones.at = at; }
  clones.forEach((c, k) => { c.visible = P.fan > .01 && mode === "film"; if (!c.visible) return; const n = clones.length, side = k % 2 ? 1 : -1, step = Math.floor(k / 2) + 1, w = S.cam.position.z * Math.tan(13 * Math.PI / 180) * S.cam.aspect, gap = Math.min(w * .92 / Math.ceil(n / 2), .52);
    c.scale.setScalar(P.s * f * (1 - step * .09)); c.position.set(live.position.x + side * step * gap * P.fan, live.position.y + Math.sin(t * 1.1 + k) * .015, -step * .28 * P.fan - .02); c.rotation.set(0, turn + side * .28 * P.fan, 0); });
  S.r.render(S.s, S.cam);
};

/* ---------- shop cards, each photographed from the 3D shirt ---------- */
const unit = "SHIRTS  /  " + SHIRTS.map(s => s.word).join("  /  ") + "  /  "; $("tape").textContent = (unit + unit).repeat(2);
$("grid").innerHTML = SHIRTS.map((s, i) => `<article class="card" data-i="${i}" style="--b:${esc(s.bg)};--o:${on(s.bg)};--k:${Math.min(40, 88 / s.word.length)}"><button class="shot" type="button" aria-label="Turn ${esc(s.name)} around in 3D"><em aria-hidden="true">${esc(s.word)}</em><canvas width="640" height="652"></canvas><canvas width="640" height="652"></canvas></button>
  <div class="info"><div><b>${esc(s.name)}</b><span>${esc(money(s.price))}</span></div><p>${esc(s.text)}</p><div class="sizes" role="group" aria-label="Size">${s.sizes.map(z => `<button type="button" data-z="${esc(z)}" aria-pressed="${z === mid(s)}">${esc(z)}</button>`).join("")}</div><button class="fill" type="button" data-add>Add to bag</button></div></article>`).join("");
$("grid").onclick = e => { const b = e.target.closest("button"), c = e.target.closest(".card"); if (!b) return; const i = +c.dataset.i;
  if (b.dataset.z) c.querySelectorAll("[data-z]").forEach(x => x.setAttribute("aria-pressed", x === b)); else if (b.dataset.add !== undefined) add({ name: SHIRTS[i].name, size: c.querySelector("[aria-pressed=true]").dataset.z }); else { if (i !== at) choose(i, 1, true); auto(); scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" }); } };
const shots = async () => { let R; try { R = Shirt3D.studio(document.createElement("canvas"), -1024); } catch { return; } R.r.setPixelRatio(1); R.r.setSize(640, 652, false); R.cam.aspect = 640 / 652; R.cam.updateProjectionMatrix();
  for (let i = 0; i < SHIRTS.length; i++) { await new Promise(r => setTimeout(r, 60)); const s = SHIRTS[i], o = Shirt3D.make(s, 1024), cs = document.querySelectorAll(`.card[data-i="${i}"] canvas`), w = Shirt3D.U.twist.value; R.s.add(o); o.scale.setScalar(s.sleeve === "long" ? 1.32 : 1.55); Shirt3D.U.twist.value = 0;
    [-.32, Math.PI - .3].forEach((a, k) => { o.rotation.y = a; R.r.render(R.s, R.cam); cs[k].getContext("2d").drawImage(R.r.domElement, 0, 0); }); Shirt3D.U.twist.value = w; R.s.remove(o); o.userData.free(); }
  R.r.dispose(); R.r.forceContextLoss(); draw(); };

/* ---------- design your own ---------- */
let part = "color", cSize = "M", thumbs;
const PARTS = { color: "Body", a: "Pattern 1", b: "Pattern 2", slv: "Sleeves", cuff: "Cuffs", col: "Collar", txt: "Name, number" }, PLACES = { chest: "Big on chest", badge: "Small badge", back: "On the back" };
const dist = (p, q) => Math.hypot(...[16, 8, 0].map(k => (parseInt(p.slice(1), 16) >> k & 255) - (parseInt(q.slice(1), 16) >> k & 255)));
const backdrop = () => { const own = [kit.color, kit.slv, kit.a], far = c => Math.min(...own.map(o => dist(o, c))); if (far(kit.bg) > 75) return; kit.bg = ["#ffbe1a", "#ec3a26", "#7fb9dd", "#2550e0", "#f7b4c9", "#30323b", "#dcd8cf"].sort((p, q) => far(q) - far(p))[0]; if (mode === "studio") setBg(kit.bg); };
const cname = c => (COLORS.find(k => k[0] === c) || [0, c])[1];
const paintThumbs = () => { clearTimeout(thumbs); thumbs = setTimeout(() => document.querySelectorAll("#pats button").forEach(b => Shirt3D.flat(b.firstElementChild, { ...kit, pat: b.dataset.k, lines: [], nm: "", no: "", pic: null })), 120); };
const face = back => { const was = P.ry + dragY; turnTo = Math.round((was - (back ? Math.PI : 0)) / (2 * Math.PI)) * 2 * Math.PI + (back ? Math.PI : 0) - .0; $("vF").setAttribute("aria-pressed", !back); $("vB").setAttribute("aria-pressed", !!back); };
const press = (box, k) => [...$(box).children].forEach(b => b.setAttribute("aria-pressed", b.dataset.k === k));
const show = () => { press("pats", kit.pat); press("kSm", kit.sm); press("kLen", kit.sleeve); press("kFont", kit.font); press("kPl", kit.pl); press("parts", part); [...$("parts").children].forEach(b => b.firstElementChild.style.background = kit[b.dataset.k]);
  [...$("cols").children].forEach(b => b.setAttribute("aria-pressed", b.dataset.k === kit[part])); $("kAny").value = kit[part]; $("kZ").value = kit.z; $("kPz").value = kit.pz; for (const [i, k] of [["kNm", "nm"], ["kNo", "no"]]) if ($(i) !== document.activeElement) $(i).value = kit[k]; };
const redo = (thumb = true) => { dirty = true; show(); if (thumb) { backdrop(); paintThumbs(); } };
const opts = (box, o, key, then) => { $(box).innerHTML = Object.entries(o).map(([k, v]) => `<button type="button" data-k="${k}">${esc(v)}</button>`).join(""); $(box).onclick = e => { const b = e.target.closest("button"); if (!b) return; kit[key] = b.dataset.k; then && then(); redo(); }; };
$("pats").innerHTML = Object.entries(KIT.PAT).map(([k, v]) => `<button type="button" data-k="${k}"><canvas width="176" height="140" aria-hidden="true"></canvas>${v[0]}</button>`).join("");
$("pats").onclick = e => { const b = e.target.closest("button"); if (!b) return; kit.pat = b.dataset.k; if (!calm) spinV += 4; redo(false); };
opts("kSm", KIT.SLEEVES, "sm"); opts("kLen", { short: "Short", long: "Long" }, "sleeve"); opts("kPl", PLACES, "pl", () => face(kit.pl === "back"));
opts("kFont", Object.fromEntries(Object.entries(KIT.FONTS).map(([k, v]) => [k, v[0]])), "font", () => document.fonts?.load(KIT.FONTS[kit.font][1]).then(() => dirty = true).catch(() => {}));
$("parts").innerHTML = Object.entries(PARTS).map(([k, v]) => `<button type="button" data-k="${k}"><i></i>${v}</button>`).join("");
$("parts").onclick = e => { const b = e.target.closest("button"); if (b) { part = b.dataset.k; show(); } };
$("cols").innerHTML = COLORS.map(([c, n]) => `<button type="button" data-k="${esc(c)}" style="--c:${esc(c)}" aria-label="${esc(n)}" title="${esc(n)}"></button>`).join("");
$("cols").onclick = e => { const b = e.target.closest("button"); if (b) { kit[part] = b.dataset.k; redo(); } };
$("kAny").oninput = e => { kit[part] = e.target.value; redo(); };
$("kZ").oninput = e => { kit.z = +e.target.value; redo(); }; $("kPz").oninput = e => { kit.pz = +e.target.value; redo(false); };
$("kNm").oninput = e => { kit.nm = e.target.value.toUpperCase(); redo(false); }; $("kNo").oninput = e => { e.target.value = kit.no = e.target.value.replace(/\D/g, ""); redo(false); };
$("kNm").onfocus = $("kNo").onfocus = () => face(true);
$("cFile").onchange = e => { const f = e.target.files[0]; if (!f) return; const i = new Image(); i.onload = () => { const k = Math.min(1, 1200 / Math.max(i.width, i.height)), c = document.createElement("canvas"); c.width = i.width * k || 1; c.height = i.height * k || 1; c.getContext("2d").drawImage(i, 0, 0, c.width, c.height); kit.pic = c; face(kit.pl === "back"); redo(false); URL.revokeObjectURL(i.src); }; i.onerror = () => tell("That file is not a picture this browser can open"); i.src = URL.createObjectURL(f); };
// text lines: every line has its own font, weight, slant, colour, size and place
let row = 0, fontsIn; const WEIGHTS = { 300: "Light", 400: "Regular", 700: "Bold", 900: "Extra bold" }, MAXL = 60, LONG = 300, grow = e => { e.style.height = "auto"; e.style.height = e.scrollHeight + 4 + "px"; };
const moreFonts = () => fontsIn ||= new Promise(r => { const l = Object.assign(document.createElement("link"), { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,300..900;1,300..900&family=Caveat:wght@400..700&family=Courier+Prime:ital,wght@0,400;0,700;1,400;1,700&family=Dancing+Script:wght@400..700&family=Montserrat:ital,wght@0,300..900;1,300..900&family=Noto+Nastaliq+Urdu:wght@400..700&family=Orbitron:wght@400..900&family=Oswald:wght@300..700&family=Pacifico&family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Roboto+Slab:wght@300..900&display=swap" }); l.onload = l.onerror = r; document.head.append(l); });
const inkFor = l => moreFonts().then(() => document.fonts.load(KIT.face(l), l.t || "A")).then(() => dirty = true).catch(() => {});
const fresh = (t = "", from = kit.lines[row]) => ({ f: "modern", w: 700, i: 0, u: 0, o: +(kit.pat !== "plain"), s: .06, c: on(kit.color) === "#ffffff" ? "#f3f1ec" : "#1d1e23", d: "front", x: 0, ...from, t, y: 0 });
const lineUI = focus => { const n = kit.lines.length; row = clamp(row, 0, Math.max(0, n - 1)); $("lAll").hidden = n < 2;
  $("lines").innerHTML = kit.lines.map((l, i) => `<div class="line${i === row ? " on" : ""}" data-i="${i}"><div class="lt"><textarea rows="1" maxlength="${LONG}" dir="auto" autocomplete="off" placeholder="Write here, short or long" aria-label="Text ${i + 1}">${esc(l.t)}</textarea><button type="button" data-del aria-label="Delete line ${i + 1}">&times;</button></div>${i !== row ? "" : `
    <div class="faces" role="group" aria-label="Font">${Object.entries(KIT.TYPE).map(([k, v]) => `<button type="button" data-f="${k}" style="font-family:'${v[1]}',Archivo">${v[0]}</button>`).join("")}</div>
    <div class="opts" role="group" aria-label="Thickness">${KIT.TYPE[l.f][2].map(w => `<button type="button" data-w="${w}" style="font-weight:${w}">${WEIGHTS[w]}</button>`).join("")}</div>
    <div class="opts" role="group" aria-label="Style"><button type="button" data-on="i" style="font-style:italic">Italic</button><button type="button" data-on="u" style="text-decoration:underline">Underline</button><button type="button" data-on="o">Outline</button></div>
    <div class="opts" role="group" aria-label="Side"><button type="button" data-d="front">On the front</button><button type="button" data-d="back">On the back</button></div>
    <div class="dots" role="group" aria-label="Text colour">${COLORS.map(([c, nm]) => `<button type="button" data-c="${esc(c)}" style="--c:${esc(c)}" aria-label="${esc(nm)}" title="${esc(nm)}"></button>`).join("")}</div>
    <label class="slide">Any colour<input type="color" data-r="c"></label>
    <label class="slide">Size<input type="range" data-r="s" min=".02" max=".2" step=".005"></label>
    <label class="slide">Up / down<input type="range" data-r="y" min="-.3" max=".3" step=".005"></label>
    <label class="slide">Left / right<input type="range" data-r="x" min="-.18" max=".18" step=".005"></label>`}</div>`).join("");
  $("lines").querySelectorAll("textarea").forEach(grow); lineOn(); if (focus) { const e = $("lines").querySelector(`[data-i="${row}"] textarea`); if (e) { e.focus(); e.setSelectionRange(e.value.length, e.value.length); } } };
const lineOn = () => { const l = kit.lines[row], b = $("lines").querySelector(".line.on"); if (!l || !b) return; b.querySelectorAll("button").forEach(e => { const q = e.dataset, v = q.f ? q.f === l.f : q.w ? +q.w === l.w : q.on ? !!l[q.on] : q.d ? q.d === l.d : q.c ? q.c === l.c : null; if (v !== null) e.setAttribute("aria-pressed", v); }); b.querySelectorAll("[data-r]").forEach(e => { if (e !== document.activeElement) e.value = l[e.dataset.r]; }); };
const pickLine = (i, focus) => { row = i; lineUI(focus); const p = document.querySelector(".panes"), b = $("lines").querySelector(".line.on"); if (b) p.scrollTop += b.getBoundingClientRect().top - p.getBoundingClientRect().top - (i ? 6 : 40); if (kit.lines[i]) face(kit.lines[i].d === "back"); };
const addLine = (t = "") => { if (kit.lines.length >= MAXL) return tell(`${MAXL} lines is the most this shirt can hold`); kit.lines.splice(kit.lines.length ? row + 1 : 0, 0, fresh(t)); pickLine(kit.lines.length > 1 ? row + 1 : 0, true); dirty = true; };
$("lAdd").onclick = () => { row = Math.max(0, kit.lines.length - 1); addLine(); };
$("lAll").onclick = () => { const { t, y, ...look } = kit.lines[row]; kit.lines.forEach(l => { Object.assign(l, look); inkFor(l); }); dirty = true; tell("All lines now have this style"); };
$("lines").addEventListener("focusin", e => { const i = +e.target.closest(".line")?.dataset.i; if (e.target.type === "textarea" && i !== row) pickLine(i, true); });
$("lines").onkeydown = e => { if (e.key === "Enter" && e.target.type === "textarea" && !e.isComposing) { e.preventDefault(); addLine(); } };
$("lines").onpaste = e => { const p = e.clipboardData.getData("text").split(/\r?\n/).map(t => t.trim().slice(0, LONG)).filter(Boolean); if (e.target.type !== "textarea" || p.length < 2) return; e.preventDefault(); if (!kit.lines[row].t) { kit.lines[row].t = p.shift(); inkFor(kit.lines[row]); } p.forEach(t => { if (kit.lines.length < MAXL) { const l = fresh(t); kit.lines.splice(++row, 0, l); inkFor(l); } }); lineUI(true); dirty = true; };
$("lines").oninput = e => { const l = kit.lines[row], k = e.target.dataset.r; if (!l) return; if (!k) { l.t = e.target.value.replace(/\n/g, " "); grow(e.target); inkFor(l); } else l[k] = k === "c" ? e.target.value : +e.target.value; lineOn(); dirty = true; };
$("lines").onclick = e => { const b = e.target.closest("button"); if (!b) return; const q = b.dataset, l = kit.lines[row]; if (q.del !== undefined) { const i = +b.closest(".line").dataset.i; kit.lines.splice(i, 1); if (i < row) row--; lineUI(); dirty = true; return; }
  if (q.f) { l.f = q.f; const W = KIT.TYPE[l.f][2]; if (!W.includes(l.w)) l.w = W.includes(700) && l.w > 400 ? 700 : 400; const at = document.querySelector(".panes").scrollTop; lineUI(); document.querySelector(".panes").scrollTop = at; $("lines").querySelector(`[data-f="${q.f}"]`).focus({ preventScroll: true }); }
  if (q.w) l.w = +q.w; if (q.on) l[q.on] = l[q.on] ? 0 : 1; if (q.d) { l.d = q.d; face(q.d === "back"); } if (q.c) l.c = q.c; lineOn(); inkFor(l); dirty = true; };
$("cClear").onclick = () => { kit.pic = null; $("cFile").value = ""; redo(false); };
$("tabs").onclick = e => { const b = e.target.closest("button"); if (!b) return; [...$("tabs").children].forEach(x => x.setAttribute("aria-pressed", x === b)); document.querySelectorAll("[data-p]").forEach(p => p.hidden = p.dataset.p !== b.dataset.t); document.querySelector(".panes").scrollTop = 0; if (b.dataset.t === "text") { moreFonts(); if (!kit.lines.length) { kit.lines.push(fresh()); inkFor(kit.lines[0]); } pickLine(row); dirty = true; } };
$("cSizes").innerHTML = ["S", "M", "L", "XL"].map(z => `<button type="button" aria-pressed="${z === cSize}">${z}</button>`).join("");
$("cSizes").onclick = e => { const b = e.target.closest("button"); if (!b) return; cSize = b.textContent; [...$("cSizes").children].forEach(x => x.setAttribute("aria-pressed", x === b)); };
$("vF").onclick = () => face(false); $("vB").onclick = () => face(true);
$("vR").onclick = () => { const any = a => a[Math.floor(Math.random() * a.length)], m = any(KIT.MIX), old = kit.pat; do kit.pat = any(Object.keys(KIT.PAT).slice(1)); while (kit.pat === old); ["color", "a", "b", "slv", "cuff", "col", "txt"].forEach((k, i) => kit[k] = m[i]); kit.lines.forEach(l => l.c = kit.txt); lineOn(); kit.sm = any(Object.keys(KIT.SLEEVES)); kit.z = any([.8, 1, 1, 1.25]); if (!calm) spinV += 12; redo(); };
$("vX").onclick = () => { Object.assign(kit, FIRST, { bg: kit.bg, lines: [] }); row = 0; lineUI(); kit.pic = null; $("cFile").value = ""; document.activeElement?.blur(); face(false); redo(); };
// the whole design (not the picture) fits in a link, so the shop can open exactly what the customer made
const KEYS = Object.keys(FIRST).filter(k => !["name", "print", "bg", "pic"].includes(k));
const LK = ["t", "f", "w", "i", "u", "o", "s", "c", "d", "x", "y"], hex = /^#[0-9a-f]{6}$/i;
const pack = () => btoa(unescape(encodeURIComponent(JSON.stringify(KEYS.map(k => k === "lines" ? kit.lines.filter(l => l.t.trim()).map(l => LK.map(q => l[q])) : kit[k]))))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unpack = t => { try { const v = JSON.parse(decodeURIComponent(escape(atob(t.replace(/-/g, "+").replace(/_/g, "/"))))), o = {}; KEYS.forEach((k, i) => o[k] = v[i]); const lim = { pat: KIT.PAT, sm: KIT.SLEEVES, font: KIT.FONTS, pl: PLACES, sleeve: { short: 1, long: 1 } };
  for (const k in PARTS) if (!hex.test(o[k])) return false; for (const k in lim) if (!Object.hasOwn(lim[k], o[k])) return false;
  o.z = clamp(+o.z || 1, .5, 1.8); o.pz = clamp(+o.pz || 1, .4, 1.3); o.says = String(o.says ?? "").slice(0, 12); o.nm = String(o.nm ?? "").slice(0, 14); o.no = String(o.no ?? "").replace(/\D/g, "").slice(0, 2); const num = (v, a, b, d) => Number.isFinite(+v) ? clamp(+v, a, b) : d;
  o.lines = (Array.isArray(o.lines) ? o.lines : o.says ? [[o.says, "modern", 700, 0, 0, 1, .08, o.txt, "front", 0, 0]] : []).slice(0, MAXL).map(a => { const l = {}; LK.forEach((k, i) => l[k] = a[i]); l.t = String(l.t ?? "").slice(0, LONG); if (!Object.hasOwn(KIT.TYPE, l.f)) l.f = "modern"; if (!KIT.TYPE[l.f][2].includes(l.w)) l.w = 700; for (const k of "iuo") l[k] = l[k] ? 1 : 0; l.s = num(l.s, .02, .2, .06); if (!hex.test(l.c)) l.c = o.txt; l.d = l.d === "back" ? "back" : "front"; l.x = num(l.x, -.18, .18, 0); l.y = num(l.y, -.3, .3, 0); return l; }); o.says = ""; Object.assign(kit, o); kit.lines.forEach(inkFor); return true; } catch { return false; } };
const describe = () => [KIT.PAT[kit.pat][0] + " design", "body " + cname(kit.color), kit.pat !== "plain" && `pattern ${cname(kit.a)} and ${cname(kit.b)}`, `${kit.sleeve} sleeves ` + (kit.sm === "same" ? "same as body" : cname(kit.slv) + (kit.sm === "plain" ? "" : ` with ${KIT.SLEEVES[kit.sm].toLowerCase()} in ${cname(kit.a)} and ${cname(kit.b)}`)), "cuffs " + cname(kit.cuff), "collar " + cname(kit.col), (kit.nm || kit.no) && `${KIT.FONTS[kit.font][0].toLowerCase()} name and number in ${cname(kit.txt)}`, kit.nm && `name "${kit.nm}"`, kit.no && "number " + kit.no, kit.pic && "with my picture, " + PLACES[kit.pl].toLowerCase(), ...kit.lines.filter(l => l.t.trim()).map(l => `${l.d} text "${l.t.trim()}" (${KIT.TYPE[l.f][1]} ${WEIGHTS[l.w].toLowerCase()}${l.i ? " italic" : ""}${l.u ? " underlined" : ""}, ${cname(l.c)})`)].filter(Boolean).join(", ");
$("cAdd").textContent = "Add to bag, " + money(SHOP.customPrice);
$("cAdd").onclick = () => { const c = Object.assign(document.createElement("canvas"), { width: 180, height: 143 }); Shirt3D.flat(c, kit); let img = ""; try { img = c.toDataURL("image/webp", .8); } catch {} add({ name: "Your design", size: cSize, note: describe(), code: pack(), img, b: kit.bg }); };
$("vS").onclick = () => { let R; try { R = Shirt3D.studio(document.createElement("canvas"), -1024); } catch { tell("This browser cannot make the picture"); return; }
  const w = 900, h = 1000, c = Object.assign(document.createElement("canvas"), { width: w * 2, height: h }), x = c.getContext("2d"), o = Shirt3D.make(kit, 2048), tw = Shirt3D.U.twist.value; x.fillStyle = kit.bg; x.fillRect(0, 0, c.width, h);
  R.r.setPixelRatio(1); R.r.setSize(w, h, false); R.cam.aspect = w / h; R.cam.updateProjectionMatrix(); R.s.add(o); o.scale.setScalar(kit.sleeve === "long" ? 1.18 : 1.4); Shirt3D.U.twist.value = 0;
  [-.12, Math.PI - .12].forEach((a, i) => { o.rotation.y = a; R.r.render(R.s, R.cam); x.drawImage(R.r.domElement, i * w, 0); }); Shirt3D.U.twist.value = tw; o.userData.free(); R.r.dispose(); R.r.forceContextLoss();
  x.fillStyle = on(kit.bg); x.font = "800 34px Archivo, Arial"; x.textAlign = "center"; x.fillText(SHOP.name, w, h - 40);
  c.toBlob(b => { const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(b), download: "my-shirt.png" }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); tell("Picture saved, front and back"); }, "image/png"); };
const shared = /^#kit=([\w-]+)$/.exec(location.hash), opened = !!shared && unpack(shared[1]);
lineUI(); backdrop(); show(); face(false);

/* ---------- bag ---------- */
let bag = []; const cost = b => b.name === "Your design" ? SHOP.customPrice : SHIRTS.find(s => s.name === b.name)?.price; try { bag = JSON.parse(localStorage.bag3d || "[]").filter(b => cost(b) !== undefined); } catch {}
const draw = () => { try { localStorage.bag3d = JSON.stringify(bag); } catch {} const sum = bag.reduce((n, b) => n + b.q * cost(b), 0); $("bagCount").textContent = bag.reduce((n, b) => n + b.q, 0);
  $("bagL").innerHTML = bag.map((b, i) => { const k = SHIRTS.findIndex(s => s.name === b.name), c = k >= 0 && document.querySelector(`.card[data-i="${k}"] canvas`); return `<div class="item">${c ? `<img alt="" src="${c.toDataURL()}" style="--b:${esc(SHIRTS[k].bg)}">` : /^data:image\/(webp|png);/.test(b.img) ? `<img class="mine" alt="" src="${esc(b.img)}" style="--b:${esc(b.b)}">` : `<i style="--b:${esc(b.b)}"></i>`}<div><b>${esc(b.name)}</b><small>Size ${esc(b.size)}, ${esc(money(cost(b)))}${b.note ? "<br>" + esc(b.note) : ""}</small></div><div class="qty"><button type="button" data-i="${i}" data-n="-1" aria-label="One less">&minus;</button>${b.q}<button type="button" data-i="${i}" data-n="1" aria-label="One more">+</button></div></div>`; }).join("") || "<p>Nothing here yet.</p>";
  const text = full => `Hello ${SHOP.name}, I would like to order:\n` + bag.map(b => `${b.q} x ${b.name}, size ${b.size}${b.note ? " (" + (full || !b.code ? b.note : b.note.slice(0, 250) + "...") + ")" : ""}${b.code && location.protocol !== "file:" ? "\nSee the design: " + location.origin + location.pathname + "#kit=" + b.code : ""}`).join("\n") + `\nTotal: ${money(sum)}`, m = encodeURIComponent(text(true)).length < 6000 ? text(true) : text(false);
  $("bagF").innerHTML = !bag.length ? "" : `<div class="total"><span>Total</span><span>${esc(money(sum))}</span></div>` + (SHOP.whatsapp ? `<a class="btn fill" target="_blank" rel="noopener" href="https://wa.me/${SHOP.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(m)}">Order on WhatsApp</a>${bag.some(b => /picture/.test(b.note)) ? "<p>Send your picture in the same WhatsApp chat.</p>" : ""}` : `<button class="fill" type="button" disabled>Order on WhatsApp</button><p>Shop owner: add your WhatsApp number in shirts.js to switch this on.</p>`); };
$("bagL").onclick = e => { const b = e.target.closest("button"); if (!b) return; const it = bag[b.dataset.i]; it.q += +b.dataset.n; if (it.q < 1) bag.splice(b.dataset.i, 1); draw(); };
let hush; const tell = t => { $("say").textContent = t; $("say").classList.add("on"); clearTimeout(hush); hush = setTimeout(() => $("say").classList.remove("on"), 2300); };
const add = n => { const o = bag.find(b => b.name === n.name && b.size === n.size && b.note === n.note && b.code === n.code); if (o) o.q++; else bag.push({ ...n, q: 1 }); draw(); tell(`${n.name}, size ${n.size}, is in your bag`); if (!calm) { $("bagBtn").animate([{ transform: "scale(1)" }, { transform: "scale(1.2) rotate(-3deg)" }, { transform: "scale(1)" }], 380); if (scrollY < innerHeight) spinV += 14; } };
$("bagBtn").onclick = () => $("bag").showModal(); $("bagX").onclick = () => $("bag").close(); $("bag").onclick = e => { if (e.target === $("bag")) $("bag").close(); };

/* ---------- start ---------- */
const wait = Promise.all([document.fonts?.load("900 100px Archivo").catch(() => {}), ...SHIRTS.map(loadPic)]);
Promise.race([wait, new Promise(r => setTimeout(r, 2500))]).then(() => { draw(); choose(0, 1, true); layout(); if (S && !calm) { spin = -2.6; P.s = .55; } auto(); requestAnimationFrame(tick); paintThumbs(); if (opened) $("studio").scrollIntoView({ behavior: "instant" }); if (S) setTimeout(shots, 900); });
}
