// Small pictures for the level cards, one for each level.
// Each is drawn inside a 200 x 110 box centred on (0, 0).

const W = 200;
const H = 110;
const LEFT = -W / 2;
const BOTTOM = H / 2;

function sky(g, top, bottom) {
  g.fillGradientStyle(top, top, bottom, bottom, 1);
  g.fillRect(LEFT, -H / 2, W, H);
}

function ground(g, color, height = 16) {
  g.fillStyle(color);
  g.fillRect(LEFT, BOTTOM - height, W, height);
}

function dots(g, color, points, radius = 3) {
  g.fillStyle(color);
  points.forEach(([x, y]) => g.fillCircle(x, y, radius));
}

// A wall with a pointed roof
function house(g, x, width, height, wall, roof) {
  const top = BOTTOM - 16 - height;
  g.fillStyle(wall);
  g.fillRect(x, top, width, height);
  g.fillStyle(roof);
  g.fillTriangle(x - 5, top, x + width / 2, top - 18, x + width + 5, top);
  g.fillStyle(0xffd166);
  g.fillRect(x + width / 2 - 5, top + 10, 10, 12);
}

const PICTURES = {
  village(g) {
    sky(g, 0x070316, 0x4a1d6e);
    house(g, -88, 46, 40, 0x8a3b5e, 0xc1121f);
    house(g, -25, 50, 50, 0x9c5a2e, 0xc1121f);
    house(g, 45, 44, 36, 0x2f5d7c, 0xc1121f);
    ground(g, 0x24123a);
    dots(g, 0xff9f1c, [[-60, 46], [0, 46], [60, 46]]);
  },
  streets(g) {
    sky(g, 0x2d0f45, 0xa8325e);
    house(g, -95, 42, 58, 0xc96a32, 0x5a1a4a);
    house(g, 53, 42, 58, 0x1f8a80, 0x5a1a4a);
    g.lineStyle(2, 0xffd166);
    g.lineBetween(-53, -30, 53, -30);
    [-32, 0, 32].forEach((x, i) => {
      g.fillStyle(i === 1 ? 0xb5179e : 0xff8500);
      g.fillEllipse(x, -18, 16, 22);
    });
    ground(g, 0x3a1c33);
  },
  palace(g) {
    sky(g, 0x14204f, 0x7a4a8a);
    g.fillStyle(0xd9a441);
    g.fillRect(-70, -5, 140, 44);
    g.fillCircle(0, -8, 28);
    g.fillCircle(-55, -5, 15);
    g.fillCircle(55, -5, 15);
    g.fillStyle(0x6b3a1e);
    [-45, -15, 15, 45].forEach((x) => g.fillRoundedRect(x - 8, 12, 16, 27, { tl: 8, tr: 8, bl: 0, br: 0 }));
    ground(g, 0x1f5a3a);
  },
  forest(g) {
    sky(g, 0x020b12, 0x0f3b3a);
    [-70, -20, 35, 80].forEach((x, i) => {
      const top = -12 - (i % 2) * 16;
      g.fillStyle(0x3b2418);
      g.fillRect(x - 4, top, 8, 60 - top);
      g.fillStyle(0x1d5c46);
      g.fillCircle(x, top, 22);
    });
    ground(g, 0x123524);
    dots(g, 0xb8ff6a, [[-45, 5], [8, -30], [58, 14], [15, 22]], 2);
  },
  mountain(g) {
    sky(g, 0x16235a, 0x7fb4e0);
    g.fillStyle(0x4a5a8a);
    g.fillTriangle(-100, 55, -40, -30, 20, 55);
    g.fillTriangle(-20, 55, 45, -42, 100, 55);
    g.fillStyle(0xffffff);
    g.fillTriangle(-55, -9, -40, -30, -25, -9);
    g.fillTriangle(30, -20, 45, -42, 59, -20);
    ground(g, 0xdbe9f6);
  },
  river(g) {
    sky(g, 0x1a1040, 0xe0784a);
    g.fillStyle(0x10456a);
    g.fillRect(LEFT, 5, W, 50);
    g.fillStyle(0x6b3a1e);
    g.fillTriangle(-45, 20, 35, 20, -5, 38);
    dots(g, 0xffd166, [[-70, 35], [50, 28], [75, 44], [-25, 48]]);
  },
  temple(g) {
    sky(g, 0x0c0718, 0x3a2a35);
    g.fillStyle(0x6a4a45);
    g.fillTriangle(-45, 39, 0, -48, 45, 39);
    g.fillRect(-70, 10, 140, 29);
    g.fillStyle(0xffd166);
    g.fillRoundedRect(-11, 12, 22, 27, { tl: 11, tr: 11, bl: 0, br: 0 });
    ground(g, 0x241a1a);
  },
  city(g) {
    sky(g, 0x050210, 0x1f2a66);
    [[-95, 55], [-55, 75], [-10, 45], [30, 68], [72, 52]].forEach(([x, height]) => {
      g.fillStyle(0x151538);
      g.fillRect(x, BOTTOM - height, 34, height);
      dots(g, 0xffd166, [[x + 10, BOTTOM - height + 12], [x + 24, BOTTOM - height + 28]]);
    });
    dots(g, 0xff4fd8, [[-60, -38], [-48, -30], [-72, -28], [-60, -18]], 2);
    dots(g, 0x5ce1ff, [[52, -40], [64, -32], [40, -30], [52, -20]], 2);
  },
  fortress(g) {
    sky(g, 0x14040a, 0x8a1020);
    g.fillStyle(0x0a0510);
    g.fillRect(-65, -5, 130, 60);
    [-75, -15, 45].forEach((x) => {
      g.fillRect(x, -28, 30, 70);
      g.fillTriangle(x, -28, x + 15, -52, x + 30, -28);
    });
    dots(g, 0xff3366, [[-60, -12], [0, -12], [60, -12]], 4);
    ground(g, 0x1a070d);
  },
  light(g) {
    sky(g, 0x5a2a7a, 0xffb347);
    g.fillStyle(0xfff3b0);
    g.fillCircle(0, -5, 26);
    g.lineStyle(3, 0xfff3b0);
    for (let i = 0; i < 8; i += 1) {
      const a = (Math.PI * i) / 4;
      g.lineBetween(Math.cos(a) * 32, -5 + Math.sin(a) * 32, Math.cos(a) * 46, -5 + Math.sin(a) * 46);
    }
    ground(g, 0x4a1d3a);
    dots(g, 0xffd166, [[-80, 44], [-50, 44], [-20, 44], [20, 44], [50, 44], [80, 44]], 4);
  },
};

export function drawThumbnail(scene, x, y, id) {
  const g = scene.add.graphics({ x, y });
  PICTURES[id](g);
  return g;
}
