/**
 * Convierte el video de Google Flow en la secuencia WebP de la portada.
 *
 *   npm run hero:frames
 *
 * Requiere ffmpeg y ffprobe en el PATH. Lee material/flow y escribe en
 * public/media/portada. No modifica los originales.
 *
 *  1. Recorta un cuadrado centrado en la hamburguesa y descarta el audio.
 *  2. Mide el movimiento real y elige cuadros a distancias parejas de movimiento.
 *     En el tramo rápido usa cuadros intermedios con compensación de movimiento
 *     (minterpolate). La mezcla simple entre vecinos se probó y dejaba fantasmas.
 *  3. Alinea la foto armada con el último cuadro e iguala el color del video a la foto.
 *  4. Lleva el fondo a #000000 y difumina los bordes, sin tocar la hamburguesa.
 *  5. Comprime cada versión, bajando la calidad si supera su límite de peso.
 */
import { spawn, spawnSync } from "node:child_process";
import { mkdirSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const video = join(root, "material/flow/burger-animacion.mp4");
const photo = join(root, "material/flow/burger-armada.jpg");
const outDir = join(root, "public/media/portada");

const MB = 1_000_000;
const versions = [
  { name: "celular", frames: 60, size: 640, maxBytes: 2.5 * MB, quality: 84 },
  { name: "escritorio", frames: 96, size: 720, maxBytes: 6 * MB, quality: 88 },
];
const PHOTO_SIZE = 1440;
const INTERPOLATION = 4;

/* ---------- ffmpeg ---------- */

function run(args, { input, maxBuffer = 2 ** 31 - 1 } = {}) {
  const result = spawnSync("ffmpeg", ["-v", "error", "-y", ...args], { input, maxBuffer });
  if (result.error) throw new Error(`No se pudo ejecutar ffmpeg: ${result.error.message}`);
  if (result.status !== 0) throw new Error(result.stderr.toString());
  return result.stdout;
}

function probe(file) {
  const result = spawnSync("ffprobe", [
    ..."-v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate -of json".split(" "),
    file,
  ]);
  if (result.error || result.status !== 0) throw new Error(`No se pudo leer ${file}`);
  const { width, height, r_frame_rate } = JSON.parse(result.stdout).streams[0];
  const [num, den] = r_frame_rate.split("/").map(Number);
  return { width, height, fps: num / den };
}

const rgbOut = ["-an", "-fps_mode", "passthrough", "-sws_flags", "accurate_rnd+full_chroma_int", "-pix_fmt", "rgb24", "-f", "rawvideo", "-"];
const split = (buffer, size) =>
  Array.from({ length: buffer.length / size }, (_, i) => buffer.subarray(i * size, (i + 1) * size));

/* ---------- Imagen ---------- */

const smoothstep = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Fondo conectado al borde: los tonos oscuros dentro de la hamburguesa quedan fuera. */
function cleanBackground(px, n) {
  const FLOOD = 12; // hasta este nivel se considera fondo
  const BLACK = 6; // de aquí hacia abajo, #000000
  const KEEP = 14; // de aquí hacia arriba, intacto
  const level = new Float32Array(n * n);
  for (let i = 0; i < n * n; i++) level[i] = Math.max(px[i * 3], px[i * 3 + 1], px[i * 3 + 2]);

  const isBackground = new Uint8Array(n * n);
  const stack = [];
  const visit = (i) => {
    if (!isBackground[i] && level[i] < FLOOD) {
      isBackground[i] = 1;
      stack.push(i);
    }
  };
  for (let k = 0; k < n; k++) [k, (n - 1) * n + k, k * n, k * n + n - 1].forEach(visit);
  while (stack.length) {
    const i = stack.pop();
    const x = i % n;
    if (x > 0) visit(i - 1);
    if (x < n - 1) visit(i + 1);
    if (i >= n) visit(i - n);
    if (i < n * (n - 1)) visit(i + n);
  }

  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const i = y * n + x;
      // Bordes a negro. La hamburguesa ocupa como máximo de 15 a 85 % del ancho y de 6 a 93,5 % del alto.
      const dx = Math.min(x, n - 1 - x) / n;
      const dy = Math.min(y, n - 1 - y) / n;
      const edge = smoothstep(0.005, 0.12, dx) * smoothstep(0.002, 0.05, dy);
      const gain = edge * (isBackground[i] ? smoothstep(BLACK, KEEP, level[i]) : 1);
      if (gain < 1) for (let c = 0; c < 3; c++) px[i * 3 + c] = Math.round(px[i * 3 + c] * gain);
    }
  }
}

function sampler(px, w, h) {
  return (x, y, c) => {
    const x0 = Math.min(w - 2, Math.max(0, Math.floor(x)));
    const y0 = Math.min(h - 2, Math.max(0, Math.floor(y)));
    const fx = Math.min(1, Math.max(0, x - x0));
    const fy = Math.min(1, Math.max(0, y - y0));
    const i = (y0 * w + x0) * 3 + c;
    return (
      (px[i] * (1 - fx) + px[i + 3] * fx) * (1 - fy) +
      (px[i + w * 3] * (1 - fx) + px[i + w * 3 + 3] * fx) * fy
    );
  };
}

/** Promedio en ventana. La foto tiene más textura que el video: se comparan formas y color, no grano. */
function blur(px, n, radius) {
  const pass = (from, step, line) => {
    const to = new Float32Array(from.length);
    for (let a = 0; a < n; a++) {
      for (let c = 0; c < 3; c++) {
        let sum = 0;
        for (let b = -radius; b < n + radius; b++) {
          if (b + radius < n) sum += from[a * line + (b + radius) * step + c];
          if (b - radius - 1 >= 0) sum -= from[a * line + (b - radius - 1) * step + c];
          if (b >= 0 && b < n) to[a * line + b * step + c] = sum / (2 * radius + 1);
        }
      }
    }
    return to;
  };
  return pass(pass(px, 3, n * 3), n * 3, 3);
}

/** Busca escala y desplazamiento (en píxeles del video) que calzan la foto con el cuadro. */
function align(frame, reference, n) {
  const at = sampler(reference, n, n);
  const points = [];
  for (let y = 0.17 * n; y < 0.83 * n; y += 3) {
    for (let x = 0.13 * n; x < 0.87 * n; x += 3) points.push([Math.round(x), Math.round(y)]);
  }
  const cost = ([s, dx, dy]) => {
    let sum = 0;
    for (const [x, y] of points) {
      const i = (y * n + x) * 3 + 1;
      sum += Math.abs(frame[i] - at((x - n / 2) * s + n / 2 + dx, (y - n / 2) * s + n / 2 + dy, 1));
    }
    return sum / points.length;
  };
  let best = [1, 0, 0];
  let bestCost = cost(best);
  const initial = bestCost;
  for (let step = [0.008, 3, 3]; step[1] > 0.04; step = step.map((v) => v / 2)) {
    for (let improved = true; improved; ) {
      improved = false;
      for (let k = 0; k < 3; k++) {
        for (const sign of [-1, 1]) {
          const candidate = best.with(k, best[k] + sign * step[k]);
          const c = cost(candidate);
          if (c < bestCost) [best, bestCost, improved] = [candidate, c, true];
        }
      }
    }
  }
  return { scale: best[0], dx: best[1], dy: best[2], initial, final: bestCost };
}

/** Ganancia y desplazamiento por canal que llevan el color del video al de la foto. */
function matchColor(frame, target, n) {
  return [0, 1, 2].map((c) => {
    let count = 0, sx = 0, sy = 0, sxx = 0, sxy = 0;
    for (let i = 0; i < n * n; i++) {
      const x = frame[i * 3 + c];
      const y = target[i * 3 + c];
      if (Math.max(frame[i * 3], frame[i * 3 + 1], frame[i * 3 + 2]) < 24) continue;
      count++; sx += x; sy += y; sxx += x * x; sxy += x * y;
    }
    const gain = (count * sxy - sx * sy) / (count * sxx - sx * sx);
    return { gain, offset: (sy - gain * sx) / count };
  });
}

/* ---------- Proceso ---------- */

const source = probe(video);
const n = source.height;
const crop = `crop=${n}:${n}:${(source.width - n) / 2}:0`;
const frameBytes = n * n * 3;

console.log(`Video: ${source.width}x${source.height}, ${source.fps} cuadros por segundo`);
const originals = split(run(["-i", video, "-vf", crop, ...rgbOut]), frameBytes);

// Movimiento entre cuadros vecinos, dentro de la zona de la hamburguesa.
const raw = originals.slice(1).map((frame, k) => {
  const previous = originals[k];
  let sum = 0, count = 0;
  for (let y = 0.04 * n | 0; y < 0.96 * n; y += 2) {
    for (let x = 0.13 * n | 0; x < 0.87 * n; x += 2) {
      sum += Math.abs(frame[(y * n + x) * 3 + 1] - previous[(y * n + x) * 3 + 1]);
      count++;
    }
  }
  return sum / count;
});
const noise = Math.min(...raw);
const motion = raw.map((_, i) => {
  const near = raw.slice(Math.max(0, i - 2), i + 3); // suaviza el pulso de los cuadros clave
  return Math.max(0, near.reduce((a, b) => a + b) / near.length - noise) + 0.02;
});
const cumulative = motion.reduce((list, m) => [...list, list.at(-1) + m], [0]);
const total = cumulative.at(-1);

/** Índices en la línea de tiempo interpolada, a distancias parejas de movimiento. */
function pick(count) {
  const last = (originals.length - 1) * INTERPOLATION;
  const indexes = new Set();
  for (let k = 0; k < count; k++) {
    const target = (k / (count - 1)) * total;
    const next = Math.max(1, cumulative.findIndex((value) => value >= target - 1e-9));
    const part = (target - cumulative[next - 1]) / (cumulative[next] - cumulative[next - 1]);
    indexes.add(Math.min(last, Math.round((next - 1 + part) * INTERPOLATION)));
  }
  return [...indexes].sort((a, b) => a - b); // sin repetidos
}
for (const version of versions) version.indexes = pick(version.frames);

const wanted = [...new Set(versions.flatMap((v) => v.indexes))].sort((a, b) => a - b);
console.log(`Creando ${wanted.length} cuadros (tarda cerca de un minuto)`);
const interpolated = split(
  run([
    "-i", video, "-vf",
    [
      crop,
      "tpad=stop_mode=clone:stop=3",
      `minterpolate=fps=${source.fps * INTERPOLATION}:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1`,
      `select='${wanted.map((i) => `eq(n,${i})`).join("+")}'`,
    ].join(","),
    ...rgbOut,
  ]),
  frameBytes,
);
if (interpolated.length !== wanted.length) {
  throw new Error(`Se esperaban ${wanted.length} cuadros y llegaron ${interpolated.length}`);
}
const frames = new Map(wanted.map((index, i) => [index, Buffer.from(interpolated[i])]));

// Foto armada: misma ventana que el video, alineada con el último cuadro.
const photoInfo = probe(photo);
const photoCrop = `crop=${photoInfo.height}:${photoInfo.height}:${(photoInfo.width - photoInfo.height) / 2}:0`;
const readPhoto = (size) => run(["-i", photo, "-vf", `${photoCrop},scale=${size}:${size}:flags=area`, ...rgbOut]);
const lastFrame = originals.at(-1);
const fit = align(blur(lastFrame, n, 2), blur(readPhoto(n), n, 2), n);
console.log(
  `Alineación de la foto: escala ${fit.scale.toFixed(4)}, x ${fit.dx.toFixed(2)}, y ${fit.dy.toFixed(2)} px ` +
    `(diferencia ${fit.initial.toFixed(2)} → ${fit.final.toFixed(2)})`,
);
function renderPhoto(size) {
  const full = readPhoto(photoInfo.height);
  const at = sampler(full, photoInfo.height, photoInfo.height);
  const toPhoto = photoInfo.height / n;
  const result = Buffer.alloc(size * size * 3);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const vx = ((x + 0.5) * n) / size - 0.5;
      const vy = ((y + 0.5) * n) / size - 0.5;
      const px = ((vx - n / 2) * fit.scale + n / 2 + fit.dx + 0.5) * toPhoto - 0.5;
      const py = ((vy - n / 2) * fit.scale + n / 2 + fit.dy + 0.5) * toPhoto - 0.5;
      for (let c = 0; c < 3; c++) result[(y * size + x) * 3 + c] = Math.round(at(px, py, c));
    }
  }
  return result;
}

const color = matchColor(blur(lastFrame, n, 10), blur(renderPhoto(n), n, 10), n);
console.log("Color del video a la foto:", color.map((c) => `x${c.gain.toFixed(3)} ${c.offset.toFixed(1)}`).join(" | "));
for (const px of frames.values()) {
  for (let i = 0; i < px.length; i += 3) {
    // En las sombras el ajuste se desvanece, para no levantar el negro.
    const weight = smoothstep(8, 40, Math.max(px[i], px[i + 1], px[i + 2]));
    for (let c = 0; c < 3; c++) {
      const value = px[i + c];
      const matched = value * color[c].gain + color[c].offset;
      px[i + c] = Math.min(255, Math.max(0, Math.round(value + (matched - value) * weight)));
    }
  }
  cleanBackground(px, n);
}

function encode(list, from, size, quality, pattern) {
  return new Promise((resolve, reject) => {
    const child = spawn("ffmpeg", [
      "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", `${from}x${from}`, "-i", "-",
      "-vf", `scale=${size}:${size}:flags=lanczos+accurate_rnd+full_chroma_int,format=yuv420p`,
      "-c:v", "libwebp", "-preset", "photo", "-quality", String(quality), "-compression_level", "6",
      "-start_number", "0", "-f", "image2", pattern,
    ]);
    child.stderr.on("data", (data) => process.stderr.write(data));
    child.on("error", reject);
    child.on("close", (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg terminó con ${code}`))));
    child.stdin.end(Buffer.concat(list));
  });
}

const manifest = {};
for (const { name, size, maxBytes, indexes, quality: maxQuality } of versions) {
  const dir = join(outDir, name);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  let quality = maxQuality;
  let bytes;
  for (; ; quality -= 4) {
    await encode(indexes.map((i) => frames.get(i)), n, size, quality, join(dir, "%03d.webp"));
    bytes = readdirSync(dir).reduce((sum, file) => sum + statSync(join(dir, file)).size, 0);
    if (bytes <= maxBytes) break;
    if (quality <= 50) throw new Error(`${name}: no cabe en ${maxBytes / MB} MB`);
  }
  const real = indexes.filter((i) => i % INTERPOLATION === 0).length;
  console.log(
    `${name}: ${indexes.length} cuadros (${real} originales, ${indexes.length - real} intermedios), ` +
      `${size} px, calidad ${quality}, ${(bytes / MB).toFixed(2)} MB`,
  );
  manifest[name] = { frames: indexes.length, size };
}

const finalPhoto = renderPhoto(PHOTO_SIZE);
cleanBackground(finalPhoto, PHOTO_SIZE);
await encode([finalPhoto], PHOTO_SIZE, PHOTO_SIZE, 86, join(outDir, "armada-%d.webp"));
const photoFile = join(outDir, "armada.webp");
renameSync(join(outDir, "armada-0.webp"), photoFile);
console.log(`Foto armada: ${PHOTO_SIZE} px, ${(statSync(photoFile).size / 1000).toFixed(0)} KB`);

writeFileSync(
  join(root, "src/components/sections/Hero/sequence.json"),
  `${JSON.stringify(manifest, null, 2)}\n`,
);
