import * as T from "three";
const materials = new Map();
export function mat(color, options = {}) {
  const key = JSON.stringify([color, options]);
  if (!materials.has(key))
    materials.set(
      key,
      new T.MeshStandardMaterial({ color, roughness: 0.86, ...options }),
    );
  return materials.get(key);
}
const sphere = new T.SphereGeometry(1, 16, 12),
  box = new T.BoxGeometry(1, 1, 1),
  cylinder = new T.CylinderGeometry(1, 1, 1, 12);
export function mesh(g, geo, color, p = [0, 0, 0], s = [1, 1, 1]) {
  const m = new T.Mesh(geo, color?.isMaterial ? color : mat(color));
  m.position.set(...p);
  m.scale.set(...s);
  m.castShadow = true;
  m.receiveShadow = true;
  g.add(m);
  return m;
}
export const ball = (g, c, p, s) => mesh(g, sphere, c, p, s);
export const block = (g, c, p, s) => mesh(g, box, c, p, s);
export const cyl = (g, c, p, s) => mesh(g, cylinder, c, p, s);
export function capsule(g, c, p, s) {
  return mesh(g, new T.CapsuleGeometry(0.5, 1, 5, 10), c, p, s);
}
export function rod(g, c, a, b, r = 0.045) {
  const A = new T.Vector3(...a),
    B = new T.Vector3(...b),
    m = cyl(g, c, A.clone().add(B).multiplyScalar(0.5).toArray(), [
      r,
      A.distanceTo(B),
      r,
    ]);
  m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), B.sub(A).normalize());
  return m;
}
export function torus(g, c, p, r = 0.4, tube = 0.04) {
  return mesh(g, new T.TorusGeometry(r, tube, 8, 32), c, p);
}
export function group(parent, p = [0, 0, 0]) {
  const g = new T.Group();
  g.position.set(...p);
  parent?.add(g);
  return g;
}
export function makeHiker() {
  const root = new T.Group(),
    body = group(root, [0, 1.23, 0]);
  const green = "#355b43",
    lime = "#8bab3b",
    tan = "#c9b68b",
    skin = "#f3c497",
    hair = "#322a25",
    dark = "#272c25",
    orange = "#e59b46";
  // Hinged limbs form a genuine walk cycle from all camera angles.
  const legs = [];
  for (const side of [-1, 1]) {
    const leg = group(root, [side * 0.18, 1.17, 0]);
    capsule(leg, tan, [0, -0.4, 0], [0.27, 0.5, 0.29]);
    block(leg, "#b7a27a", [side * 0.13, -0.28, 0.035], [0.035, 0.19, 0.16]);
    capsule(leg, green, [0, -0.88, 0.08], [0.28, 0.18, 0.42]);
    block(leg, dark, [0, -1.02, 0.12], [0.31, 0.085, 0.5]);
    for (let k = 0; k < 3; k++)
      rod(
        leg,
        orange,
        [-0.09, -0.82, 0.19 + k * 0.04],
        [0.09, -0.82, 0.19 + k * 0.04],
        0.012,
      );
    legs.push(leg);
  }
  capsule(body, green, [0, 0.24, 0], [0.7, 0.5, 0.46]);
  ball(body, lime, [-0.21, 0.48, 0.08], [0.22, 0.2, 0.21]);
  ball(body, lime, [0.21, 0.48, 0.08], [0.22, 0.2, 0.21]);
  block(body, "#ada17a", [0, 0.19, 0.25], [0.27, 0.65, 0.035]);
  rod(body, orange, [0.18, -0.08, 0.255], [0.19, 0.49, 0.25], 0.015);
  for (const side of [-1, 1]) {
    block(body, green, [side * 0.22, 0.04, 0.25], [0.16, 0.2, 0.035]);
    rod(
      body,
      orange,
      [side * 0.15, 0.14, 0.28],
      [side * 0.29, 0.22, 0.28],
      0.012,
    );
  }
  // Teal hiking pack and straps.
  capsule(body, "#285e61", [0, 0.24, -0.34], [0.57, 0.5, 0.29]);
  capsule(body, "#447c75", [0, 0.55, -0.36], [0.57, 0.11, 0.3]);
  for (const x of [-0.25, 0.25])
    rod(body, "#777652", [x, 0.53, -0.03], [x, -0.04, 0.28], 0.036);
  cyl(body, "#4c95a8", [0.39, 0.25, -0.24], [0.08, 0.35, 0.08]);
  const arms = [];
  for (const side of [-1, 1]) {
    let arm = group(body, [side * 0.39, 0.46, 0]);
    capsule(arm, green, [side * 0.035, -0.27, 0], [0.23, 0.32, 0.25]);
    capsule(arm, lime, [side * 0.035, -0.13, 0.03], [0.24, 0.14, 0.25]);
    ball(arm, skin, [side * 0.04, -0.58, 0.035], [0.13, 0.15, 0.12]);
    arms.push(arm);
  }
  // Camera suspended in front of the jacket.
  for (const x of [-0.2, 0.2])
    rod(body, dark, [x, 0.5, 0.29], [x * 0.6, -0.15, 0.36], 0.018);
  block(body, "#292e2c", [0, -0.11, 0.38], [0.32, 0.23, 0.17]);
  cyl(body, "#161f22", [0, -0.11, 0.5], [0.105, 0.11, 0.105]).rotation.x =
    Math.PI / 2;
  cyl(body, "#56818c", [0, -0.11, 0.565], [0.063, 0.014, 0.063]).rotation.x =
    Math.PI / 2;
  block(body, "#a7afaa", [0.11, -0.02, 0.48], [0.06, 0.035, 0.01]);
  const head = group(body, [0, 0.94, 0.015]);
  ball(head, skin, [0, 0, 0], [0.49, 0.53, 0.41]);
  ball(head, hair, [0, 0.19, -0.09], [0.51, 0.46, 0.37]);
  ball(head, hair, [-0.34, 0.15, 0.08], [0.18, 0.38, 0.25]);
  let fringe = ball(head, hair, [-0.16, 0.34, 0.27], [0.36, 0.17, 0.2]);
  fringe.rotation.z = 0.36;
  ball(head, hair, [0.3, 0.28, 0.13], [0.17, 0.27, 0.23]);
  // Warm face, round glasses, brows and a quiet smile.
  for (const side of [-1, 1]) {
    ball(head, skin, [side * 0.46, -0.03, 0.02], [0.1, 0.14, 0.09]);
    ball(head, "#dd997d", [side * 0.28, -0.18, 0.342], [0.11, 0.045, 0.012]);
    ball(head, "#fffaf0", [side * 0.19, 0.015, 0.364], [0.115, 0.14, 0.035]);
    ball(head, "#67422c", [side * 0.18, 0.005, 0.398], [0.057, 0.08, 0.015]);
    ball(head, "#fffdf1", [side * 0.165, 0.04, 0.414], [0.017, 0.022, 0.006]);
    const lens = torus(
      head,
      "#744d32",
      [side * 0.205, 0.01, 0.415],
      0.165,
      0.022,
    );
    lens.scale.set(1, 0.92, 1);
    rod(
      head,
      hair,
      [side * 0.1, 0.22, 0.365],
      [side * 0.3, 0.24, 0.325],
      0.018,
    );
    rod(
      head,
      "#744d32",
      [side * 0.36, 0.06, 0.39],
      [side * 0.47, 0.08, 0.04],
      0.016,
    );
  }
  rod(head, "#744d32", [-0.04, 0.035, 0.42], [0.04, 0.035, 0.42], 0.015);
  ball(head, skin, [0, -0.09, 0.412], [0.055, 0.075, 0.06]);
  let smile = new T.CatmullRomCurve3([
    new T.Vector3(-0.105, -0.235, 0.365),
    new T.Vector3(0, -0.263, 0.392),
    new T.Vector3(0.1, -0.228, 0.365),
  ]);
  mesh(head, new T.TubeGeometry(smile, 12, 0.013, 5, false), "#b66b51");
  const braids = [];
  for (const side of [-1, 1]) {
    const braid = group(head, [side * 0.43, -0.17, 0.1]);
    for (let i = 0; i < 6; i++) {
      ball(
        braid,
        hair,
        [Math.sin(i * 2) * 0.045, -i * 0.135, 0.06 + i * 0.05],
        [0.105 - i * 0.006, 0.11, 0.1 - i * 0.004],
      );
    }
    ball(braid, orange, [0, -0.72, 0.32], [0.065, 0.035, 0.055]);
    braids.push(braid);
  }
  root.userData = { body, head, legs, arms, braids };
  return root;
}
export function animateHiker(root, time, speed, reduced = false) {
  const { body, legs, arms, braids } = root.userData;
  const walk = reduced ? 0 : speed,
    phase = time * 9;
  legs[0].rotation.x = Math.sin(phase) * 0.48 * walk;
  legs[1].rotation.x = -Math.sin(phase) * 0.48 * walk;
  arms[0].rotation.x = -Math.sin(phase) * 0.36 * walk;
  arms[1].rotation.x = Math.sin(phase) * 0.36 * walk;
  body.position.y = 1.23 + Math.abs(Math.sin(phase)) * 0.055 * walk;
  braids.forEach((b, i) => (b.rotation.z = Math.sin(phase + i) * 0.07 * walk));
}
export function pine(g, x, y, z, s = 1, c = "#3e8271") {
  const t = group(g, [x, y, z]);
  rod(t, "#826e52", [0, 0, 0], [0, 2.9 * s, 0], 0.1 * s);
  for (let i = 0; i < 4; i++) {
    let m = mesh(
      t,
      new T.ConeGeometry(1, 1, 9),
      c,
      [0, (1.1 + i * 0.57) * s, 0],
      [(0.8 - i * 0.14) * s, 1.4 * s, (0.8 - i * 0.14) * s],
    );
    m.rotation.y = i * 0.9;
  }
  return t;
}
export function roundTree(g, x, y, z, s = 1, colors = ["#86b56b", "#b3cf76"]) {
  const t = group(g, [x, y, z]);
  rod(t, "#8b7865", [0, 0, 0], [0, 2.15 * s, 0], 0.14 * s);
  for (let i = 0; i < 3; i++) {
    const a = i * 2.4;
    rod(
      t,
      "#8b7865",
      [0, 1 * s, 0],
      [Math.cos(a) * 0.55 * s, 2 * s, Math.sin(a) * 0.55 * s],
      0.085 * s,
    );
    ball(
      t,
      colors[i % colors.length],
      [Math.cos(a) * 0.42 * s, (2.1 + i * 0.17) * s, Math.sin(a) * 0.42 * s],
      [0.8 * s, 0.81 * s, 0.75 * s],
    );
  }
  return t;
}
export function palm(g, x, y, z, s = 1, c = "#719f79") {
  let t = group(g, [x, y, z]);
  for (let i = 0; i < 7; i++)
    cyl(
      t,
      "#b7a080",
      [i * 0.035 * s, (i * 0.3 + 0.15) * s, 0],
      [0.13 * s, 0.32 * s, 0.13 * s],
    );
  for (let i = 0; i < 7; i++) {
    let a = (i * Math.PI * 2) / 7;
    let leaf = ball(
      t,
      c,
      [Math.cos(a) * 0.67 * s, 2.1 * s, Math.sin(a) * 0.67 * s],
      [0.95 * s, 0.1 * s, 0.26 * s],
    );
    leaf.rotation.y = -a;
    leaf.rotation.z = 0.18 * Math.cos(a);
  }
  for (let i = 0; i < 3; i++)
    ball(
      t,
      "#a57c53",
      [Math.sin(i * 2) * 0.16 * s, 1.9 * s, Math.cos(i * 2) * 0.16 * s],
      [0.16 * s, 0.2 * s, 0.16 * s],
    );
  return t;
}
export function cactus(g, x, y, z, s = 1) {
  let t = group(g, [x, y, z]);
  capsule(t, "#77a58c", [0, 1 * s, 0], [0.4 * s, 1.3 * s, 0.4 * s]);
  for (let side of [-1, 1]) {
    rod(t, "#79ac90", [0, 0.8 * s, 0], [side * 0.55 * s, 0.8 * s, 0], 0.13 * s);
    capsule(
      t,
      "#8bb59b",
      [side * 0.55 * s, 1.15 * s, 0],
      [0.25 * s, 0.55 * s, 0.25 * s],
    );
  }
  ball(t, "#eba291", [0, 1.9 * s, 0], [0.19 * s, 0.09 * s, 0.18 * s]);
  return t;
}
export function coral(g, x, y, z, s = 1, color = "#d79bc2") {
  let t = group(g, [x, y, z]);
  for (let i = 0; i < 5; i++) {
    const a = i * 1.6,
      len = 0.55 + (i % 3) * 0.3;
    rod(
      t,
      color,
      [0, 0, 0],
      [Math.cos(a) * 0.45 * s, len * s, Math.sin(a) * 0.4 * s],
      0.095 * s,
    );
    ball(
      t,
      color,
      [Math.cos(a) * 0.45 * s, len * s, Math.sin(a) * 0.4 * s],
      [0.12 * s, 0.12 * s, 0.12 * s],
    );
    rod(
      t,
      color,
      [Math.cos(a) * 0.25 * s, len * 0.6 * s, Math.sin(a) * 0.25 * s],
      [Math.cos(a + 0.8) * 0.7 * s, len * 0.9 * s, Math.sin(a + 0.8) * 0.6 * s],
      0.06 * s,
    );
  }
  return t;
}
export function lantern(g, x, y, z) {
  cyl(g, "#d3a156", [x, y, z], [0.19, 0.09, 0.19]);
  cyl(
    g,
    mat("#fff2b0", { emissive: "#ffcf6f", emissiveIntensity: 0.6 }),
    [x, y + 0.2, z],
    [0.13, 0.32, 0.13],
  );
  cyl(g, "#d3a156", [x, y + 0.39, z], [0.18, 0.06, 0.18]);
  const loop = torus(g, "#ac8652", [x, y + 0.53, z], 0.11, 0.018);
  return loop;
}
export function book(g, x = 0, y = 0.8, z = 0) {
  const b = group(g, [x, y, z]);
  for (let s of [-1, 1]) {
    let page = block(b, "#fff1ce", [s * 0.29, 0, 0], [0.57, 0.08, 0.75]);
    page.rotation.z = s * 0.12;
    block(b, "#8ba8a5", [s * 0.29, -0.07, 0], [0.6, 0.04, 0.8]).rotation.z =
      s * 0.12;
    for (let i = 0; i < 4; i++) {
      const line = block(
        b,
        "#b3bdaf",
        [s * 0.29, 0.055, -0.2 + i * 0.12],
        [0.36, 0.008, 0.012],
      );
      line.rotation.z = s * 0.12;
    }
  }
  return b;
}
export function fish(g, color = "#edc587", s = 1) {
  const f = group(g);
  ball(f, color, [0, 0, 0], [0.8 * s, 0.43 * s, 0.25 * s]);
  let tail = mesh(
    f,
    new T.ConeGeometry(0.4, 0.6, 3),
    color,
    [-0.9 * s, 0, 0],
    [s, s, 0.6 * s],
  );
  tail.rotation.z = -Math.PI / 2;
  for (const side of [-1, 1]) {
    ball(
      f,
      "#fff9e3",
      [0.42 * s, 0.08 * s, side * 0.21 * s],
      [0.13 * s, 0.14 * s, 0.05 * s],
    );
    ball(
      f,
      "#365561",
      [0.45 * s, 0.08 * s, side * 0.25 * s],
      [0.055 * s, 0.07 * s, 0.025 * s],
    );
  }
  let fin = mesh(
    f,
    new T.ConeGeometry(0.25, 0.4, 3),
    "#e4a77e",
    [0, 0.4 * s, 0],
    [s, s, s * 0.5],
  );
  fin.rotation.z = -0.3;
  return f;
}
