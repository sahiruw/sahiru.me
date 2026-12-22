// The scenes on the home and services pages are one set of crates that rearranges itself. Each
// formation says where crate i goes; units are crates, y = 0 is the floor.

export const CRATE_COUNT = 132;

export type SceneName = 'name' | 'gateway' | 'warehouse' | 'builds' | 'sheet' | 'markup' | 'pile' | 'faults' | 'tidy';

export type Spot = { x: number; y: number; z: number; yaw: number; size?: number; tilt?: number };

type Corner = [number, number, number];

export type Formation = {
  /** Writes the spot of crate i at time t (seconds) into out. */
  place: (i: number, t: number, out: Spot) => void;
  color: (i: number) => string;
  /** True when crates keep moving after they arrive. */
  live?: boolean;
  /** Crates change where they are instead of jumping to their spot. */
  calm?: boolean;
  /** Box the camera has to fit: min and max corners. */
  bounds: [Corner, Corner];
  /** Direction from the scene towards the camera. */
  view: Corner;
};

const BLUE = '#2457E6';
const YELLOW = '#FFBE1A';
const RED = '#F0492E';
const WHITE = '#F3F6FB';

const GLYPHS: Record<string, string[]> = {
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['111', '010', '010', '010', '010', '010', '111'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '11111'],
  '<': ['0001', '0010', '0100', '1000', '0100', '0010', '0001'],
  '/': ['00001', '00001', '00010', '00100', '00100', '01000', '10000', '10000'],
  '>': ['1000', '0100', '0010', '0001', '0010', '0100', '1000'],
};

/** Small deterministic noise, so every visit gets the same tidy mess. */
export const noise = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

type Cell = { x: number; y: number; letter: number };

function word(text: string): { cells: Cell[]; width: number } {
  const cells: Cell[] = [];
  let left = 0;
  Array.from(text).forEach((ch, letter) => {
    const rows = GLYPHS[ch];
    rows.forEach((row, r) =>
      Array.from(row).forEach((bit, c) => {
        if (bit === '1') cells.push({ x: left + c, y: rows.length - 1 - r, letter });
      }),
    );
    left += rows[0].length + 1;
  });
  return { cells, width: left - 1 };
}

const still = (spots: Spot[]): Formation['place'] => (i, _t, out) => {
  Object.assign(out, spots[i]);
};

function nameFormation(tall: boolean): Formation {
  const lines = tall ? ['SAH', 'IRU'] : ['SAHIRU'];
  const spots: Spot[] = [];
  const colors: string[] = [];
  let width = 0;
  // Bottom line and bottom crates first, so it is stacked from the floor up.
  [...lines].reverse().forEach((line, l) => {
    const { cells, width: w } = word(line);
    width = Math.max(width, w);
    cells
      .sort((a, b) => a.y - b.y || a.x - b.x)
      .forEach((c) => {
        const n = spots.length;
        spots.push({ x: c.x - (w - 1) / 2, y: c.y + l * 8 + 0.5, z: 0, yaw: (noise(n) - 0.5) * 0.09 });
        // One colour keeps the word readable; slight shade changes keep it alive.
        colors.push(['#2457E6', '#2C60F0', '#1F4ED2'][Math.floor(noise(n + 40) * 3)]);
      });
  });
  // The crates left over wait on the floor, far enough forward not to hide the word.
  const half = width / 2;
  const left = CRATE_COUNT - spots.length;
  const rows = tall ? 3 : 2;
  for (let n = 0; n < left; n++) {
    const perRow = left / rows;
    const row = n % rows;
    const slot = (Math.floor(n / rows) + 0.5 + (row % 2) * 0.35) / perRow;
    spots.push({
      x: -half + slot * width + (noise(n + 9) - 0.5) * 0.5,
      y: 0.5,
      z: 5.2 + row * 1.9 + (noise(n + 77) - 0.5) * 1.3,
      yaw: (noise(n + 21) - 0.5) * 1.1,
    });
    colors.push([YELLOW, WHITE, RED, YELLOW][Math.floor(noise(n + 3) * 4)]);
  }
  return {
    place: still(spots),
    color: (i) => colors[i],
    bounds: [
      [-half, 0, 0],
      [half, lines.length * 8 - 1, 7],
    ],
    view: [0.2, 0.26, 1],
  };
}

// Sysco Labs, APIC: requests queue up, pass the gateway and fan out to three
// services. Red ones are not authorized, so they are turned away at the gate.
function gatewayFormation(): Formation {
  const fixed: Spot[] = [];
  const box = (x: number, y: number, z: number) => fixed.push({ x, y: y + 0.5, z, yaw: 0 });
  for (let y = 0; y < 5; y++)
    for (const x of [-0.5, 0.5]) for (const z of [-4, -3, 3, 4]) box(x, y, z);
  for (const x of [-0.5, 0.5]) for (let z = -2; z <= 2; z++) box(x, 4, z);
  const gate = fixed.length;
  const lanes = 3;
  const perLane = 13;
  const moving = lanes * perLane;
  for (let n = 0; n < CRATE_COUNT - gate - moving; n++) {
    const layer = Math.floor(n / 12);
    const c = n % 12;
    box(9 + (c % 2), layer, (Math.floor(c / 4) - 1) * 4.2 + (c % 4 < 2 ? -0.5 : 0.5));
  }
  const start = -9.5;
  const length = 17;
  const turn = -2.6;
  const lane = (i: number) => (i - fixed.length) % lanes;
  const place = (i: number) => Math.floor((i - fixed.length) / lanes);
  const denied = (i: number) => i >= fixed.length && lane(i) === 2 && place(i) % 2 === 0;
  return {
    live: true,
    place: (i, t, out) => {
      out.size = 1;
      if (i < fixed.length) {
        Object.assign(out, fixed[i]);
        return;
      }
      const from = (lane(i) - 1) * 1.2;
      const u = ((place(i) + lane(i) * 0.33) / perLane + t * 0.045) % 1;
      const x = start + u * length;
      out.y = 0.5;
      out.yaw = 0;
      if (denied(i) && x > turn) {
        out.x = turn;
        out.z = from + (x - turn);
        out.size = Math.min(1, Math.max(0.001, (7.5 - out.z) / 1.2));
        return;
      }
      const k = Math.min(1, Math.max(0, (x - 1) / 5));
      out.x = x;
      out.z = from + ((lane(i) - 1) * 4.2 - from) * k * k * (3 - 2 * k);
      // Grow in at the back of the queue and shrink away at the service.
      out.size = Math.max(0.001, Math.min(1, u * 14, (1 - u) * 14));
    },
    color: (i) => (i < gate ? BLUE : denied(i) ? RED : i < fixed.length ? WHITE : YELLOW),
    bounds: [
      [-9.5, 0, -5],
      [10, 5, 6],
    ],
    view: [-1, 0.62, 0.8],
  };
}

// Sysco Labs, SWMS: stock on racking, with orders going round on a conveyor.
export const RACK = { bays: 3, levels: 4, depth: 3, pitch: 1.4, bay: 3.35 };
export const LOOP = { w: 14.6, d: 7.6, r: 2.4, y: 0.45 };

function loopSpot(u: number, out: Spot) {
  const { w, d, r } = LOOP;
  const sx = w - 2 * r;
  const sz = d - 2 * r;
  const arc = (Math.PI / 2) * r;
  let s = (((u % 1) + 1) % 1) * (2 * sx + 2 * sz + 4 * arc);
  const put = (x: number, z: number, yaw: number) => {
    out.x = x;
    out.z = z;
    out.yaw = yaw;
  };
  const corner = (cx: number, cz: number, from: number) => {
    const a = from - s / r;
    put(cx + Math.cos(a) * r, cz + Math.sin(a) * r, -a);
  };
  // Front, right, back, left, starting at the front left corner.
  if (s < sx) return put(-sx / 2 + s, d / 2, 0);
  s -= sx;
  if (s < arc) return corner(sx / 2, sz / 2, Math.PI / 2);
  s -= arc;
  if (s < sz) return put(w / 2, sz / 2 - s, 0);
  s -= sz;
  if (s < arc) return corner(sx / 2, -sz / 2, 0);
  s -= arc;
  if (s < sx) return put(sx / 2 - s, -d / 2, 0);
  s -= sx;
  if (s < arc) return corner(-sx / 2, -sz / 2, -Math.PI / 2);
  s -= arc;
  if (s < sz) return put(-w / 2, -sz / 2 + s, 0);
  s -= sz;
  corner(-sx / 2, sz / 2, -Math.PI);
}

function warehouseFormation(): Formation {
  const { bays, levels, depth, pitch, bay } = RACK;
  const cols = bays * 3;
  const perLevel = cols * depth;
  const stock = perLevel * levels;
  return {
    live: true,
    place: (i, t, out) => {
      if (i >= stock) {
        loopSpot((i - stock) / (CRATE_COUNT - stock) + t * 0.022, out);
        out.y = LOOP.y + 0.5;
        return;
      }
      const n = i % perLevel;
      const col = n % cols;
      out.x = (Math.floor(col / 3) - (bays - 1) / 2) * bay + ((col % 3) - 1) * 1.03;
      out.y = Math.floor(i / perLevel) * pitch + 0.68;
      out.z = (Math.floor(n / cols) - (depth - 1) / 2) * 1.03;
      out.yaw = 0;
    },
    color: (i) => (i >= stock ? (i % 3 ? YELLOW : RED) : noise(i + 11) > 0.8 ? WHITE : BLUE),
    bounds: [
      [-7.8, 0, -4.2],
      [7.8, 5.8, 4.2],
    ],
    view: [0.75, 0.62, 1],
  };
}

// GTN: image build time, eight layers before and three after (a 62.5% cut).
function buildsFormation(): Formation {
  const spots: Spot[] = [];
  const colors: string[] = [];
  const bar = (x: number, layers: number, color: string) => {
    for (let y = 0; y < layers; y++)
      for (let c = 0; c < 12; c++) {
        spots.push({ x: x + (c % 4) - 1.5, y: y + 0.5, z: Math.floor(c / 4) - 1, yaw: 0 });
        colors.push(color);
      }
  };
  bar(-3.2, 8, RED);
  bar(3.2, 3, YELLOW);
  return {
    place: still(spots),
    color: (i) => colors[i],
    bounds: [
      [-5.2, 0, -1.5],
      [5.2, 8, 1.5],
    ],
    view: [0.55, 0.42, 1],
  };
}

// Freelance: a spreadsheet, eleven rows of twelve cells, recalculating.
function sheetFormation(): Formation {
  return {
    live: true,
    place: (i, t, out) => {
      const col = i % 12;
      const row = Math.floor(i / 12);
      out.x = (col - 5.5) * 1.06;
      out.z = (row - 5) * 1.06;
      const wave = Math.max(0, Math.sin(t * 1.5 - Math.hypot(col, row) * 0.55));
      out.y = 0.5 + (col && row ? wave * wave * 1.5 : 0);
      out.yaw = 0;
    },
    color: (i) => {
      if (i < 12 || i % 12 === 0) return BLUE;
      return noise(i + 60) > 0.9 ? YELLOW : WHITE;
    },
    bounds: [
      [-6.4, 0, -5.8],
      [6.4, 1.6, 5.8],
    ],
    view: [-0.5, 1.05, 1],
  };
}

// Innodata: XML markup, six crates deep.
function markupFormation(): Formation {
  const { cells, width } = word('</>');
  const spots: Spot[] = [];
  const colors: string[] = [];
  cells.sort((a, b) => a.y - b.y);
  for (const c of cells)
    for (let z = 0; z < 6; z++) {
      const slash = c.letter === 1;
      spots.push({ x: c.x - (width - 1) / 2, y: c.y + (slash ? 0.5 : 1), z: z - 2.5, yaw: 0 });
      colors.push(slash ? YELLOW : BLUE);
    }
  return {
    place: still(spots),
    color: (i) => colors[i],
    bounds: [
      [-width / 2, 0, -3],
      [width / 2, 8, 3],
    ],
    view: [-0.32, 0.26, 1],
  };
}

// Services: a heap nobody can find anything in, then the same heap with the
// mistakes showing, then every crate in its place.
function pileFormation(faults: boolean): Formation {
  const spots: Spot[] = [];
  const layers = [
    [10, 7],
    [7, 5],
    [5, 3],
    [4, 2],
    [2, 2],
  ];
  layers.forEach(([cols, rows], y) => {
    for (let n = 0; n < cols * rows && spots.length < CRATE_COUNT; n++) {
      const s = spots.length;
      const c = (n % cols) - (cols - 1) / 2;
      const r = Math.floor(n / cols) - (rows - 1) / 2;
      spots.push({
        x: c * 1.32 + (noise(s) - 0.5) * 0.9,
        y: 0.56 + y * 0.92 + noise(s + 5) * 0.12,
        z: r * 1.32 + (noise(s + 31) - 0.5) * 0.9,
        yaw: noise(s + 17) * Math.PI,
        tilt: y ? (noise(s + 23) - 0.5) * 1.1 : (noise(s + 23) - 0.5) * 0.24,
      });
    }
  });
  return {
    calm: faults,
    place: still(spots),
    color: (i) => {
      if (faults && noise(i + 90) > 0.8) return RED;
      return [WHITE, BLUE, WHITE, YELLOW, BLUE][Math.floor(noise(i + 50) * 5)];
    },
    bounds: [
      [-6.8, 0, -4.4],
      [6.8, 5, 4.4],
    ],
    view: [-0.5, 0.55, 1],
  };
}

function tidyFormation(): Formation {
  const spots: Spot[] = [];
  const colors: string[] = [];
  // Three blocks of four by three, 11 layers between them: all 132 crates.
  const block = (x: number, layers: number, color: string) => {
    for (let y = 0; y < layers; y++)
      for (let c = 0; c < 12; c++) {
        spots.push({ x: x + (c % 4) - 1.5, y: y + 0.5, z: Math.floor(c / 4) - 1, yaw: 0 });
        colors.push(color);
      }
  };
  block(-5, 4, BLUE);
  block(0, 4, WHITE);
  block(5, 3, YELLOW);
  return {
    place: still(spots),
    color: (i) => colors[i],
    bounds: [
      [-7, 0, -1.5],
      [7, 4, 1.5],
    ],
    view: [-0.5, 0.55, 1],
  };
}

export function buildFormations(tall: boolean): Record<SceneName, Formation> {
  return {
    name: nameFormation(tall),
    gateway: gatewayFormation(),
    warehouse: warehouseFormation(),
    builds: buildsFormation(),
    sheet: sheetFormation(),
    markup: markupFormation(),
    pile: pileFormation(false),
    faults: pileFormation(true),
    tidy: tidyFormation(),
  };
}
