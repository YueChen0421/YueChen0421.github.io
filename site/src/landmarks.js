import * as T from "three";
import { mat, mesh, ball, block, cyl, rod, torus, group, capsule, book, lantern } from "./models.js";
import { LAND } from "./land-dots.js";
import { en } from "./lang.js";
import { hung } from "./camps/expression.js";

const TAU = Math.PI * 2;

function paint(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  // Redraw once the display face has loaded.
  document.fonts.load('700 40px "YC Serif"', "茶饮铺").then(() => {
    draw(c.getContext("2d"), w, h);
    t.needsUpdate = true;
  });
  return t;
}
const board = (g, texture, p, w, h, double = true) =>
  mesh(
    g,
    new T.PlaneGeometry(w, h),
    new T.MeshStandardMaterial({ map: texture, roughness: 0.9, side: double ? T.DoubleSide : T.FrontSide }),
    p,
  );
const sign = (text, bg, fg, size = 92) =>
  paint(512, 128, (x, w, h) => {
    x.fillStyle = bg;
    x.fillRect(0, 0, w, h);
    x.fillStyle = fg;
    x.font = `700 ${size}px "YC Serif","Songti SC",serif`;
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillText(text, w / 2, h / 2 + 4);
  });

function teaCup(g, p, liquid, scale = 1) {
  const c = group(g, p);
  c.scale.setScalar(scale);
  mesh(c, new T.CylinderGeometry(0.2, 0.145, 0.5, 20), mat(liquid, { roughness: 0.35 }), [0, 0.25, 0]);
  mesh(c, new T.CylinderGeometry(0.22, 0.22, 0.05, 20), "#fffaf0", [0, 0.52, 0]);
  mesh(c, new T.SphereGeometry(0.2, 18, 9, 0, TAU, 0, Math.PI / 2), mat("#ffffff", { transparent: true, opacity: 0.65, roughness: 0.2 }), [0, 0.54, 0]);
  rod(c, "#fff2df", [0.02, 0.5, 0], [0.14, 1.02, 0], 0.022);
  return c;
}
function fruit(g, p, color, r, leaf = true) {
  ball(g, color, p, [r, r * 0.94, r]);
  if (leaf) ball(g, "#7fae5c", [p[0] + r * 0.2, p[1] + r * 0.95, p[2]], [r * 0.45, r * 0.12, r * 0.24]);
}

// Camp 1: a fruit-tea stall.
function teaStall() {
  const g = new T.Group(),
    wood = "#c98a5b",
    dark = "#9a6038";
  block(g, "#e9d3b4", [0, 0.06, 0.1], [3.1, 0.12, 2.3]);
  block(g, wood, [0, 0.62, 0.55], [2.6, 1.0, 0.5]);
  for (let i = 0; i < 7; i++) block(g, i % 2 ? "#d99a69" : dark, [-1.14 + i * 0.38, 0.62, 0.815], [0.34, 0.94, 0.03]);
  block(g, "#fff3e0", [0, 1.16, 0.58], [2.8, 0.09, 0.72]);
  block(g, "#f7e3c8", [0, 1.35, -0.75], [2.6, 2.5, 0.1]);
  for (const x of [-1.28, 1.28]) {
    rod(g, dark, [x, 0.1, 0.78], [x, 2.35, 0.78], 0.055);
    rod(g, dark, [x, 0.1, -0.78], [x, 2.75, -0.78], 0.055);
  }
  for (let y = 0; y < 2; y++) {
    block(g, dark, [0, 1.42 + y * 0.52, -0.62], [2.2, 0.05, 0.26]);
    for (let i = 0; i < 7; i++)
      cyl(g, ["#ffb08a", "#d8305a", "#ffe08a", "#b7d27a", "#f7a64a"][(i + y * 2) % 5], [-0.9 + i * 0.3, 1.58 + y * 0.52, -0.62], [0.09, 0.27, 0.09]);
  }
  // Striped awning.
  for (let i = 0; i < 9; i++) {
    const strip = group(g, [-1.4 + i * 0.35, 2.52, 0.12]);
    strip.rotation.x = 0.28;
    const color = i % 2 ? "#fff5e6" : "#ee6d43";
    block(strip, color, [0, 0, 0], [0.35, 0.07, 2.1]);
    const lip = cyl(strip, color, [0, -0.04, 1.05], [0.175, 0.06, 0.175]);
    lip.rotation.x = Math.PI / 2;
  }
  board(g, sign(en ? "Tea Stall" : "茶饮铺", "#8f3d1d", "#ffeeda", en ? 84 : 92), [0, 2.98, 0.52], 1.7, 0.43).rotation.x = -0.12;
  for (const x of [-0.7, 0.7]) rod(g, dark, [x, 2.5, 0.45], [x, 2.86, 0.5], 0.03);
  const cups = [
    teaCup(g, [-0.78, 1.2, 0.62], "#ffa27c", 1.12),
    teaCup(g, [0, 1.2, 0.62], "#c71f4f", 1.12),
    teaCup(g, [0.78, 1.2, 0.62], "#ffd35f", 1.12),
  ];
  // Fruit crates.
  for (const [x, z, color, r] of [[-1.75, 0.95, "#ff9f7d", 0.15], [1.75, 0.95, "#bf1d48", 0.15]]) {
    block(g, "#d9a877", [x, 0.2, z], [0.8, 0.36, 0.6]);
    for (let i = 0; i < 8; i++) fruit(g, [x - 0.25 + (i % 4) * 0.165, 0.43 + (i > 3 ? 0.05 : 0), z - 0.14 + Math.floor(i / 4) * 0.26], color, r * 0.92, i % 3 === 0);
  }
  // Price board.
  const a = group(g, [1.25, 0, 1.75]);
  a.rotation.y = -0.25;
  const price = board(
    a,
    paint(256, 320, (x, w, h) => {
      x.fillStyle = "#26322e";
      x.fillRect(0, 0, w, h);
      x.textAlign = "center";
      x.font = '700 40px "YC Serif",serif';
      x.fillStyle = "#b9c9bf";
      x.fillText("15.9", w / 2, 58);
      x.fillText("14.9", w / 2, 110);
      x.fillText("12.9", w / 2, 296);
      x.fillStyle = "#ffd25e";
      x.font = '700 86px "YC Serif",serif';
      x.fillText("13.9", w / 2, 216);
    }),
    [0, 0.56, 0],
    0.82,
    1.02,
  );
  price.rotation.x = -0.16;
  rod(a, dark, [-0.38, 0, 0.1], [-0.38, 1.1, -0.1], 0.03);
  rod(a, dark, [0.38, 0, 0.1], [0.38, 1.1, -0.1], 0.03);
  rod(a, dark, [0, 1.0, -0.08], [0, 0, -0.5], 0.03);
  g.userData.tick = (t) => cups.forEach((c, i) => (c.position.y = 1.2 + Math.max(0, Math.sin(t * 2.2 - i * 1.1)) * 0.16));
  return g;
}

// Camp 2: the AI workshop, a belt that turns rough notes into finished cards.
function workshop() {
  const g = new T.Group();
  block(g, "#dbe9e0", [0, 0.06, 0], [3.5, 0.12, 2.3]);
  block(g, "#143d38", [0, 0.52, 0.35], [3.4, 0.16, 0.74]);
  for (let i = 0; i < 9; i++) {
    const r = cyl(g, "#3a7c6c", [-1.55 + i * 0.39, 0.5, 0.35], [0.1, 0.8, 0.1]);
    r.rotation.x = Math.PI / 2;
  }
  for (const x of [-1.4, 1.4]) for (const z of [0.1, 0.6]) rod(g, "#2a5c52", [x, 0.1, z], [x, 0.46, z], 0.05);
  // The machine.
  block(g, "#f4fff9", [0, 1.18, 0.1], [1.3, 1.5, 1.2]);
  block(g, "#143d38", [0, 0.79, 0.715], [0.94, 0.42, 0.04]);
  const face = paint(256, 160, (x, w, h) => {
    x.fillStyle = "#0c2f2c";
    x.fillRect(0, 0, w, h);
    x.strokeStyle = "#7ee2b8";
    x.lineWidth = 14;
    x.lineCap = "round";
    x.beginPath();
    x.moveTo(84, 52);
    x.lineTo(84, 78);
    x.moveTo(172, 52);
    x.lineTo(172, 78);
    x.stroke();
    x.beginPath();
    x.arc(128, 84, 36, 0.35, Math.PI - 0.35);
    x.stroke();
  });
  const screen = new T.Mesh(new T.PlaneGeometry(0.98, 0.62), new T.MeshBasicMaterial({ map: face }));
  screen.position.set(0, 1.42, 0.705);
  g.add(screen);
  block(g, "#2fa37c", [0, 1.98, 0.1], [1.42, 0.14, 1.32]);
  rod(g, "#e9f5ee", [0.3, 2.02, 0.1], [0.3, 2.5, 0.1], 0.03);
  const lampMat = new T.MeshStandardMaterial({ color: "#ffd25e", emissive: "#ffb52e", emissiveIntensity: 1 });
  mesh(g, new T.SphereGeometry(0.12, 16, 12), lampMat, [0.3, 2.56, 0.1]);
  const gears = [];
  for (const [x, y, r, dir] of [[0.82, 1.5, 0.34, 1], [0.82, 1.0, 0.22, -1.55], [-0.82, 1.3, 0.3, -1]]) {
    const gear = group(g, [x * 0.83, y, 0.1]);
    gear.rotation.y = Math.PI / 2;
    const wheel = group(gear);
    const disc = cyl(wheel, "#ffb454", [0, 0, 0], [r, 0.1, r]);
    disc.rotation.x = Math.PI / 2;
    for (let i = 0; i < 8; i++) {
      const tooth = block(wheel, "#ffb454", [Math.cos((i * TAU) / 8) * r * 1.08, Math.sin((i * TAU) / 8) * r * 1.08, 0], [r * 0.34, r * 0.34, 0.1]);
      tooth.rotation.z = (i * TAU) / 8;
    }
    gears.push([wheel, dir]);
  }
  // Items on the belt: peach notes go in, white cards come out.
  const items = [];
  for (let i = 0; i < 6; i++) {
    const note = group(g, [0, 0.72, 0.35]);
    ball(note, "#ffb48c", [0, 0, 0], [0.17, 0.14, 0.05]);
    const card = group(g, [0, 0.78, 0.35]);
    block(card, "#ffffff", [0, 0, 0], [0.26, 0.32, 0.05]);
    block(card, "#2fa37c", [0, 0.05, 0.03], [0.17, 0.03, 0.01]);
    block(card, "#b7d9c8", [0, -0.04, 0.03], [0.17, 0.03, 0.01]);
    items.push([note, card]);
  }
  // Desk with a laptop.
  block(g, "#c99a6c", [-1.2, 0.62, -0.75], [1.2, 0.08, 0.7]);
  for (const x of [-1.7, -0.7]) for (const z of [-1, -0.5]) rod(g, "#9c7449", [x, 0.1, z], [x, 0.6, z], 0.04);
  block(g, "#dfe7e4", [-1.2, 0.68, -0.7], [0.6, 0.04, 0.4]);
  const lid = block(g, "#2b423d", [-1.2, 0.9, -0.92], [0.6, 0.42, 0.03]);
  lid.rotation.x = -0.2;
  g.userData.tick = (t) => {
    gears.forEach(([w, d]) => (w.rotation.z = t * d));
    lampMat.emissiveIntensity = 0.5 + Math.max(0, Math.sin(t * 3)) * 1.4;
    items.forEach(([note, card], i) => {
      const x = (((t * 0.42 + i * 0.6) % 3.6) + 3.6) % 3.6 - 1.8;
      note.position.x = card.position.x = x;
      note.visible = x < -0.2;
      card.visible = x > 0.2;
    });
  };
  return g;
}

// Camp 3: photographs on a line, a camera on its tripod, an open notebook.
function photoCabin() {
  const g = new T.Group(),
    loader = new T.TextureLoader();
  block(g, "#e4d4e0", [0, 0.06, 0], [3.3, 0.12, 2.3]);
  for (const x of [-1.5, 1.5]) {
    rod(g, "#7a5470", [x, 0, -0.5], [x, 2.5, -0.5], 0.06);
    ball(g, "#ffd58a", [x, 2.56, -0.5], [0.1, 0.1, 0.1]);
  }
  const sag = (u) => 2.4 - 0.36 * (1 - (2 * u - 1) ** 2);
  for (let i = 0; i < 12; i++)
    rod(g, "#f5dfc0", [-1.5 + (i / 12) * 3, sag(i / 12), -0.5], [-1.5 + ((i + 1) / 12) * 3, sag((i + 1) / 12), -0.5], 0.014);
  for (let i = 1; i < 10; i += 2)
    ball(g, mat("#fff0c0", { emissive: "#ffc75a", emissiveIntensity: 0.9 }), [-1.5 + i * 0.3, sag(i / 10) - 0.06, -0.5], [0.05, 0.06, 0.05]);
  const photos = hung.map((n, i) => {
    const u = 0.2 + i * 0.3,
      p = group(g, [-1.5 + u * 3, sag(u), -0.46]);
    block(p, "#fffaf1", [0, -0.5, 0], [0.74, 0.94, 0.02]);
    // Centre-crop each picture to the 8:9 print instead of stretching it.
    const map = loader.load(`/img/${n}.webp`, (t) => {
      const wide = (t.image.width / t.image.height) * (0.72 / 0.64);
      if (wide > 1) t.repeat.x = 1 / wide;
      else t.repeat.y = wide;
      t.offset.set((1 - t.repeat.x) / 2, (1 - t.repeat.y) / 2);
    });
    map.colorSpace = T.SRGBColorSpace;
    mesh(p, new T.PlaneGeometry(0.64, 0.72), new T.MeshStandardMaterial({ map, roughness: 0.9 }), [0, -0.44, 0.016]);
    block(p, "#ffb454", [0, -0.02, 0.02], [0.06, 0.16, 0.06]);
    return p;
  });
  // Camera on a tripod.
  const cam = group(g, [0.95, 0, 0.75]);
  for (let i = 0; i < 3; i++) rod(cam, "#3b3140", [0, 1.02, 0], [Math.cos(i * 2.1 + 0.4) * 0.42, 0.05, Math.sin(i * 2.1 + 0.4) * 0.42], 0.035);
  const head = group(cam, [0, 1.24, 0]);
  head.rotation.y = Math.PI * 0.86;
  block(head, "#3b3140", [0, 0, 0], [0.66, 0.42, 0.32]);
  block(head, "#8a4f8f", [0, 0.03, 0.165], [0.66, 0.16, 0.01]);
  block(head, "#3b3140", [0, 0.27, 0], [0.24, 0.14, 0.24]);
  for (const [z, r, c] of [[0.24, 0.17, "#26202b"], [0.32, 0.15, "#4a3d52"], [0.4, 0.12, "#8fb6d6"]]) {
    const l = cyl(head, c, [0, -0.01, z], [r, 0.1, r]);
    l.rotation.x = Math.PI / 2;
  }
  // Writing table.
  cyl(g, "#c79b77", [-0.85, 0.52, 0.7], [0.62, 0.09, 0.5]);
  rod(g, "#9a744f", [-0.85, 0.1, 0.7], [-0.85, 0.5, 0.7], 0.08);
  book(g, -0.85, 0.66, 0.7);
  const pen = rod(g, "#8a4f8f", [-0.5, 0.74, 0.55], [-0.2, 1.1, 0.35], 0.03);
  lantern(g, 1.45, 0.14, -0.1);
  g.userData.tick = (t) => {
    photos.forEach((p, i) => (p.rotation.z = Math.sin(t * 1.5 + i * 1.4) * 0.07));
    head.rotation.y = Math.PI * 0.86 + Math.sin(t * 0.5) * 0.25;
    pen.position.y = 0.92 + Math.sin(t * 3) * 0.02;
  };
  return g;
}

// Camp 4: a lookout with a turning globe and a signpost.
function lookout() {
  const g = new T.Group();
  cyl(g, "#dce6f2", [0, 0.08, 0], [1.7, 0.16, 1.7]);
  cyl(g, "#b9cde6", [0, 0.2, 0], [1.2, 0.12, 1.2]);
  cyl(g, "#8c6a45", [0, 0.42, 0], [0.4, 0.36, 0.4]);
  rod(g, "#caa56d", [0, 0.5, 0], [0, 0.86, 0], 0.07);
  const map = paint(1024, 512, (x, w, h) => {
    x.fillStyle = "#3f86dc";
    x.fillRect(0, 0, w, h);
    x.fillStyle = "#f3fbe9";
    for (let i = 0; i < LAND.length; i += 2) {
      x.beginPath();
      x.arc(((LAND[i] + 180) / 360) * w, ((90 - LAND[i + 1]) / 180) * h, 4.3, 0, TAU);
      x.fill();
    }
    x.fillStyle = "#ffb52e";
    for (const [lon, lat] of [[-3.2, 56], [-6.6, 42.5], [114, 30.6]]) {
      x.beginPath();
      x.arc(((lon + 180) / 360) * w, ((90 - lat) / 180) * h, 10, 0, TAU);
      x.fill();
    }
  });
  const globe = mesh(g, new T.SphereGeometry(0.92, 40, 28), new T.MeshStandardMaterial({ map, roughness: 0.55 }), [0, 1.72, 0]);
  const ring = torus(g, "#e6bd6a", [0, 1.72, 0], 1.04, 0.045);
  ring.rotation.set(0, 0.5, 0.4);
  // Signpost.
  const post = group(g, [-1.45, 0, 0.75]);
  rod(post, "#8c6a45", [0, 0, 0], [0, 2.35, 0], 0.06);
  [[en ? "Edinburgh" : "爱丁堡", "#2f6fc4", 2.05, 0.18], ["El Bierzo", "#e07b39", 1.62, -0.2], [en ? "Next Stop" : "下一站", "#2fa37c", 1.19, 0.1]].forEach(([text, c, y, ry], i) => {
    const arm = group(post, [0, y, 0]);
    arm.rotation.y = ry + 0.35;
    block(arm, c, [i % 2 ? -0.28 : 0.28, 0, 0.05], [1.0, 0.3, 0.06]);
    board(arm, sign(text, c, "#ffffff", 74), [i % 2 ? -0.28 : 0.28, 0, 0.085], 0.96, 0.27, false);
  });
  // Suitcases.
  block(g, "#d9733f", [1.35, 0.42, 0.75], [0.8, 0.52, 0.36]);
  for (const x of [1.15, 1.55]) block(g, "#8a3f1c", [x, 0.42, 0.935], [0.06, 0.52, 0.01]);
  block(g, "#f0c35a", [1.38, 0.8, 0.75], [0.58, 0.24, 0.32]);
  torus(g, "#8a3f1c", [1.38, 0.95, 0.75], 0.1, 0.022);
  // Paper plane.
  const plane = group(g);
  const wing = new T.BufferGeometry();
  wing.setAttribute("position", new T.Float32BufferAttribute([0, 0, 0.4, -0.3, 0.06, -0.25, 0, 0, -0.16, 0, 0, 0.4, 0, 0, -0.16, 0.3, 0.06, -0.25, 0, 0, 0.4, 0, -0.14, -0.2, 0, 0, -0.16], 3));
  wing.computeVertexNormals();
  mesh(plane, wing, mat("#ffffff", { side: T.DoubleSide }));
  g.userData.tick = (t) => {
    globe.rotation.y = t * 0.35;
    const a = t * 0.8;
    plane.position.set(Math.cos(a) * 1.65, 2.0 + Math.sin(a * 1.6) * 0.35, Math.sin(a) * 1.65);
    plane.rotation.set(Math.cos(a * 1.6) * -0.3, -a, 0.35);
  };
  return g;
}

// Camp 5: a small theatre with a lit marquee, red curtains and a microphone on stage.
function theatre() {
  const g = new T.Group(),
    red = "#c8414b",
    deep = "#8e2330",
    wood = "#a8643c";
  block(g, "#ecd9d0", [0, 0.06, 0], [3.4, 0.12, 2.5]);
  block(g, wood, [0, 0.33, -0.1], [3.0, 0.42, 1.7]);
  block(g, "#e3b07a", [0, 0.56, -0.1], [3.0, 0.05, 1.7]);
  block(g, wood, [0, 0.2, 0.92], [0.9, 0.16, 0.36]);
  block(g, "#3f0e18", [0, 1.7, -0.92], [2.7, 2.3, 0.1]);
  // Proscenium: two towers and a header.
  for (const x of [-1.42, 1.42]) block(g, red, [x, 1.55, -0.45], [0.22, 2.5, 0.95]);
  block(g, red, [0, 2.92, -0.45], [3.06, 0.42, 0.95]);
  block(g, "#e9a23b", [0, 2.7, 0.03], [2.62, 0.04, 0.03]);
  // Curtains drawn to both sides, then a scalloped valance.
  for (const side of [-1, 1])
    for (let i = 0; i < 5; i++)
      cyl(g, i % 2 ? deep : red, [side * (1.18 - i * 0.12), 1.62, -0.36 + (i % 2) * 0.05], [0.075, 2.08, 0.075]);
  for (let i = 0; i < 9; i++) ball(g, red, [-1.08 + i * 0.27, 2.62, -0.02], [0.15, 0.11, 0.06]);
  // Marquee with bulbs.
  board(g, sign(en ? "Practice Hall" : "商业实践馆", deep, "#ffe7b8", en ? 66 : 84), [0, 3.42, -0.3], 2.1, 0.52);
  block(g, "#5a121d", [0, 3.42, -0.33], [2.24, 0.64, 0.04]);
  const bulbMat = [0, 1].map(() => new T.MeshStandardMaterial({ color: "#fff2c4", emissive: "#ffc75a", emissiveIntensity: 1 }));
  for (let i = 0; i < 12; i++) {
    const x = -1.05 + i * 0.19;
    for (const y of [3.12, 3.72]) mesh(g, new T.SphereGeometry(0.035, 10, 8), bulbMat[i % 2], [x, y, -0.27]);
  }
  // Microphone, stool and footlights.
  cyl(g, "#2b2b2b", [0, 0.6, 0.35], [0.14, 0.03, 0.14]);
  rod(g, "#2b2b2b", [0, 0.6, 0.35], [0, 1.42, 0.35], 0.022);
  const mic = ball(g, "#4a4a4a", [0, 1.5, 0.38], [0.06, 0.09, 0.06]);
  cyl(g, wood, [0.62, 0.92, -0.2], [0.17, 0.05, 0.17]);
  for (const [a, b] of [[[0.52, 0.58, -0.3], [0.56, 0.9, -0.24]], [[0.72, 0.58, -0.1], [0.68, 0.9, -0.16]], [[0.52, 0.58, -0.1], [0.56, 0.9, -0.16]]]) rod(g, "#5a3520", a, b, 0.02);
  for (let i = 0; i < 7; i++) mesh(g, new T.SphereGeometry(0.045, 10, 8), bulbMat[0], [-1.2 + i * 0.4, 0.62, 0.72]);
  // A spotlight on the microphone.
  const beam = mesh(g, new T.ConeGeometry(0.5, 1.9, 24, 1, true), new T.MeshBasicMaterial({ color: "#ffe7b8", transparent: true, opacity: 0.16, depthWrite: false, side: T.DoubleSide }), [0, 1.55, 0.3]);
  beam.castShadow = false;
  g.userData.tick = (t) => {
    const on = Math.sin(t * 4) > 0;
    bulbMat[0].emissiveIntensity = on ? 1.3 : 0.35;
    bulbMat[1].emissiveIntensity = on ? 0.35 : 1.3;
    beam.material.opacity = 0.12 + Math.sin(t * 1.3) * 0.04;
    mic.rotation.z = Math.sin(t * 2) * 0.05;
  };
  return g;
}

export const landmarks = [teaStall, workshop, photoCabin, lookout, theatre];

// Things that live around the island.
export function balloon() {
  const g = new T.Group(),
    colors = ["#ee6d43", "#fff2df", "#f2b04a", "#fff2df"];
  for (let i = 0; i < 12; i++)
    mesh(g, new T.SphereGeometry(1.25, 5, 18, (i * TAU) / 12, TAU / 12, 0, Math.PI * 0.86), colors[i % 4], [0, 2.4, 0], [1, 1.12, 1]);
  cyl(g, "#b98552", [0, 0.2, 0], [0.34, 0.46, 0.34]);
  for (let i = 0; i < 4; i++) {
    const a = (i * TAU) / 4;
    rod(g, "#8c6a45", [Math.cos(a) * 0.3, 0.4, Math.sin(a) * 0.3], [Math.cos(a) * 0.52, 1.26, Math.sin(a) * 0.52], 0.018);
  }
  return g;
}
export function sailboat() {
  const g = new T.Group();
  const hull = capsule(g, "#c9683d", [0, 0.1, 0], [0.8, 1.1, 0.5]);
  hull.rotation.z = Math.PI / 2;
  block(g, "#f2dcc0", [0, 0.34, 0], [1.5, 0.06, 0.6]);
  rod(g, "#8c6a45", [0, 0.3, 0], [0, 2.3, 0], 0.04);
  for (const [dir, w, h, c] of [[1, 0.95, 1.75, "#fffaf0"], [-1, 0.6, 1.3, "#ffd9b8"]]) {
    const s = new T.Shape();
    s.moveTo(0.06 * dir, 0);
    s.lineTo(0.06 * dir, h);
    s.lineTo(w * dir, 0.08);
    s.closePath();
    mesh(g, new T.ShapeGeometry(s), mat(c, { side: T.DoubleSide }), [0, 0.52, 0]);
  }
  return g;
}
export function cloud(seed) {
  const g = new T.Group(),
    m = new T.MeshStandardMaterial({ color: "#ffffff", roughness: 1, transparent: true, opacity: 0.9 });
  for (let i = 0; i < 5; i++) {
    const b = mesh(g, new T.SphereGeometry(1, 14, 10), m, [(i - 2) * 0.85, Math.sin(i * 2 + seed) * 0.16 + (i === 2 ? 0.28 : 0), Math.cos(i * 3 + seed) * 0.3], [0.85 + (i === 2 ? 0.4 : 0), 0.52 + (i === 2 ? 0.22 : 0), 0.7]);
    b.castShadow = false;
    b.receiveShadow = false;
  }
  return g;
}
