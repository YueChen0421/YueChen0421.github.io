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

// Hair texture: dark roots to copper ends, hundreds of fine strands, and a hem cut
// into separate pointed tips (through the alpha channel). `tips` is how many tips
// run across the sheet, `depth` how far up the cuts between them reach, and
// `ragged` how much the tips differ in length.
function hairTexture(tips, depth, seed, ragged) {
  const W = 512,
    H = 512,
    c = document.createElement("canvas"),
    x = c.getContext("2d"),
    rnd = seeded(seed);
  c.width = W;
  c.height = H;
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#40201a");
  g.addColorStop(0.3, "#633026");
  g.addColorStop(0.7, "#874331");
  g.addColorStop(1, "#b0603f");
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);
  for (let i = 0; i < 700; i++) {
    const light = rnd() > 0.45,
      x0 = rnd() * W,
      y0 = rnd() * H * 0.7,
      len = H * (0.25 + rnd() * 0.75),
      drift = (rnd() - 0.5) * 16;
    x.strokeStyle = light ? `rgba(222,140,96,${0.05 + rnd() * 0.17})` : `rgba(40,16,12,${0.08 + rnd() * 0.24})`;
    x.lineWidth = 0.6 + rnd() * 2.4;
    x.beginPath();
    x.moveTo(x0, y0);
    x.bezierCurveTo(x0 + drift, y0 + len * 0.33, x0 - drift, y0 + len * 0.66, x0 + drift * 0.5, y0 + len);
    x.stroke();
  }
  const edges = [0];
  for (let i = 1; i < tips; i++) edges.push(((i + (rnd() - 0.5) * 0.8) / tips) * W);
  edges.push(W);
  const reach = edges.map(() => 1 - ragged + rnd() * ragged),
    image = x.getImageData(0, 0, W, H);
  for (let px = 0, k = 0; px < W; px++) {
    while (px >= edges[k + 1]) k++;
    const t = (px - edges[k]) / (edges[k + 1] - edges[k]),
      peak = Math.pow(1 - Math.abs(2 * t - 1), 0.6) * (0.9 + 0.1 * Math.sin(px * 0.9)),
      cut = Math.round(H * (1 - depth) + H * depth * peak * reach[k]);
    for (let py = cut; py < H; py++) image.data[(py * W + px) * 4 + 3] = 0;
  }
  x.putImageData(image, 0, 0);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.wrapS = T.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

function hairMaterial(tips, depth, seed, tint = "#ffffff", ragged = 0.7) {
  const map = hairTexture(tips, depth, seed, ragged),
    bump = map.clone();
  bump.colorSpace = T.NoColorSpace;
  return new T.MeshStandardMaterial({ map, bumpMap: bump, bumpScale: 2.2, color: tint, roughness: 0.42, alphaTest: 0.5, side: T.DoubleSide });
}

// A smooth sheet of hair: `point(u, v)` gives the surface for u across and v from
// root to tip; the texture runs the same way, so its strands follow the sheet.
function sheet(parent, point, material, nu = 64, nv = 44) {
  const pos = [],
    uv = [],
    idx = [];
  for (let j = 0; j <= nv; j++)
    for (let i = 0; i <= nu; i++) {
      const p = point(i / nu, j / nv);
      pos.push(p.x, p.y, p.z);
      uv.push(i / nu, 1 - j / nv);
    }
  for (let j = 0; j < nv; j++)
    for (let i = 0; i < nu; i++) {
      const a = j * (nu + 1) + i;
      idx.push(a, a + nu + 1, a + 1, a + 1, a + nu + 1, a + nu + 2);
    }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  const m = new T.Mesh(g, material);
  parent.add(m);
  return m;
}

// Where a hair sits: it leaves the crown, follows the skull down to ear level at
// angle `th` (0 = straight back), then falls. On the way down the strands swing
// from side to side and the sheet swells in and out, which reads as loose waves.
function along(th, s, { length: full, reach = 0, phase = 0 }) {
  const length = full * (1 - 0.16 * Math.pow(Math.abs(th) / 2.3, 2)),
    R = 0.545 + reach,
    arc = 0.76,
    crown = arc / (arc + length);
  if (s < crown) {
    const polar = 0.012 + 1.488 * (s / crown),
      r = R * Math.sin(polar);
    return new T.Vector3(Math.sin(th) * r, 0.1 + 0.52 * Math.cos(polar), -Math.cos(th) * r * 0.9 - 0.04);
  }
  const k = (s - crown) / (1 - crown),
    grow = Math.min(1, k * 2.2),
    a = th + 0.13 * Math.sin(k * 9.5 + phase + th * 1.3) * grow,
    r = R * Math.sin(1.5) + 0.07 * Math.sin(Math.min(1, k * 1.8) * Math.PI * 0.5) - 0.1 * k * k + 0.045 * Math.sin(th * 2.6 + k * 8 + phase) * grow;
  return new T.Vector3(Math.sin(a) * r, 0.137 - length * k, -Math.cos(a) * r * 0.9 - 0.04);
}

// A single fine strand lying on the hair, for flyaways.
function strand(parent, th, options, width, color) {
  const points = [];
  for (let i = 0; i <= 26; i++) points.push(along(th, 0.42 + (0.58 * i) / 26, options));
  const m = mesh(parent, new T.TubeGeometry(new T.CatmullRomCurve3(points), 60, width, 5, false), mat(color, { roughness: 0.4 }));
  m.castShadow = false;
  return m;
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
  // Hair, crown first: a dark scalp under everything, then a wispy fringe that
  // leaves the crown and stops just above the eyes.
  ball(head, "#40201a", [0, 0.1, -0.1], [0.515, 0.47, 0.44]);
  const fringe = (lift, drop) => (u, v) => {
    const a = (u - 0.5) * 2.15,
      polar = 0.012 + drop * v,
      r = (0.55 + lift + 0.025 * v * v) * Math.sin(polar);
    return new T.Vector3(Math.sin(a) * r, 0.1 + 0.52 * Math.cos(polar), Math.cos(a) * r * 0.9 - 0.035);
  };
  sheet(head, fringe(0, 1.66), hairMaterial(22, 0.2, 11, "#e6dcd6", 0.35), 48, 30);
  sheet(head, fringe(0.014, 1.7), hairMaterial(17, 0.34, 23, "#ffffff", 0.55), 48, 30);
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
  // The lengths, in three layers from longest (underneath) to shortest (on top),
  // so the hem is stepped like a layered cut. They wrap from one cheek to the other.
  const cape = group(head, [0, 0, 0]),
    locks = [cape];
  [
    [{ length: 1.36, reach: 0, phase: 0.4 }, 2.2, hairMaterial(17, 0.34, 3, "#d2c8c3")],
    [{ length: 1.24, reach: 0.028, phase: 2.3 }, 2.3, hairMaterial(15, 0.42, 5, "#ebe3de")],
    [{ length: 1.1, reach: 0.054, phase: 4.1 }, 2.36, hairMaterial(13, 0.52, 8)],
  ].forEach(([shape, span, material]) => sheet(cape, (u, v) => along((u - 0.5) * 2 * span, v, shape), material, 96, 56));
  // A few loose strands that leave the surface below the ears.
  [-1.7, 0.3, 1.5].forEach((th, i) => strand(cape, th, { length: 1.12 + i * 0.07, reach: 0.068, phase: i * 1.9 + 1 }, 0.006, "#9a5239"));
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
  locks.forEach((l, i) => {
    l.rotation.z = Math.sin(phase + i) * 0.05 * walk + Math.sin(clock * 1.1 + i) * 0.02 * idle;
    l.rotation.x = (i ? 0.1 : 0.05) * Math.abs(Math.sin(phase)) * walk;
  });
  pom.rotation.z = Math.sin(phase * 1 + 1) * 0.5 * walk;
}
