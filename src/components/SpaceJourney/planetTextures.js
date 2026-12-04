/**
 * Procedural, seamless (equirectangular) planet textures drawn on a canvas.
 * Noise is sampled on the sphere surface so textures wrap horizontally with
 * no seam and no pinching at the poles.
 */

const cache = new Map();

function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeNoise(seed) {
  const rand = mulberry32(seed * 9973 + 17);
  const p = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  const perm = new Uint8Array(512);
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  const vals = new Float32Array(256);
  for (let i = 0; i < 256; i++) vals[i] = rand();

  const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  const lerp = (a, b, t) => a + (b - a) * t;

  function n3(x, y, z) {
    const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
    const xf = x - xi, yf = y - yi, zf = z - zi;
    const u = fade(xf), v = fade(yf), w = fade(zf);
    const X = xi & 255, Y = yi & 255, Z = zi & 255;
    const h = (a, b, c) => vals[perm[perm[perm[(X + a) & 255] + ((Y + b) & 255)] + ((Z + c) & 255)]];
    return lerp(
      lerp(lerp(h(0, 0, 0), h(1, 0, 0), u), lerp(h(0, 1, 0), h(1, 1, 0), u), v),
      lerp(lerp(h(0, 0, 1), h(1, 0, 1), u), lerp(h(0, 1, 1), h(1, 1, 1), u), v),
      w
    );
  }

  function fbm(x, y, z, oct = 5) {
    let sum = 0, amp = 0.5, f = 1, norm = 0;
    for (let i = 0; i < oct; i++) {
      sum += amp * n3(x * f, y * f, z * f);
      norm += amp;
      amp *= 0.5;
      f *= 2.03;
    }
    return sum / norm;
  }
  return { fbm, rand };
}

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function makePalette(stops) {
  const s = stops.map(([t, c]) => [t, hexToRgb(c)]);
  return (t) => {
    t = Math.min(1, Math.max(0, t));
    for (let i = 1; i < s.length; i++) {
      if (t <= s[i][0]) {
        const [t0, c0] = s[i - 1];
        const [t1, c1] = s[i];
        const k = (t - t0) / (t1 - t0 || 1);
        return [c0[0] + (c1[0] - c0[0]) * k, c0[1] + (c1[1] - c0[1]) * k, c0[2] + (c1[2] - c0[2]) * k];
      }
    }
    return s[s.length - 1][1];
  };
}

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

export function generatePlanetTexture(planet, W = 512, H = 256) {
  const key = `${planet.type}-${planet.seed}-${W}`;
  if (cache.has(key)) return cache.get(key);

  const { fbm, rand } = makeNoise(planet.seed);
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(W, H);
  const d = img.data;

  const type = planet.type;
  const pal = Array.isArray(planet.palette) ? makePalette(planet.palette) : null;
  const ocean = planet.palette.ocean ? makePalette(planet.palette.ocean) : null;
  const land = planet.palette.land ? makePalette(planet.palette.land) : null;
  const emissive = planet.emissive ? hexToRgb(planet.emissive) : [255, 120, 30];
  const stormCol = planet.storm ? hexToRgb(planet.storm) : null;

  // storm centre (on the unit sphere)
  const sTh = rand() * Math.PI * 2;
  const sLat = (rand() - 0.5) * 0.9;
  const storm = [Math.cos(sLat) * Math.cos(sTh), Math.sin(sLat), Math.cos(sLat) * Math.sin(sTh)];

  // craters for rocky worlds
  const craters = [];
  for (let i = 0; i < 34; i++) {
    const th = rand() * Math.PI * 2;
    const la = Math.asin(rand() * 2 - 1);
    craters.push({ c: [Math.cos(la) * Math.cos(th), Math.sin(la), Math.cos(la) * Math.sin(th)], r: 0.04 + rand() * rand() * 0.22 });
  }

  for (let j = 0; j < H; j++) {
    const lat = (j / H - 0.5) * Math.PI;
    const cl = Math.cos(lat), sl = Math.sin(lat);
    for (let i = 0; i < W; i++) {
      const th = (i / W) * Math.PI * 2;
      const x = cl * Math.cos(th), y = sl, z = cl * Math.sin(th);
      let col;

      if (type === 'gas' || type === 'aurora') {
        const warp = fbm(x * 2.2 + 3, y * 2.2, z * 2.2, 5);
        const bands = 0.5 + 0.5 * Math.sin((y * (type === 'aurora' ? 5 : 7) + warp * 1.8) * Math.PI);
        const fine = fbm(x * 9, y * 22, z * 9, 3);
        let t = bands * 0.78 + fine * 0.3 - 0.04;
        col = pal(t);
        if (stormCol) {
          const dx = x - storm[0], dy = (y - storm[1]) * 1.7, dz = z - storm[2];
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
          const k = smooth(0.32, 0.06, dist + (fine - 0.5) * 0.1);
          col = mix(col, stormCol, k * 0.85);
        }
        if (type === 'aurora') {
          const glow = Math.pow(Math.abs(y), 3) * smooth(0.45, 0.75, fbm(x * 4, y * 8, z * 4, 3));
          col = mix(col, [180, 255, 235], glow * 0.7);
        }
      } else if (type === 'ocean') {
        const e = fbm(x * 1.7, y * 1.7, z * 1.7, 6) + (fbm(x * 6, y * 6, z * 6, 3) - 0.5) * 0.12;
        if (e > 0.52) col = land((e - 0.52) / 0.2);
        else col = ocean(e / 0.52);
        const ice = smooth(0.8, 0.9, Math.abs(y) + (e - 0.5) * 0.25);
        col = mix(col, [236, 244, 250], ice);
        const c = fbm(x * 3 + 7, y * 4.5, z * 3 - 2, 5);
        col = mix(col, [245, 249, 255], smooth(0.5, 0.7, c) * 0.85);
      } else if (type === 'lava') {
        const base = fbm(x * 3, y * 3, z * 3, 5);
        const r = 1 - Math.abs(fbm(x * 3.5 + 9, y * 3.5, z * 3.5, 5) * 2 - 1);
        const crack = Math.pow(r, 9);
        const hot = smooth(0.55, 0.85, fbm(x * 1.5 - 4, y * 1.5, z * 1.5, 3));
        col = pal(base);
        col = mix(col, emissive, Math.min(1, crack * (1.3 + hot)));
        col = mix(col, [255, 220, 140], Math.pow(crack, 3) * 0.8);
      } else if (type === 'ice') {
        const e = fbm(x * 1.4, y * 6, z * 1.4, 5);
        const cracks = Math.pow(1 - Math.abs(fbm(x * 5, y * 5, z * 5, 4) * 2 - 1), 14);
        col = pal(e * 1.15 - 0.05);
        col = mix(col, [70, 120, 190], cracks * 0.6);
      } else {
        // rocky
        let e = fbm(x * 2.5, y * 2.5, z * 2.5, 6);
        for (const cr of craters) {
          const dx = x - cr.c[0], dy = y - cr.c[1], dz = z - cr.c[2];
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz) / cr.r;
          if (dist < 1.15) e += dist < 1 ? -0.18 * (1 - dist * dist) : 0.12 * (1.15 - dist) / 0.15;
        }
        col = pal(e);
      }

      const o = (j * W + i) * 4;
      d[o] = col[0];
      d[o + 1] = col[1];
      d[o + 2] = col[2];
      d[o + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const url = canvas.toDataURL('image/jpeg', 0.9);
  cache.set(key, url);
  return url;
}
