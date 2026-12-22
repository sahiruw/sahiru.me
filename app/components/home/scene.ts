import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { CRATE_COUNT, LOOP, RACK, buildFormations, noise, type SceneName, type Spot } from './formations';

const FOV = 24;
/** Crates beside the text. Otherwise they sit in a strip above it. Same query as site.css. */
export const SIDE_BY_SIDE = '(min-width: 768px), (min-width: 560px) and (orientation: landscape)';
/** Phones held sideways: the name goes beside the text as well. Same query as site.css. */
const SHORT = '(max-height: 560px)';
/** The site header covers this much of the strip, in pixels. */
const HEADER = 64;
/** Seconds a knocked crate lies about before it goes back. */
const RETURN_AFTER = 1.5;

/** An open plastic crate with ribs and hand holes, one unit across. */
function crateGeometry() {
  const parts: THREE.BufferGeometry[] = [];
  const box = (w: number, h: number, d: number, x: number, y: number, z: number, side = 0) => {
    const g = new THREE.BoxGeometry(w, h, d);
    g.translate(x, y, z);
    if (side) g.rotateY((side * Math.PI) / 2);
    parts.push(g);
  };
  const o = 0.485;
  box(0.86, 0.05, 0.86, 0, -0.43, 0);
  for (let s = 0; s < 4; s++) {
    box(0.97, 0.13, 0.08, 0, -0.42, o - 0.04, s);
    box(0.97, 0.16, 0.08, 0, 0.405, o - 0.04, s);
    box(0.86, 0.5, 0.04, 0, -0.105, o - 0.08, s);
    box(0.27, 0.18, 0.04, -0.295, 0.235, o - 0.08, s);
    box(0.27, 0.18, 0.04, 0.295, 0.235, o - 0.08, s);
    box(0.05, 0.5, 0.05, -0.16, -0.105, o - 0.045, s);
    box(0.05, 0.5, 0.05, 0.16, -0.105, o - 0.045, s);
    box(0.09, 0.72, 0.09, o - 0.045, -0.02, o - 0.045, s);
  }
  return mergeGeometries(parts);
}

/** Racking and conveyor for the warehouse scene; they rise out of the floor. */
function warehouseProps() {
  const group = new THREE.Group();
  const steel = new THREE.MeshStandardMaterial({ color: '#7D8FB0', roughness: 0.5 });
  const belt = new THREE.MeshStandardMaterial({ color: '#24334F', roughness: 0.85 });
  const { bays, levels, depth, pitch, bay } = RACK;
  const add = (g: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number) => {
    const mesh = new THREE.Mesh(g, m);
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
  };
  const height = levels * pitch + 0.15;
  const post = new THREE.BoxGeometry(0.12, height, 0.12);
  for (let b = 0; b <= bays; b++)
    for (const z of [-1, 1]) add(post, steel, (b - bays / 2) * bay, height / 2, (z * (depth + 0.1)) / 2);
  const shelf = new THREE.BoxGeometry(bays * bay, 0.1, depth + 0.1);
  for (let l = 0; l < levels; l++) add(shelf, steel, 0, l * pitch + 0.13, 0);

  const ring = (grow: number) => {
    const w = LOOP.w / 2 + grow;
    const d = LOOP.d / 2 + grow;
    const r = LOOP.r + grow;
    const p = new THREE.Shape();
    p.moveTo(-w + r, -d);
    p.lineTo(w - r, -d);
    p.absarc(w - r, -d + r, r, -Math.PI / 2, 0, false);
    p.lineTo(w, d - r);
    p.absarc(w - r, d - r, r, 0, Math.PI / 2, false);
    p.lineTo(-w + r, d);
    p.absarc(-w + r, d - r, r, Math.PI / 2, Math.PI, false);
    p.lineTo(-w, -d + r);
    p.absarc(-w + r, -d + r, r, Math.PI, Math.PI * 1.5, false);
    return p;
  };
  const shape = ring(0.62);
  shape.holes.push(new THREE.Path(ring(-0.62).getPoints(24)));
  const track = new THREE.ExtrudeGeometry(shape, { depth: LOOP.y - 0.03, bevelEnabled: false, curveSegments: 24 });
  track.rotateX(-Math.PI / 2);
  add(track, belt, 0, 0, 0);
  return group;
}

type Crate = {
  p: THREE.Vector3;
  q: THREE.Quaternion;
  size: number;
  from: THREE.Vector3;
  fromQ: THREE.Quaternion;
  spin: number;
  start: number;
  length: number;
  arc: number;
  /** Dropping in from above when the page opens. */
  fall: boolean;
  settled: boolean;
  /** Speed while knocked loose, otherwise null. */
  v: THREE.Vector3 | null;
  w: THREE.Vector3;
  color: THREE.Color;
  toColor: THREE.Color;
};

const inOut = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);
// Falls like a dropped crate: speeds up, lands, gives one small hop.
const drop = (k: number) => (k < 0.72 ? (k / 0.72) ** 2 : 1 - 0.03 * Math.sin(((k - 0.72) / 0.28) * Math.PI));

const UP = new THREE.Vector3(0, 1, 0);
const SPIN_AXES = [new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 0, 1)];

export type CrateScene = {
  show: (name: SceneName) => void;
  resize: () => void;
  /** How far the page has scrolled past the top of the crates, in pixels. */
  scroll: (y: number) => void;
  setTheme: (dark: boolean) => void;
  setRunning: (on: boolean) => void;
  /** Leans the camera towards the pointer; true when it is over a crate. */
  point: (x: number, y: number) => boolean;
  /** Knocks out the crates around a point on screen. */
  hit: (x: number, y: number) => void;
  dispose: () => void;
};

export function createCrateScene(
  canvas: HTMLCanvasElement,
  {
    first: opening,
    reducedMotion,
    onFirstFrame,
    onFrame,
  }: {
    /** The scene the page opens with. */
    first: SceneName;
    reducedMotion: boolean;
    onFirstFrame: () => void;
    /** Called with where the crates end, in pixels from the top of the canvas. */
    onFrame: (bottom: number) => void;
  },
): CrateScene {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 1, 400);
  const sky = new THREE.HemisphereLight('#FFFFFF', '#A9BCE6', 2.3);
  const sun = new THREE.DirectionalLight('#FFF6E4', 2.9);
  sun.position.set(-11, 24, 17);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.normalBias = 0.04;
  Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 24, bottom: -20, near: 1, far: 80 });
  scene.add(sky, sun);

  const floorMaterial = new THREE.ShadowMaterial();
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), floorMaterial);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const mesh = new THREE.InstancedMesh(crateGeometry(), new THREE.MeshStandardMaterial({ roughness: 0.5 }), CRATE_COUNT);
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  scene.add(mesh);

  const props = warehouseProps();
  props.scale.y = 0.0001;
  scene.add(props);

  // The strip and tall screens get the name on two lines.
  const sideBySide = window.matchMedia(SIDE_BY_SIDE);
  const short = window.matchMedia(SHORT);
  const isTall = () => !sideBySide.matches || short.matches || canvas.clientWidth < canvas.clientHeight * 0.9;
  let tall = isTall();
  let formations = buildFormations(tall);
  let current = opening;
  let clock = 0;
  let last = 0;
  let frame = 0;
  let running = false;
  let first = true;
  let dirty = true;
  const pointer = new THREE.Vector2();
  const lean = new THREE.Vector2();

  const spot: Spot = { x: 0, y: 0, z: 0, yaw: 0 };
  const target = new THREE.Vector3();
  const targetQ = new THREE.Quaternion();
  const tmpQ = new THREE.Quaternion();
  const tiltQ = new THREE.Quaternion();
  const tmp = new THREE.Vector3();
  const matrix = new THREE.Matrix4();
  const scale = new THREE.Vector3();

  const aim = (i: number) => {
    spot.size = 1;
    spot.tilt = 0;
    formations[current].place(i, clock, spot);
    target.set(spot.x, spot.y, spot.z);
    targetQ.setFromAxisAngle(UP, spot.yaw);
    if (spot.tilt) targetQ.multiply(tiltQ.setFromAxisAngle(SPIN_AXES[i % 2], spot.tilt));
  };

  const crates: Crate[] = Array.from({ length: CRATE_COUNT }, (_, i) => {
    aim(i);
    const color = new THREE.Color(formations[opening].color(i));
    const from = target.clone();
    from.y += 24;
    return {
      p: reducedMotion ? target.clone() : from.clone(),
      q: targetQ.clone(),
      size: 1,
      from,
      fromQ: targetQ.clone(),
      spin: 0,
      start: 0.1 + i * 0.011 + noise(i) * 0.12,
      length: 0.75,
      arc: 0,
      fall: true,
      settled: reducedMotion,
      v: null,
      w: new THREE.Vector3(),
      color,
      toColor: color.clone(),
    };
  });

  /** Sends a crate from wherever it is to its spot in the current formation. */
  const send = (i: number, delay: number, length: number, arc: number, turns: number) => {
    const c = crates[i];
    c.from.copy(c.p);
    c.fromQ.copy(c.q);
    c.spin = turns * Math.PI * 2 * (i % 4 < 2 ? 1 : -1);
    c.start = clock + delay;
    c.length = length;
    c.arc = arc;
    c.fall = false;
    c.settled = false;
    c.v = null;
    c.toColor.set(formations[current].color(i));
    if (reducedMotion) {
      aim(i);
      c.p.copy(target);
      c.q.copy(targetQ);
      c.size = spot.size ?? 1;
      c.color.copy(c.toColor);
      c.settled = true;
    }
    dirty = true;
  };

  // Camera ---------------------------------------------------------------
  const newShot = () => ({ dir: new THREE.Vector3(), at: new THREE.Vector3(), dist: 60, ox: 0, oy: 0 });
  const shot = newShot();
  const live = newShot();

  /** The part of the canvas to fill, as fractions: left, right, top, bottom. */
  const region = (): [number, number, number, number] => {
    const h = canvas.clientHeight;
    const top = (HEADER + 14) / h;
    if (sideBySide.matches && short.matches) return current === 'name' ? [0.5, 0.8, top, 0.95] : [0.53, 0.97, top, 0.88];
    if (sideBySide.matches) return current === 'name' ? [0.06, 0.94, 0.13, 0.6] : [0.53, 0.97, 0.12, 0.88];
    // The name leaves room for the button, the build times for their caption.
    if (current === 'name') return [0.04, 0.6, top, 0.97];
    return [0.05, 0.95, top, 1 - (current === 'builds' ? 44 : 14) / h];
  };

  const frameShot = () => {
    const [a, b] = formations[current].bounds;
    const [x0, x1, y0, y1] = region();
    shot.dir.set(...formations[current].view).normalize();
    shot.at.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
    const right = new THREE.Vector3().crossVectors(UP, shot.dir).normalize();
    const up = new THREE.Vector3().crossVectors(shot.dir, right);
    const tan = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    shot.dist = 0;
    for (let n = 0; n < 8; n++) {
      tmp.set(n & 1 ? a[0] : b[0], n & 2 ? a[1] : b[1], n & 4 ? a[2] : b[2]).sub(shot.at);
      const near = tmp.dot(shot.dir);
      shot.dist = Math.max(
        shot.dist,
        near + Math.abs(tmp.dot(right)) / (tan * camera.aspect * (x1 - x0)),
        near + Math.abs(tmp.dot(up)) / (tan * (y1 - y0)),
      );
    }
    shot.ox = 0.5 - (x0 + x1) / 2;
    shot.oy = 0.5 - (y0 + y1) / 2;
    let below = 0;
    for (let n = 0; n < 8; n++) {
      tmp.set(n & 1 ? a[0] : b[0], n & 2 ? a[1] : b[1], n & 4 ? a[2] : b[2]).sub(shot.at);
      below = Math.max(below, -tmp.dot(up) / (tan * (shot.dist - tmp.dot(shot.dir))));
    }
    onFrame(((y0 + y1 + below) / 2) * canvas.clientHeight);
    dirty = true;
  };

  // The name fills the screen above the first text, so there it scrolls away
  // with the page. Every other scene holds still.
  let scrolled = 0;
  let slack = 0;
  const lift = () => (current === 'name' && sideBySide.matches && !short.matches ? scrolled / canvas.clientHeight : 0);

  const moveCamera = (k: number) => {
    slack *= 1 - k;
    const gap =
      Math.abs(slack) +
      live.dir.distanceTo(shot.dir) + live.at.distanceTo(shot.at) + Math.abs(live.dist - shot.dist) + lean.distanceTo(pointer);
    live.dir.lerp(shot.dir, k);
    live.at.lerp(shot.at, k);
    live.dist += (shot.dist - live.dist) * k;
    live.ox += (shot.ox - live.ox) * k;
    live.oy += (shot.oy - live.oy) * k;
    lean.lerp(pointer, k);
    tmp.copy(live.dir);
    tmp.x += lean.x * 0.2;
    tmp.y = Math.max(0.05, tmp.y + lean.y * 0.09);
    camera.position.copy(live.at).addScaledVector(tmp.normalize(), live.dist);
    camera.lookAt(live.at);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    camera.setViewOffset(w, h, live.ox * w, (live.oy + lift() + slack) * h, w, h);
    camera.updateMatrixWorld();
    return gap > 0.002;
  };

  // Crates knocked loose ---------------------------------------------------
  const loose: { i: number; until: number }[] = [];

  const free = (i: number, v: THREE.Vector3) => {
    const c = crates[i];
    let item = loose.find((l) => l.i === i);
    if (!item) {
      item = { i, until: 0 };
      loose.push(item);
    }
    c.v = (c.v ?? new THREE.Vector3()).add(v);
    c.w
      .set(noise(i + clock) - 0.5, noise(i + 7) - 0.5, noise(i + 13 + clock) - 0.5)
      .multiplyScalar(4 + v.length() * 0.9);
    c.settled = false;
    // Lower crates go home first, so the stack is rebuilt from the floor up.
    item.until = clock + RETURN_AFTER + i * 0.009;
    dirty = true;
  };

  const blast = (at: THREE.Vector3, dir: THREE.Vector3) => {
    const radius = 4.6;
    crates.forEach((c, i) => {
      const d = c.p.distanceTo(at);
      // Whatever stood above the hole comes down too.
      const above = c.p.y > at.y && Math.abs(c.p.x - at.x) < radius * 0.7 && Math.abs(c.p.z - at.z) < 2;
      if (d > radius && !above) return;
      const v = c.p.clone().sub(at).normalize().multiplyScalar(0.7).addScaledVector(dir, 0.75);
      v.y += 0.35 + noise(i + clock) * 0.35;
      free(i, v.multiplyScalar(Math.max(0.12, 1 - d / radius) * 15));
    });
  };

  const stepLoose = (dt: number) => {
    for (const { i } of loose) {
      const c = crates[i];
      const v = c.v!;
      v.y -= 26 * dt;
      c.p.addScaledVector(v, dt);
      const spin = c.w.length();
      if (spin > 0.01) c.q.premultiply(tmpQ.setFromAxisAngle(tmp.copy(c.w).divideScalar(spin), spin * dt));
      if (c.p.y < 0.55) {
        c.p.y = 0.55;
        if (v.y < 0) v.y *= -0.32;
        v.x *= 0.9;
        v.z *= 0.9;
        c.w.multiplyScalar(0.86);
      }
    }
    // Rough sphere contacts keep crates from passing through each other.
    for (const { i } of loose) {
      const a = crates[i];
      for (let j = 0; j < CRATE_COUNT; j++) {
        if (j === i) continue;
        const b = crates[j];
        tmp.copy(a.p).sub(b.p);
        const d = tmp.length();
        if (d > 1 || d < 0.001) continue;
        tmp.multiplyScalar((1 - d) / d);
        a.p.addScaledVector(tmp, b.v ? 0.25 : 0.5);
        a.v!.x += tmp.x * 3;
        a.v!.z += tmp.z * 3;
      }
    }
    for (let n = loose.length - 1; n >= 0; n--) {
      if (clock < loose[n].until) continue;
      const { i } = loose[n];
      loose.splice(n, 1);
      send(i, 0, 0.8, 1.6, 0);
    }
  };

  const tick = (now: number) => {
    frame = running ? requestAnimationFrame(tick) : 0;
    const dt = Math.min(0.033, last ? (now - last) / 1000 : 0.016);
    last = now;
    const f = formations[current];
    if (!reducedMotion) clock += dt;
    if (loose.length) stepLoose(dt);

    let moving = loose.length > 0 || (!!f.live && !reducedMotion);
    crates.forEach((c, i) => {
      if (!c.v && (!c.settled || f.live)) {
        aim(i);
        const k = c.settled ? 1 : (clock - c.start) / c.length;
        const size = spot.size ?? 1;
        if (k >= 1) {
          c.settled = true;
          c.p.copy(target);
          c.q.copy(targetQ);
          c.size = size;
          c.color.copy(c.toColor);
        } else {
          moving = true;
          if (k > 0) {
            const e = c.fall ? drop(k) : inOut(k);
            c.p.lerpVectors(c.from, target, e);
            c.size += (size - c.size) * e;
            c.p.y += Math.sin(Math.PI * e) * c.arc;
            c.q.slerpQuaternions(c.fromQ, targetQ, e);
            if (c.spin) c.q.premultiply(tmpQ.setFromAxisAngle(SPIN_AXES[i % 2], c.spin * e));
            c.color.lerp(c.toColor, Math.min(1, dt * 7));
          }
        }
      }
      mesh.setMatrixAt(i, matrix.compose(c.p, c.q, scale.setScalar(c.size)));
      mesh.setColorAt(i, c.color);
    });

    const rise = current === 'warehouse' ? 1 : 0.0001;
    if (Math.abs(props.scale.y - rise) > 0.001) {
      props.scale.y += (rise - props.scale.y) * (reducedMotion ? 1 : 1 - Math.exp(-dt * (rise === 1 ? 4 : 9)));
      moving = true;
    }
    props.visible = props.scale.y > 0.01;

    const panning = moveCamera(reducedMotion ? 1 : 1 - Math.exp(-dt * 3.2));
    if (!moving && !panning && !dirty) return;
    dirty = false;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    renderer.render(scene, camera);
    if (first) {
      first = false;
      onFirstFrame();
    }
  };

  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const ball = new THREE.Sphere(new THREE.Vector3(), 0.72);
  /** The nearest crate under a point on screen. Spheres are quick, and forgiving for fingers. */
  const cast = (x: number, y: number) => {
    const r = canvas.getBoundingClientRect();
    ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    let best: Crate | null = null;
    let nearest = Infinity;
    for (const c of crates) {
      ball.center.copy(c.p);
      if (!raycaster.ray.intersectSphere(ball, tmp)) continue;
      const d = tmp.distanceTo(raycaster.ray.origin);
      if (d < nearest) {
        nearest = d;
        best = c;
      }
    }
    return best;
  };

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    if (isTall() !== tall) {
      tall = !tall;
      formations = buildFormations(tall);
      loose.length = 0;
      crates.forEach((_, i) => send(i, 0, 0.6, 1, 0));
    }
    frameShot();
    live.dir.copy(shot.dir);
    live.at.copy(shot.at);
    Object.assign(live, { dist: shot.dist, ox: shot.ox, oy: shot.oy });
  };
  resize();

  return {
    show(name) {
      if (name === current) return;
      const before = lift();
      current = name;
      slack += before - lift();
      loose.length = 0;
      frameShot();
      if (formations[name].calm) {
        crates.forEach((_, i) => send(i, noise(i) * 0.5, 0.5, 0, 0));
        return;
      }
      crates.forEach((_, i) =>
        send(i, (i / CRATE_COUNT) * 0.55 + noise(i) * 0.12, 0.95, 2 + noise(i + 2) * 4, 1),
      );
    },
    resize,
    scroll(y) {
      if (y === scrolled) return;
      scrolled = y;
      if (current === 'name') dirty = true;
    },
    setTheme(dark) {
      floorMaterial.color.set(dark ? '#00040F' : '#0A1C46');
      floorMaterial.opacity = dark ? 0.55 : 0.24;
      sky.intensity = dark ? 1.8 : 2.3;
      dirty = true;
    },
    setRunning(on) {
      if (on === running) return;
      running = on;
      last = 0;
      cancelAnimationFrame(frame);
      if (on) frame = requestAnimationFrame(tick);
    },
    point(x, y) {
      if (reducedMotion) return false;
      pointer.set((x / window.innerWidth) * 2 - 1, 1 - (y / window.innerHeight) * 2);
      return !!cast(x, y);
    },
    hit(x, y) {
      if (reducedMotion) return;
      const crate = cast(x, y);
      if (crate) blast(crate.p.clone(), raycaster.ray.direction.clone().setY(0).normalize());
    },
    dispose() {
      running = false;
      cancelAnimationFrame(frame);
      scene.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return;
        o.geometry.dispose();
        (o.material as THREE.Material).dispose();
      });
      mesh.dispose();
      renderer.dispose();
    },
  };
}
