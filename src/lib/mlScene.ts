/*
 * A small 3D particle engine drawn on a <canvas>, with no extra library.
 * The same particles move between three pictures of machine learning:
 *   network    - signals flowing through the layers of a neural network
 *   embeddings - groups of similar items, and a query finding its neighbours
 *   descent    - a ball rolling down a loss surface (gradient descent)
 */

export type SceneShape = "network" | "embeddings" | "descent";
export type ScenePalette = "color" | "light";

type Point = [x: number, y: number, z: number];
type Projected = { x: number; y: number; depth: number };

const palettes: Record<ScenePalette, string[]> = {
  color: ["#818cf8", "#22d3ee", "#c084fc", "#f472b6", "#fbbf24", "#e0e7ff"],
  light: ["#ffffff", "#c7d2fe", "#ffffff", "#c7d2fe", "#ffffff", "#ffffff"],
};
const HIGHLIGHT = 5; // the last colour: nodes, the query and the ball

const MORPH_SECONDS = 1.6;
// The loss surface is a grid of points. Phones draw fewer points, 30 times a
// second, to stay smooth and save battery.
const LARGE = { grid: 38, minFrameMs: 0, maxPixelRatio: 2 };
const SMALL = { grid: 24, minFrameMs: 30, maxPixelRatio: 1.5 };
const SMALL_WIDTH = 400;
const MAX_FRAME_SECONDS = 0.05; // no big jump after the tab was in the background

/** Random numbers that are the same on every visit. */
function createRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

const smooth = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// ---------- Neural network ----------

const layerSizes = [5, 8, 8, 6, 3];
const layers: Point[][] = layerSizes.map((size, layer) =>
  Array.from({ length: size }, (_, i) => {
    const angle = (i / size) * Math.PI * 2 + layer * 0.5;
    const radius = 0.3 + size * 0.065;
    return [
      -1.35 + layer * 0.675,
      Math.sin(angle) * radius,
      Math.cos(angle) * radius,
    ];
  }),
);
const nodes = layers.flat();
const links = layers
  .slice(0, -1)
  .flatMap((layer, i) =>
    layer.flatMap((from) => layers[i + 1].map((to) => ({ from, to }))),
  );

// ---------- Loss surface ----------

/** Height of the surface: one deep valley, one shallow one and some waves. */
function loss(x: number, z: number) {
  const deep = -0.95 * Math.exp(-((x - 0.45) ** 2 + (z + 0.2) ** 2) * 2.6);
  const shallow = -0.5 * Math.exp(-((x + 0.7) ** 2 + (z - 0.5) ** 2) * 4);
  const waves = 0.09 * Math.sin(x * 4) * Math.cos(z * 4);
  return deep + shallow + waves + 0.14 * (x * x + z * z);
}

const surfaceY = (x: number, z: number) => loss(x, z) + 0.2;

/** Real gradient descent with momentum: the path the ball follows. */
function descend(startX: number, startZ: number): Point[] {
  const path: Point[] = [];
  const h = 0.001;
  let [x, z, speedX, speedZ] = [startX, startZ, 0, 0];
  for (let step = 0; step < 150; step++) {
    path.push([x, surfaceY(x, z) + 0.05, z]);
    const slopeX = (loss(x + h, z) - loss(x - h, z)) / (2 * h);
    const slopeZ = (loss(x, z + h) - loss(x, z - h)) / (2 * h);
    speedX = speedX * 0.88 - slopeX * 0.0045;
    speedZ = speedZ * 0.88 - slopeZ * 0.0045;
    x += speedX;
    z += speedZ;
  }
  return path;
}

const descentPaths = [
  descend(-0.35, -1.2),
  descend(1.25, 1.1),
  descend(-0.1, 1.2),
];

// ---------- Particles ----------

const clusterCenters: Point[] = [
  [-1.0, 0.4, 0.2],
  [-0.35, -0.55, -0.6],
  [0.25, 0.5, -0.4],
  [0.95, -0.35, 0.1],
  [0.05, -0.1, 0.75],
];

function createParticles(grid: number) {
  const random = createRandom(7);
  const spread = () => (random() + random() + random() - 1.5) * 0.5;

  return Array.from({ length: grid * grid }, (_, i) => {
    const cluster = i % clusterCenters.length;
    const [cx, cy, cz] = clusterCenters[cluster];
    const x = ((i % grid) / (grid - 1)) * 2.8 - 1.4;
    const z = (Math.floor(i / grid) / (grid - 1)) * 2.8 - 1.4;
    const height = Math.min(1, Math.max(0, (surfaceY(x, z) + 0.6) / 1.2));

    return {
      link: links[Math.floor(random() * links.length)],
      offset: random(),
      speed: 0.12 + random() * 0.2,
      delay: random() * 0.35,
      size: 0.6 + random() * 0.8,
      cluster: [cx + spread(), cy + spread(), cz + spread()] as Point,
      surface: [x, surfaceY(x, z), z] as Point,
      colors: {
        network: i % 9 === 0 ? 2 : i % 3 === 0 ? 1 : 0,
        embeddings: cluster,
        descent: height < 0.3 ? 1 : height < 0.62 ? 0 : 2,
      },
    };
  });
}

type Particle = ReturnType<typeof createParticles>[number];

function targetOf(particle: Particle, shape: SceneShape, time: number): Point {
  if (shape === "embeddings") return particle.cluster;
  if (shape === "descent") return particle.surface;
  const { from, to } = particle.link;
  const t = (particle.offset + time * particle.speed) % 1;
  return [
    mix(from[0], to[0], t),
    mix(from[1], to[1], t),
    mix(from[2], to[2], t),
  ];
}

// ---------- The scene ----------

export type MlScene = ReturnType<typeof createMlScene>;

export function createMlScene(
  canvas: HTMLCanvasElement,
  palette: ScenePalette,
) {
  const context = canvas.getContext("2d");
  const colors = palettes[palette];
  const { grid, minFrameMs, maxPixelRatio } =
    canvas.clientWidth < SMALL_WIDTH ? SMALL : LARGE;
  const particles = createParticles(grid);
  const positions = particles.map((p) => targetOf(p, "network", 0));
  let origins = positions;

  let shape: SceneShape = "network";
  let previousShape: SceneShape = shape;
  let morph = 1; // 0 = just left the old shape, 1 = arrived
  let time = 0;
  let width = 0;
  let height = 0;
  let frame = 0;
  let lastFrameAt = 0;
  const pointer = { x: 0, y: 0 };
  const view = { x: 0, y: 0 }; // follows the pointer softly

  /** Turns a 3D point into a place on the canvas. */
  function createCamera() {
    const yaw = Math.sin(time * 0.22) * 0.5 + view.x * 0.5;
    const pitch = (shape === "descent" ? 0.62 : 0.28) + view.y * 0.3;
    const [sinY, cosY] = [Math.sin(yaw), Math.cos(yaw)];
    const [sinP, cosP] = [Math.sin(pitch), Math.cos(pitch)];
    // The surface is the widest shape. A camera further away and a smaller size
    // keep its corners inside the canvas at every angle.
    const distance = shape === "descent" ? 8 : 4;
    const fit = shape === "descent" ? 0.68 : 1;
    const scale = Math.min(width / 3.3, height / 2.2) * fit;

    return ([x, y, z]: Point): Projected => {
      const x1 = x * cosY + z * sinY;
      const z1 = z * cosY - x * sinY;
      const y1 = y * cosP - z1 * sinP;
      const z2 = z1 * cosP + y * sinP;
      const depth = distance / (distance - z2); // more than 1 is close, less than 1 is far
      return {
        x: width / 2 + x1 * scale * depth,
        y: height / 2 - y1 * scale * depth,
        depth,
      };
    };
  }

  function draw() {
    if (!context || !width || !height) return;
    const project = createCamera();
    const arrived = Math.max(0, (morph - 0.6) / 0.4); // extras fade in at the end
    const dot = Math.max(1, Math.min(width, height) / 330);

    const line = (a: Projected, b: Projected) => {
      context.beginPath();
      context.moveTo(a.x, a.y);
      context.lineTo(b.x, b.y);
      context.stroke();
    };
    /** A bright dot with two soft rings around it. */
    const glow = (at: Projected, radius: number, color: string) => {
      context.fillStyle = color;
      for (const [size, alpha] of [
        [3.4, 0.09],
        [2, 0.2],
        [1, 1],
      ]) {
        context.globalAlpha = alpha * arrived;
        context.beginPath();
        context.arc(at.x, at.y, radius * size * at.depth, 0, Math.PI * 2);
        context.fill();
      }
    };

    context.clearRect(0, 0, width, height);
    context.globalCompositeOperation = "lighter"; // overlapping light adds up
    context.lineWidth = 1;

    if (shape === "network") {
      context.strokeStyle = colors[0];
      context.globalAlpha = 0.13 * arrived;
      for (const { from, to } of links) line(project(from), project(to));
    }

    particles.forEach((particle, i) => {
      const local = Math.min(
        1,
        Math.max(0, (morph - particle.delay) / (1 - particle.delay)),
      );
      const target = targetOf(particle, shape, time);
      const eased = smooth(local);
      const from = origins[i];
      const position: Point =
        local === 1
          ? target
          : [
              mix(from[0], target[0], eased),
              mix(from[1], target[1], eased),
              mix(from[2], target[2], eased),
            ];
      positions[i] = position;

      const at = project(position);
      const size = particle.size * dot * at.depth * 1.8;
      const color = particle.colors[local > 0.5 ? shape : previousShape];
      context.fillStyle = colors[color];
      context.globalAlpha = Math.min(1, Math.max(0.35, (at.depth - 0.5) * 1.5));
      context.fillRect(at.x - size / 2, at.y - size / 2, size, size);
    });

    if (shape === "network") {
      nodes.forEach((node, i) => {
        const pulse = 1 + Math.sin(time * 2 - node[0] * 3 + i) * 0.18;
        glow(project(node), dot * 3 * pulse, colors[i % 4 === 0 ? 1 : 0]);
      });
    }

    if (shape === "embeddings") {
      // The query moves around; lines join it to its 8 closest points.
      const query: Point = [
        Math.sin(time * 0.35) * 0.95,
        Math.sin(time * 0.5) * 0.35,
        Math.cos(time * 0.35) * 0.5,
      ];
      const nearest = positions
        .map((p) => ({
          p,
          distance: Math.hypot(
            p[0] - query[0],
            p[1] - query[1],
            p[2] - query[2],
          ),
        }))
        .sort((a, b) => a.distance - b.distance)
        .slice(0, 8);
      const center = project(query);
      context.strokeStyle = colors[HIGHLIGHT];
      for (const { p } of nearest) {
        const at = project(p);
        context.globalAlpha = 0.7 * arrived;
        line(center, at);
        glow(at, dot * 1.8, colors[HIGHLIGHT]);
      }
      glow(center, dot * 4.5, colors[4]);
    }

    if (shape === "descent") {
      // Join the dots of every second row and column into a net.
      const net = positions.map(project);
      context.strokeStyle = colors[0];
      context.globalAlpha = 0.28 * arrived;
      context.beginPath();
      for (let a = 0; a < grid; a += 2) {
        for (let b = 0; b < grid; b++) {
          const row = net[a * grid + b];
          if (b === 0) context.moveTo(row.x, row.y);
          else context.lineTo(row.x, row.y);
        }
        for (let b = 0; b < grid; b++) {
          const column = net[b * grid + a];
          if (b === 0) context.moveTo(column.x, column.y);
          else context.lineTo(column.x, column.y);
        }
      }
      context.stroke();

      const steps = descentPaths[0].length;
      const progress = time * 32;
      const run = Math.floor(progress / (steps + 40)) % descentPaths.length;
      const path = descentPaths[run];
      const step = Math.min(steps - 1, Math.floor(progress % (steps + 40)));
      context.strokeStyle = colors[4];
      context.lineWidth = dot * 1.6;
      context.globalAlpha = 0.85 * arrived;
      context.beginPath();
      for (let i = 0; i <= step; i++) {
        const at = project(path[i]);
        context.lineTo(at.x, at.y);
      }
      context.stroke();
      glow(project(path[step]), dot * 4.5, colors[4]);
    }

    context.globalAlpha = 1;
    context.globalCompositeOperation = "source-over";
  }

  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    if (now - lastFrameAt < minFrameMs) return;
    const seconds = Math.min(MAX_FRAME_SECONDS, (now - lastFrameAt) / 1000);
    lastFrameAt = now;
    time += seconds;
    morph = Math.min(1, morph + seconds / MORPH_SECONDS);
    view.x += (pointer.x - view.x) * 0.06;
    view.y += (pointer.y - view.y) * 0.06;
    draw();
  }

  return {
    resize() {
      const ratio = Math.min(maxPixelRatio, window.devicePixelRatio || 1);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context?.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    },
    setShape(next: SceneShape) {
      if (next === shape) return;
      previousShape = shape;
      shape = next;
      origins = [...positions];
      // While stopped, show the new shape at once instead of moving to it.
      morph = frame ? 0 : 1;
      if (!frame) draw();
    },
    /** x and y go from -1 to 1 across the tile. */
    setPointer(x: number, y: number) {
      pointer.x = x;
      pointer.y = y;
    },
    start() {
      if (frame) return;
      lastFrameAt = performance.now();
      frame = requestAnimationFrame(tick);
    },
    stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      morph = 1; // never leave the picture half way
      draw();
    },
  };
}
