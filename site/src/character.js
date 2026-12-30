import * as T from "three";
import { mat, mesh, ball, block, cyl, capsule, rod, group } from "./models.js";

// Yue Chen as a small figure: long wavy auburn hair with a fringe, a black blazer
// with gold buttons and a yellow pom-pom, a dark plaid skirt, and a compact camera.
const SKIN = "#fbcdb2",
  HAIR = "#874131",
  HAIR_DEEP = "#6f3327",
  HAIR_LIGHT = "#ad5b41",
  BLAZER = "#25242c",
  GOLD = "#dcb659",
  TIGHTS = "#34313c",
  SHOE = "#1d1b20";

function plaid() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const x = c.getContext("2d");
  x.fillStyle = "#3b4048";
  x.fillRect(0, 0, 64, 64);
  x.fillStyle = "#2c3038";
  x.fillRect(0, 0, 32, 32);
  x.fillRect(32, 32, 32, 32);
  x.strokeStyle = "#8d96a0";
  x.lineWidth = 2;
  for (const p of [16, 48]) {
    x.beginPath();
    x.moveTo(p, 0);
    x.lineTo(p, 64);
    x.moveTo(0, p);
    x.lineTo(64, p);
    x.stroke();
  }
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.repeat.set(6, 1.4);
  return t;
}

const seeded = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// ---------- Hair: solid, flattened locks that taper to a point ----------
// The skull the hair lies on, in the head's own space (face towards +z).
const SK = { cy: 0.1, cz: -0.04, rx: 0.538, ry: 0.508, rz: 0.488 };
const onSkull = (d, lift = 0) => new T.Vector3(d.x * (SK.rx + lift), SK.cy + d.y * (SK.ry + lift), SK.cz + d.z * (SK.rz + lift));
// Direction from the skull centre: `az` 0 is straight back, `polar` 0 is the top.
const dirAt = (az, polar) => new T.Vector3(Math.sin(az) * Math.sin(polar), Math.cos(polar), -Math.cos(az) * Math.sin(polar));
const slerp = (a, b, t) => {
  const w = a.angleTo(b);
  if (w < 1e-4) return a.clone();
  return a.clone().multiplyScalar(Math.sin((1 - t) * w) / Math.sin(w)).add(b.clone().multiplyScalar(Math.sin(t * w) / Math.sin(w)));
};

const hairMaterial = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.5 });
const SHINE = new T.Color("#e7a274");

// One lock: a ribbon with a rounded section swept along `path(s)`, s in 0..1,
// full for most of its length and pointed at the end. A band of light is baked
// in around the crown so every lock shares the same highlight ring.
function lock(parent, path, width, { flat = 0.3, tip = 0.62, rootColor = HAIR_DEEP, tipColor = HAIR_LIGHT, segments = 34, shine = 0.3, from = 0, rootWidth = 0.5 } = {}) {
  const ring = 18,
    pos = [],
    col = [],
    uv = [],
    idx = [],
    a = new T.Color(rootColor),
    b = new T.Color(tipColor),
    c = new T.Color(),
    P = new T.Vector3(),
    tangent = new T.Vector3(),
    out = new T.Vector3(),
    side = new T.Vector3(),
    up = new T.Vector3();
  for (let i = 0; i <= segments; i++) {
    const s = from + (1 - from) * (i / segments),
      k = i / segments;
    P.copy(path(s));
    tangent.copy(path(Math.min(1, s + 0.01))).sub(path(Math.max(0, s - 0.01))).normalize();
    out.set(P.x, Math.max(0, P.y - SK.cy), P.z - SK.cz).normalize();
    side.crossVectors(tangent, out).normalize();
    up.crossVectors(side, tangent).normalize();
    const w = Math.max(0.004, width * (rootWidth + (1 - rootWidth) * smooth(0, 0.12, k)) * Math.pow(1 - smooth(tip, 1, k), 0.6)),
      band = Math.exp(-Math.pow((P.y - 0.4) / 0.065, 2)) * shine;
    for (let j = 0; j < ring; j++) {
      const t = (j / ring) * Math.PI * 2,
        cx = Math.sign(Math.cos(t)) * Math.pow(Math.abs(Math.cos(t)), 0.8) * w,
        cy = (Math.sign(Math.sin(t)) * Math.pow(Math.abs(Math.sin(t)), 0.8) + 0.55) * w * flat;
      pos.push(P.x + side.x * cx + up.x * cy, P.y + side.y * cx + up.y * cy, P.z + side.z * cx + up.z * cy);
      c.copy(a).lerp(b, Math.pow(s, 1.25)).lerp(SHINE, band * (Math.sin(t) > -0.2 ? 1 : 0.2));
      col.push(c.r, c.g, c.b);
      uv.push(j / ring, s);
    }
  }
  for (let i = 0; i < segments; i++)
    for (let j = 0; j < ring; j++) {
      const p0 = i * ring + j,
        p1 = i * ring + ((j + 1) % ring);
      idx.push(p0, p0 + ring, p1, p1, p0 + ring, p1 + ring);
    }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(col, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  const m = new T.Mesh(g, hairMaterial);
  m.castShadow = true;
  parent.add(m);
  return m;
}

// ---------- The hairstyle: long loose waves ----------
// Built the way sculptors block out stylised hair: one smooth mass gives the
// silhouette, then a few clumps of clearly different sizes lie on top of it.
// Mass and clumps share one surface, so the waves line up instead of clashing.
const PART = 0.07; // the parting sits a little to her left
const SPAN = 2.36; // how far round the head the hair reaches, each side

// A point on the hair `s` of the way from the parting to the tip, at angle `th`
// round the head (0 = straight back). `lift` raises it off the surface.
function drape(th, s, { length, lift = 0, curl = 0 }) {
  const arc = 0.8,
    crown = arc / (arc + length),
    q = 0.5 - 0.47 * Math.abs(th);
  if (s < crown) {
    const root = new T.Vector3(PART, Math.cos(q), -Math.sin(q)).normalize();
    return onSkull(slerp(root, dirAt(th, 1.46), s / crown), 0.012 + lift * smooth(0, 0.45, s / crown));
  }
  const d = (length * (s - crown)) / (1 - crown), // how far below the ears
    grow = smooth(0, 0.4, d),
    swing = d * 5 + th * 1.15 + 0.6,
    r = (SK.rx + 0.012 + lift) * Math.sin(1.46) + 0.025 * Math.sin(Math.min(1, d / 0.55) * Math.PI * 0.5) - 0.12 * Math.pow(d / 1.4, 2) + 0.06 * grow * Math.sin(swing) + curl * smooth(length * 0.72, length, d),
    a = th + 0.12 * grow * Math.cos(swing);
  return new T.Vector3(Math.sin(a) * r, SK.cy + (SK.ry + 0.012 + lift) * Math.cos(1.46) - d, SK.cz - Math.cos(a) * r * (SK.rz / SK.rx));
}

// The mass: a smooth sheet over the whole drape, with a softly scalloped hem.
function hairMass(parent) {
  const nu = 72,
    nv = 54,
    pos = [],
    col = [],
    idx = [],
    a = new T.Color(HAIR_DEEP),
    b = new T.Color(HAIR),
    c = new T.Color();
  for (let j = 0; j <= nv; j++)
    for (let i = 0; i <= nu; i++) {
      const th = (i / nu - 0.5) * 2 * SPAN,
        length = 0.8 * (1 - 0.3 * Math.pow(th / SPAN, 2)) + 0.06 * Math.abs(Math.sin(th * 3.4 + 0.5)),
        P = drape(th, j / nv, { length });
      pos.push(P.x, P.y, P.z);
      c.copy(a).lerp(b, Math.pow(j / nv, 1.2)).lerp(SHINE, Math.exp(-Math.pow((P.y - 0.4) / 0.065, 2)) * 0.26);
      col.push(c.r, c.g, c.b);
    }
  for (let j = 0; j < nv; j++)
    for (let i = 0; i < nu; i++) {
      const p0 = j * (nu + 1) + i;
      idx.push(p0, p0 + nu + 1, p0 + 1, p0 + 1, p0 + nu + 1, p0 + nu + 2);
    }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  const m = new T.Mesh(g, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, side: T.DoubleSide }));
  m.castShadow = true;
  parent.add(m);
  return m;
}

function longWaves(head) {
  const rnd = seeded(21),
    sway = [[hairMass(head), 0.5]],
    clump = (th, width, length, lift, curl, options) =>
      sway.push([lock(head, (s) => drape(th, s, { length: length * (1 - 0.34 * Math.pow(th / SPAN, 2)), lift, curl }), width, { segments: 52, rootWidth: 0.22, ...options }), 1]);
  // Primary clumps: few, wide, and never two the same.
  for (let i = 0; i < 9; i++)
    clump(((i + 0.5) / 9 - 0.5) * 2 * 2.26 + (rnd() - 0.5) * 0.16, 0.165 + rnd() * 0.05, 1.08 + rnd() * 0.2, 0.012 + (i % 2) * 0.02, (i % 2 ? 1 : -1) * 0.035, { flat: 0.36, tip: 0.68 });
  // Secondary clumps in the gaps, narrower and of mixed lengths.
  for (let i = 0; i < 6; i++)
    clump(((i + 0.5) / 6 - 0.5) * 2 * 2.0 + (rnd() - 0.5) * 0.3, 0.09 + rnd() * 0.035, 0.86 + rnd() * 0.34, 0.044, (rnd() - 0.5) * 0.08, { flat: 0.36, tip: 0.64, rootColor: HAIR });
  // A few thin accents on top.
  for (const th of [-1.6, 0.75, 1.9]) clump(th, 0.055, 0.9 + rnd() * 0.25, 0.058, 0.05, { flat: 0.45, tip: 0.55, rootColor: HAIR, shine: 0.15 });
  // The fringe: two long pieces swept to the cheeks, three shorter ones between.
  const root = (u) => new T.Vector3(PART + u * 0.2, Math.cos(0.42), Math.sin(0.42)).normalize(),
    piece = (u, phi, end, width, bulge) => {
      const b = new T.Vector3(Math.sin(phi) * Math.sin(end), Math.cos(end), Math.cos(phi) * Math.sin(end));
      lock(head, (s) => onSkull(slerp(root(u), b, s), 0.008 + 0.034 * smooth(0, 0.3, s) + bulge * Math.sin(Math.PI * Math.min(1, s * 1.1)) - 0.03 * smooth(0.6, 1, s)), width, { flat: 0.4, tip: 0.66, rootWidth: 0.2, rootColor: HAIR_DEEP, tipColor: HAIR, segments: 34, shine: 0.22 });
    };
  piece(-0.5, -1.02, 1.62, 0.115, 0.04);
  piece(0.5, 1.06, 1.66, 0.12, 0.04);
  piece(-0.3, -0.5, 1.42, 0.085, 0.028);
  piece(-0.02, -0.08, 1.38, 0.07, 0.024);
  piece(0.28, 0.42, 1.44, 0.09, 0.028);
  return sway;
}

export function makeCharacter() {
  const root = new T.Group(),
    body = group(root, [0, 1.12, 0]);
  const legs = [];
  for (const side of [-1, 1]) {
    const leg = group(root, [side * 0.16, 1.06, 0]);
    capsule(leg, TIGHTS, [0, -0.44, 0], [0.2, 0.52, 0.2]);
    capsule(leg, SHOE, [0, -0.93, 0.07], [0.25, 0.1, 0.42]);
    block(leg, "#cfc8ba", [0, -1.005, 0.07], [0.2, 0.035, 0.42]);
    legs.push(leg);
  }
  // Pleated plaid skirt.
  const skirt = mesh(
    body,
    new T.CylinderGeometry(0.36, 0.6, 0.5, 18, 1, true),
    new T.MeshStandardMaterial({ map: plaid(), roughness: 0.9, side: T.DoubleSide }),
    [0, -0.2, 0],
  );
  skirt.scale.z = 0.86;
  // Blazer, a little oversized.
  capsule(body, BLAZER, [0, 0.3, 0], [0.76, 0.5, 0.52]);
  const hem = cyl(body, BLAZER, [0, 0.02, 0], [0.43, 0.3, 0.335]);
  hem.scale.set(0.43, 0.3, 0.335);
  // Cream collar inside the lapels.
  const collar = block(body, "#f4ecdf", [0, 0.6, 0.2], [0.2, 0.26, 0.06]);
  collar.rotation.x = -0.2;
  for (const side of [-1, 1]) {
    const lapel = block(body, "#2f2e38", [side * 0.12, 0.54, 0.235], [0.12, 0.36, 0.03]);
    lapel.rotation.z = side * 0.38;
    lapel.rotation.x = -0.16;
  }
  for (let i = 0; i < 3; i++) ball(body, mat(GOLD, { metalness: 0.5, roughness: 0.35 }), [0.03, 0.33 - i * 0.17, 0.262 - i * 0.004], [0.036, 0.036, 0.02]);
  // The yellow pom-pom from her photo.
  const pom = group(body, [0.2, 0.0, 0.28]);
  for (let i = 0; i < 9; i++)
    ball(pom, i % 2 ? "#f4d264" : "#eabf45", [Math.sin(i * 2.4) * 0.03, Math.cos(i * 1.7) * 0.03, Math.sin(i * 1.1) * 0.03], [0.07, 0.07, 0.07]);
  rod(body, GOLD, [0.14, 0.02, 0.27], [0.2, 0.0, 0.29], 0.012);
  const arms = [];
  for (const side of [-1, 1]) {
    const arm = group(body, [side * 0.42, 0.5, 0]);
    capsule(arm, BLAZER, [side * 0.03, -0.3, 0], [0.25, 0.36, 0.26]);
    ball(arm, mat(GOLD, { metalness: 0.5, roughness: 0.35 }), [side * 0.13, -0.55, 0.04], [0.03, 0.03, 0.02]);
    ball(arm, SKIN, [side * 0.03, -0.66, 0.02], [0.12, 0.13, 0.12]);
    arms.push(arm);
  }
  // Compact camera on a strap.
  for (const x of [-0.17, 0.17]) rod(body, "#5a4a3f", [x, 0.66, 0.2], [x * 0.5, 0.2, 0.33], 0.014);
  const cam = group(body, [0, 0.14, 0.36]);
  block(cam, "#2b2c30", [0, 0, 0], [0.3, 0.19, 0.11]);
  block(cam, "#44464c", [0, 0.105, 0], [0.3, 0.025, 0.11]);
  for (const [z, r, c] of [[0.07, 0.075, "#1b1c1f"], [0.1, 0.058, "#6f93a8"]]) {
    const l = cyl(cam, c, [0.03, -0.005, z], [r, 0.05, r]);
    l.rotation.x = Math.PI / 2;
  }
  ball(cam, "#d9d2c4", [-0.1, 0.125, 0], [0.025, 0.014, 0.025]);

  const head = group(body, [0, 1.02, 0.02]);
  ball(head, SKIN, [0, 0, 0], [0.5, 0.5, 0.44]);
  // The head keeps its round shape; only its size is reduced.
  head.scale.setScalar(0.9);
  // A dark scalp under the hair; the locks themselves come last.
  ball(head, HAIR, [0, 0.08, -0.09], [0.495, 0.43, 0.435]);
  // Face.
  for (const side of [-1, 1]) {
    ball(head, "#fffaf2", [side * 0.19, 0.0, 0.385], [0.1, 0.12, 0.03]);
    ball(head, "#3a2a26", [side * 0.185, -0.005, 0.412], [0.066, 0.086, 0.016]);
    ball(head, "#fffdf6", [side * 0.165, 0.03, 0.428], [0.02, 0.024, 0.006]);
    ball(head, "#f2a79a", [side * 0.3, -0.16, 0.335], [0.1, 0.05, 0.012]);
  }
  ball(head, "#eebfa6", [0, -0.1, 0.43], [0.04, 0.045, 0.035]);
  const lips = new T.CatmullRomCurve3([
    new T.Vector3(-0.075, -0.235, 0.385),
    new T.Vector3(0, -0.255, 0.408),
    new T.Vector3(0.075, -0.235, 0.385),
  ]);
  mesh(head, new T.TubeGeometry(lips, 10, 0.02, 6, false), "#b4493d");
  const locks = longWaves(head);
  // Where the parting ends at the crown, a small patch closes the whorl.
  ball(head, HAIR_DEEP, onSkull(new T.Vector3(PART, Math.cos(0.5), -Math.sin(0.5)).normalize(), 0.012).toArray(), [0.06, 0.03, 0.06]);
  root.userData = { body, head, legs, arms, locks, pom };
  return root;
}

export function animateCharacter(root, walkTime, speed, clock, reduced = false) {
  const { body, head, legs, arms, locks, pom } = root.userData;
  const walk = reduced ? 0 : speed,
    phase = walkTime * 9,
    idle = reduced ? 0 : 1 - speed;
  legs[0].rotation.x = Math.sin(phase) * 0.5 * walk;
  legs[1].rotation.x = -Math.sin(phase) * 0.5 * walk;
  arms[0].rotation.x = -Math.sin(phase) * 0.4 * walk;
  arms[1].rotation.x = Math.sin(phase) * 0.4 * walk;
  body.position.y = 1.12 + Math.abs(Math.sin(phase)) * 0.06 * walk + Math.sin(clock * 1.6) * 0.012 * idle;
  // Standing still, she looks around a little.
  head.rotation.y = Math.sin(clock * 0.5) * 0.22 * idle;
  head.rotation.z = Math.sin(clock * 0.8) * 0.03 * idle;
  // Each lock swings a little behind the one before it.
  locks.forEach(([lock, amount], i) => {
    lock.rotation.z = (Math.sin(phase - i * 0.45) * 0.035 * walk + Math.sin(clock * 1.1 + i * 0.7) * 0.012 * idle) * amount;
    lock.rotation.x = Math.max(0, Math.sin(phase * 2 - i * 0.3)) * 0.03 * walk * amount;
  });
  pom.rotation.z = Math.sin(phase * 1 + 1) * 0.5 * walk;
}
