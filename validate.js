#!/usr/bin/env node
/* ============================================================================
   validate.js — geometry-integrity validator for the 500 Waverly planner
   ----------------------------------------------------------------------------
   USAGE (npm-free — zero dependencies, plain Node):

       node validate.js

   Loads data.js exactly the way the browser does (global.window shim) and
   audits, PER LEVEL:
     1. ENVELOPE  — every area polygon is closed (>=3 distinct verts, no
                    zero-length edges) and simple (no self-intersections).
     2. WALL GRAPH— every wall endpoint sits within 2" of the envelope
                    boundary, another wall (endpoint OR along its length),
                    or a door-gap endpoint. Floaters reported with coords.
     3. DOORS     — gap lies on a wall segment or envelope edge (within 1.5",
                    colinear; a gap that colinearly EXTENDS a wall run — e.g.
                    a slider spanning two wall ends — also passes); hinge
                    (x,y) at one gap end (within 2"); r ≈ gap length (±20%)
                    unless r === 0 (sliding door).
     4. WINDOWS   — each run lies on the envelope or a wall (within 1.5",
                    colinear).
     5. FIXTURES  — all corners (rotation-aware; rotation about the rect
                    center; toilets = 16×20 centered on x,y) inside the
                    union of the level's area polygons. Leaks reported with
                    the offending corner and distance.
     6. PRESETS   — for every named preset, per floor:
                    · rotated piece corners in-bounds (main-level pieces with
                      center y<70 check against the balcony poly; other main
                      pieces against the indoor poly; roof against the union)
                    · pairwise solid-vs-solid overlap via SAT (seat-under-
                      table pairs exempt — same regexes as app.js
                      computeOverlaps; 3" grace to match the app)
                    · solid pieces vs fixture footprints (island/counter/
                      stairs/wd/tub/shower) via rotated SAT
                    · solid pieces vs door swing arcs (sector from a0→a1 at
                      radius r around the hinge; r:0 sliders skipped)
     7. Exit 0 with "ALL CLEAR", or nonzero with a grouped report
       (level → category → items).
   ============================================================================ */
"use strict";

const path = require("path");
global.window = {};
require(path.join(__dirname, "data.js"));

const FP = window.FLOORPLAN;
const CATALOG = window.CATALOG;
const PRESETS = window.PRESETS || {};
const PRESET_ORDER = window.PRESET_ORDER || Object.keys(PRESETS);

/* ------------------------------- tolerances ------------------------------ */
const TOL = {
  WALL_END: 2.0,      // wall endpoint → nearest support
  GAP: 1.5,           // door gap / window run → host segment
  RUN_EXT: 1.0,       // allowed break when a gap colinearly extends a wall run
  HINGE: 2.0,         // hinge → nearest gap end
  R_PCT: 0.20,        // door radius vs gap length (±20%)
  BOUNDS: 0.5,        // corner may leak this far before being reported
  PIECE_PIECE: 3.0,   // SAT penetration grace — matches app.js computeOverlaps
  PIECE_FIXTURE: 1.0, // SAT penetration grace vs fixtures
  SWING: 1.0,         // SAT penetration grace vs door-swing sectors
};

// same exemption regexes as app.js computeOverlaps (tested on the TYPE key)
const SEAT_RE = /chair|stool/i, SURFACE_RE = /table|dining|desk/i;
// fixture kinds treated as hard obstacles for furniture
const OBSTACLE_KINDS = new Set(["island", "counter", "stairs", "wd", "tub", "shower"]);

/* ------------------------------ geometry lib ----------------------------- */
const dist = (ax, ay, bx, by) => Math.hypot(ax - bx, ay - by);
const fmt = n => {
  const r = Math.round(n * 100) / 100;
  return String(Number.isInteger(r) ? r : r.toFixed(2));
};
const pt = (x, y) => `(${fmt(x)},${fmt(y)})`;
const segStr = s => `${pt(s[0], s[1])}→${pt(s[2], s[3])}`;

function distToSeg(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy;
  if (!L2) return dist(px, py, ax, ay);
  let t = ((px - ax) * dx + (py - ay) * dy) / L2;
  t = Math.max(0, Math.min(1, t));
  return dist(px, py, ax + t * dx, ay + t * dy);
}
function perpToLine(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy);
  if (!L) return dist(px, py, ax, ay);
  return Math.abs((px - ax) * dy - (py - ay) * dx) / L;
}
function projAlong(px, py, ax, ay, bx, by) { // scalar (inches) along segment dir from A
  const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy);
  return ((px - ax) * dx + (py - ay) * dy) / L;
}

/* segment-segment intersection (incl. touching / colinear overlap) */
function orient(ax, ay, bx, by, cx, cy) {
  const v = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
  return Math.abs(v) < 1e-9 ? 0 : (v > 0 ? 1 : -1);
}
function onSpan(ax, ay, bx, by, px, py) {
  return Math.min(ax, bx) - 1e-9 <= px && px <= Math.max(ax, bx) + 1e-9 &&
         Math.min(ay, by) - 1e-9 <= py && py <= Math.max(ay, by) + 1e-9;
}
function segsIntersect(a, b, c, d) {
  const o1 = orient(a[0], a[1], b[0], b[1], c[0], c[1]);
  const o2 = orient(a[0], a[1], b[0], b[1], d[0], d[1]);
  const o3 = orient(c[0], c[1], d[0], d[1], a[0], a[1]);
  const o4 = orient(c[0], c[1], d[0], d[1], b[0], b[1]);
  if (o1 !== o2 && o3 !== o4) return true;
  if (o1 === 0 && onSpan(a[0], a[1], b[0], b[1], c[0], c[1])) return true;
  if (o2 === 0 && onSpan(a[0], a[1], b[0], b[1], d[0], d[1])) return true;
  if (o3 === 0 && onSpan(c[0], c[1], d[0], d[1], a[0], a[1])) return true;
  if (o4 === 0 && onSpan(c[0], c[1], d[0], d[1], b[0], b[1])) return true;
  return false;
}

function pointInPoly(px, py, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > py) !== (yj > py) && px < (xj - xi) * (py - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
function distToPolyEdge(px, py, poly) {
  let m = Infinity;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    m = Math.min(m, distToSeg(px, py, a[0], a[1], b[0], b[1]));
  }
  return m;
}
/* 0 if the point is inside (or on the edge of) any poly, else distance to the
   nearest poly boundary = how far it "leaks" */
function leakDist(px, py, polys) {
  let m = Infinity;
  for (const poly of polys) {
    if (pointInPoly(px, py, poly)) return 0;
    m = Math.min(m, distToPolyEdge(px, py, poly));
  }
  return m;
}

/* corners of a w×h rect centered at (cx,cy), rotated rotDeg about the center */
function rectPoly(cx, cy, w, h, rotDeg = 0) {
  const a = (rotDeg || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
  return [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]]
    .map(([x, y]) => [cx + x * c - y * s, cy + x * s + y * c]);
}
/* fixture footprint: x,y = UNROTATED top-left, rotation about the center;
   toilets carry no w/h and are ~16×20 centered ON x,y (see drawFixture) */
function fixturePoly(f) {
  if (f.kind === "toilet") return rectPoly(f.x, f.y, 16, 20, f.rot || 0);
  return rectPoly(f.x + f.w / 2, f.y + f.h / 2, f.w, f.h, f.rot || 0);
}
/* door swing approximated as the sector (quarter-disc) hinge + arc a0→a1.
   Spans here are ≤ ~94°, so the polygon is convex and SAT applies. */
function sectorPoly(d) {
  const pts = [[d.x, d.y]];
  const n = Math.max(2, Math.ceil(Math.abs(d.a1 - d.a0) / 5));
  for (let i = 0; i <= n; i++) {
    const t = (d.a0 + (d.a1 - d.a0) * i / n) * Math.PI / 180;
    pts.push([d.x + d.r * Math.cos(t), d.y + d.r * Math.sin(t)]);
  }
  return pts;
}

/* SAT for convex polygons: 0 = separated, otherwise min penetration depth */
function satDepth(A, B) {
  let depth = Infinity;
  for (const P of [A, B]) {
    for (let i = 0; i < P.length; i++) {
      const [x1, y1] = P[i], [x2, y2] = P[(i + 1) % P.length];
      let nx = y1 - y2, ny = x2 - x1;
      const L = Math.hypot(nx, ny);
      if (L < 1e-9) continue;
      nx /= L; ny /= L;
      let aMin = Infinity, aMax = -Infinity, bMin = Infinity, bMax = -Infinity;
      for (const [x, y] of A) { const p = x * nx + y * ny; if (p < aMin) aMin = p; if (p > aMax) aMax = p; }
      for (const [x, y] of B) { const p = x * nx + y * ny; if (p < bMin) bMin = p; if (p > bMax) bMax = p; }
      const ov = Math.min(aMax, bMax) - Math.max(aMin, bMin);
      if (ov <= 0) return 0;
      if (ov < depth) depth = ov;
    }
  }
  return depth;
}

/* ------------------------------ level helpers ---------------------------- */
function envelopeEdges(lv) { // every edge of every area poly, as [x1,y1,x2,y2]
  const out = [];
  for (const a of lv.areas) {
    const P = a.poly;
    for (let i = 0; i < P.length; i++) {
      const A = P[i], B = P[(i + 1) % P.length];
      out.push([A[0], A[1], B[0], B[1]]);
    }
  }
  return out;
}
const allPolys = lv => lv.areas.map(a => a.poly);

/* ------------------------------- the checks ------------------------------ */
function checkEnvelope(lv, add) {
  lv.areas.forEach((a, ai) => {
    const P = a.poly, name = a.label || `area #${ai}`;
    if (!Array.isArray(P) || P.length < 3) { add(`"${name}": polygon has ${P ? P.length : 0} vertices — not a closed shape`); return; }
    const [f, l] = [P[0], P[P.length - 1]];
    if (f[0] === l[0] && f[1] === l[1]) add(`"${name}": first vertex duplicated as last — zero-length closing edge (polys are implicitly closed)`);
    for (let i = 0; i < P.length; i++) {
      const A = P[i], B = P[(i + 1) % P.length];
      if (A[0] === B[0] && A[1] === B[1]) add(`"${name}": zero-length edge at vertex ${i} ${pt(A[0], A[1])}`);
    }
    // simple: no two non-adjacent edges may intersect or touch
    const n = P.length;
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        if (j === i + 1 || (i === 0 && j === n - 1)) continue; // adjacent
        const a1 = P[i], a2 = P[(i + 1) % n], b1 = P[j], b2 = P[(j + 1) % n];
        if (segsIntersect(a1, a2, b1, b2))
          add(`"${name}": self-intersection between edge ${i} ${pt(a1[0], a1[1])}→${pt(a2[0], a2[1])} and edge ${j} ${pt(b1[0], b1[1])}→${pt(b2[0], b2[1])}`);
      }
    }
  });
}

function checkWalls(lv, add) {
  const walls = lv.walls || [];
  const env = envelopeEdges(lv);
  const gapEnds = [];
  for (const d of (lv.doors || [])) if (d.gap) gapEnds.push([d.gap[0], d.gap[1]], [d.gap[2], d.gap[3]]);

  walls.forEach((w, i) => {
    for (const [px, py] of [[w[0], w[1]], [w[2], w[3]]]) {
      let best = { d: Infinity, what: "nothing" };
      for (const e of env) {
        const dd = distToSeg(px, py, e[0], e[1], e[2], e[3]);
        if (dd < best.d) best = { d: dd, what: `envelope edge ${segStr(e)}` };
      }
      walls.forEach((o, j) => {
        if (j === i) return;
        const dd = distToSeg(px, py, o[0], o[1], o[2], o[3]);
        if (dd < best.d) best = { d: dd, what: `wall ${segStr(o)}` };
      });
      for (const g of gapEnds) {
        const dd = dist(px, py, g[0], g[1]);
        if (dd < best.d) best = { d: dd, what: `door-gap end ${pt(g[0], g[1])}` };
      }
      if (best.d > TOL.WALL_END)
        add(`wall ${segStr(w)}: endpoint ${pt(px, py)} is FLOATING — nearest support is ${best.what}, ${fmt(best.d)}" away (> ${TOL.WALL_END}")`);
    }
  });
}

/* does the run g1→g2 lie on (or colinearly extend) one wall/envelope segment? */
function runSupport(g1, g2, segs) {
  let best = { d: Infinity, seg: null };
  for (const s of segs) {
    const dA = distToSeg(g1[0], g1[1], s[0], s[1], s[2], s[3]);
    const dB = distToSeg(g2[0], g2[1], s[0], s[1], s[2], s[3]);
    const worst = Math.max(dA, dB);
    if (worst <= TOL.GAP) return { ok: true, seg: s };            // lies ON the segment
    const pA = perpToLine(g1[0], g1[1], s[0], s[1], s[2], s[3]);
    const pB = perpToLine(g2[0], g2[1], s[0], s[1], s[2], s[3]);
    if (pA <= TOL.GAP && pB <= TOL.GAP) {                          // colinear with its line…
      const L = dist(s[0], s[1], s[2], s[3]);
      const t1 = projAlong(g1[0], g1[1], s[0], s[1], s[2], s[3]);
      const t2 = projAlong(g2[0], g2[1], s[0], s[1], s[2], s[3]);
      const lo = Math.min(t1, t2), hi = Math.max(t1, t2);
      const sep = Math.max(0, lo - L, -hi);
      if (sep <= TOL.RUN_EXT) return { ok: true, seg: s };         // …and continues the run
    }
    if (worst < best.d) best = { d: worst, seg: s };
  }
  return { ok: false, best };
}

function checkDoors(lv, add) {
  const segs = [...(lv.walls || []), ...envelopeEdges(lv)];
  (lv.doors || []).forEach((d, i) => {
    const id = `door #${i} hinge ${pt(d.x, d.y)}`;
    if (!d.gap || d.gap.length !== 4) { add(`${id}: missing/invalid gap`); return; }
    const g1 = [d.gap[0], d.gap[1]], g2 = [d.gap[2], d.gap[3]];
    const gapLen = dist(g1[0], g1[1], g2[0], g2[1]);

    const sup = runSupport(g1, g2, segs);
    if (!sup.ok)
      add(`${id}: gap ${pt(g1[0], g1[1])}→${pt(g2[0], g2[1])} does not lie on any wall/envelope segment — closest is ${sup.best.seg ? segStr(sup.best.seg) : "none"} at ${fmt(sup.best.d)}" (> ${TOL.GAP}")`);

    const hd = Math.min(dist(d.x, d.y, g1[0], g1[1]), dist(d.x, d.y, g2[0], g2[1]));
    if (hd > TOL.HINGE)
      add(`${id}: hinge is not at a gap end — nearest gap end is ${fmt(hd)}" away (> ${TOL.HINGE}"); gap ends ${pt(g1[0], g1[1])} / ${pt(g2[0], g2[1])}`);

    if (d.r !== 0) { // r:0 = sliding door, no radius check
      const lo = gapLen * (1 - TOL.R_PCT) - 1e-9, hi = gapLen * (1 + TOL.R_PCT) + 1e-9;
      if (d.r < lo || d.r > hi)
        add(`${id}: swing radius r=${fmt(d.r)} vs gap length ${fmt(gapLen)}" — outside ±${TOL.R_PCT * 100}% [${fmt(gapLen * 0.8)}..${fmt(gapLen * 1.2)}]`);
    }
  });
}

function checkWindows(lv, add) {
  const segs = [...(lv.walls || []), ...envelopeEdges(lv)];
  (lv.windows || []).forEach((w, i) => {
    const g1 = [w[0], w[1]], g2 = [w[2], w[3]];
    const sup = runSupport(g1, g2, segs);
    if (!sup.ok)
      add(`window #${i} ${segStr(w)}: not on any wall/envelope segment — closest is ${sup.best.seg ? segStr(sup.best.seg) : "none"} at ${fmt(sup.best.d)}" (> ${TOL.GAP}")`);
  });
}

function checkFixtures(lv, add) {
  const polys = allPolys(lv);
  (lv.fixtures || []).forEach((f, i) => {
    const corners = fixturePoly(f);
    corners.forEach((c, ci) => {
      const leak = leakDist(c[0], c[1], polys);
      if (leak > TOL.BOUNDS)
        add(`fixture #${i} ${f.kind} @ ${pt(f.x, f.y)}${f.rot ? ` rot ${f.rot}°` : ""}: corner ${ci} ${pt(c[0], c[1])} leaks OUTSIDE the floor by ${fmt(leak)}"`);
    });
  });
}

/* ------------------------------ preset checks ---------------------------- */
const pieceStr = (it) => `${it.type} @ ${pt(it.x, it.y)}${it.rot ? ` rot ${it.rot}°` : ""}`;
const isSolid = it => { const c = CATALOG[it.type]; return c && c.solid !== false; };
const seatUnderTable = (ta, tb) =>
  (SEAT_RE.test(ta) && SURFACE_RE.test(tb)) || (SURFACE_RE.test(ta) && SEAT_RE.test(tb));

function checkPresetFloor(floorKey, pieces, add) {
  const lv = FP[floorKey];
  const polysAll = allPolys(lv);
  const indoor = lv.areas.filter(a => a.kind === "indoor").map(a => a.poly);
  const outdoor = lv.areas.filter(a => a.kind === "outdoor").map(a => a.poly);

  const rects = [];
  pieces.forEach((it, i) => {
    const c = CATALOG[it.type];
    if (!c) { add(`piece #${i} "${it.type}": unknown catalog type`); rects.push(null); return; }
    rects.push(rectPoly(it.x, it.y, c.w, c.h, it.rot || 0));
  });

  // 6a — bounds: balcony pieces (main, center y<70) vs the balcony poly;
  //      other main pieces vs the indoor poly; roof pieces vs the union.
  pieces.forEach((it, i) => {
    if (!rects[i]) return;
    let polys = polysAll, zone = "floor";
    if (floorKey === "main") {
      if (it.y < 70) { polys = outdoor; zone = "balcony"; }
      else { polys = indoor; zone = "indoor area"; }
    }
    rects[i].forEach((cnr, ci) => {
      const leak = leakDist(cnr[0], cnr[1], polys);
      if (leak > TOL.BOUNDS)
        add(`${pieceStr(it)}: corner ${ci} ${pt(cnr[0], cnr[1])} leaks outside the ${zone} by ${fmt(leak)}"`);
    });
  });

  // 6b — pairwise solid overlap (SAT), seat-under-table exempt
  for (let i = 0; i < pieces.length; i++) {
    if (!rects[i] || !isSolid(pieces[i])) continue;
    for (let j = i + 1; j < pieces.length; j++) {
      if (!rects[j] || !isSolid(pieces[j])) continue;
      if (seatUnderTable(pieces[i].type, pieces[j].type)) continue;
      const depth = satDepth(rects[i], rects[j]);
      if (depth > TOL.PIECE_PIECE)
        add(`OVERLAP ${pieceStr(pieces[i])} × ${pieceStr(pieces[j])} — penetration ${fmt(depth)}" (> ${TOL.PIECE_PIECE}")`);
    }
  }

  // 6c — solid pieces vs fixture footprints
  const obstacles = (lv.fixtures || []).filter(f => OBSTACLE_KINDS.has(f.kind));
  pieces.forEach((it, i) => {
    if (!rects[i] || !isSolid(it)) return;
    for (const f of obstacles) {
      const depth = satDepth(rects[i], fixturePoly(f));
      if (depth > TOL.PIECE_FIXTURE)
        add(`FIXTURE CLASH ${pieceStr(it)} × ${f.kind} @ ${pt(f.x, f.y)} — penetration ${fmt(depth)}" (> ${TOL.PIECE_FIXTURE}")`);
    }
  });

  // 6d — solid pieces vs door swing sectors (r:0 sliders skipped)
  for (const d of (lv.doors || [])) {
    if (!d.r) continue;
    const sector = sectorPoly(d);
    pieces.forEach((it, i) => {
      if (!rects[i] || !isSolid(it)) return;
      const depth = satDepth(rects[i], sector);
      if (depth > TOL.SWING)
        add(`DOOR SWING ${pieceStr(it)} blocks the swing of door hinge ${pt(d.x, d.y)} (r=${d.r}) — penetration ${fmt(depth)}" (> ${TOL.SWING}")`);
    });
  }
}

/* --------------------------------- runner -------------------------------- */
const report = [];   // { group, category, items[] }
let total = 0;
function section(group, category) {
  const items = [];
  report.push({ group, category, items });
  return msg => { items.push(msg); total++; };
}

for (const [key, lv] of Object.entries(FP)) {
  const g = `LEVEL ${key} — ${lv.label}`;
  checkEnvelope(lv, section(g, "1 ENVELOPE"));
  checkWalls(lv, section(g, "2 WALL GRAPH"));
  checkDoors(lv, section(g, "3 DOORS"));
  checkWindows(lv, section(g, "4 WINDOWS"));
  checkFixtures(lv, section(g, "5 FIXTURES"));
}

for (const pk of PRESET_ORDER) {
  const preset = PRESETS[pk];
  if (!preset) continue;
  const g = `PRESET "${pk}" — ${preset.name}`;
  for (const floorKey of Object.keys(FP)) {
    if (!Array.isArray(preset[floorKey])) continue;
    checkPresetFloor(floorKey, preset[floorKey], section(g, `6 ${floorKey.toUpperCase()} pieces`));
  }
}

/* --------------------------------- output -------------------------------- */
console.log("500 Waverly — geometry integrity report");
console.log("========================================");
if (total === 0) {
  console.log("ALL CLEAR");
  process.exit(0);
}
let lastGroup = null;
for (const { group, category, items } of report) {
  if (!items.length) continue;
  if (group !== lastGroup) { console.log(`\n${group}`); lastGroup = group; }
  console.log(`  [${category}] — ${items.length} issue(s)`);
  for (const it of items) console.log(`    - ${it}`);
}
console.log(`\nTOTAL: ${total} issue(s) found.`);
process.exit(1);
