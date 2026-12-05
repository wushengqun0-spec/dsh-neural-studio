/**
 * Deterministic 3D gradient noise, FBM, curl field, procedural cloud textures,
 * and Ashima GLSL 3D simplex noise for GPU vertex displacement.
 */

import * as THREE from 'three'

function hash3(ix: number, iy: number, iz: number): number {
  let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(iz, 1274126177)
  n = (n ^ (n >>> 13)) >>> 0
  n = Math.imul(n, 1274126177) >>> 0
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296
}

function fade(t: number): number {
  return t * t * t * (t * (t * 6 - 15) + 10)
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

/** Deterministic smooth 3D value-gradient noise returning [-1, 1]. */
export function noise3D(x: number, y: number, z: number): number {
  const ix = Math.floor(x)
  const iy = Math.floor(y)
  const iz = Math.floor(z)
  const fx = x - ix
  const fy = y - iy
  const fz = z - iz
  const ux = fade(fx)
  const uy = fade(fy)
  const uz = fade(fz)

  const n000 = hash3(ix, iy, iz) * 2 - 1
  const n100 = hash3(ix + 1, iy, iz) * 2 - 1
  const n010 = hash3(ix, iy + 1, iz) * 2 - 1
  const n110 = hash3(ix + 1, iy + 1, iz) * 2 - 1
  const n001 = hash3(ix, iy, iz + 1) * 2 - 1
  const n101 = hash3(ix + 1, iy, iz + 1) * 2 - 1
  const n011 = hash3(ix, iy + 1, iz + 1) * 2 - 1
  const n111 = hash3(ix + 1, iy + 1, iz + 1) * 2 - 1

  return lerp(
    lerp(lerp(n000, n100, ux), lerp(n010, n110, ux), uy),
    lerp(lerp(n001, n101, ux), lerp(n011, n111, ux), uy),
    uz,
  )
}

/** Multi-octave fractal Brownian motion in [-1, 1]. */
export function fbm3D(x: number, y: number, z: number, octaves = 4): number {
  let sum = 0
  let amp = 0.5
  let freq = 1
  let norm = 0
  for (let i = 0; i < octaves; i++) {
    sum += noise3D(x * freq, y * freq, z * freq) * amp
    norm += amp
    amp *= 0.5
    freq *= 2.04
  }
  return sum / Math.max(1e-6, norm)
}

/** Divergence-free 3D curl vector for organic filament advection. */
export function curl3D(x: number, y: number, z: number): [number, number, number] {
  const eps = 0.015
  const n1 = (px: number, py: number, pz: number) => fbm3D(px, py, pz, 3)
  const n2 = (px: number, py: number, pz: number) => fbm3D(px + 31.4, py + 17.2, pz - 9.7, 3)
  const n3 = (px: number, py: number, pz: number) => fbm3D(px - 19.8, py + 43.1, pz + 22.5, 3)

  const dP3dy = (n3(x, y + eps, z) - n3(x, y - eps, z)) / (2 * eps)
  const dP2dz = (n2(x, y, z + eps) - n2(x, y, z - eps)) / (2 * eps)

  const dP1dz = (n1(x, y, z + eps) - n1(x, y, z - eps)) / (2 * eps)
  const dP3dx = (n3(x + eps, y, z) - n3(x - eps, y, z)) / (2 * eps)

  const dP2dx = (n2(x + eps, y, z) - n2(x - eps, y, z)) / (2 * eps)
  const dP1dy = (n1(x, y + eps, z) - n1(x, y - eps, z)) / (2 * eps)

  return [dP3dy - dP2dz, dP1dz - dP3dx, dP2dx - dP1dy]
}

/** Domain-warped 5-octave FBM smoke cloud texture with smooth border falloff. */
export function createFbmCloudTexture(seed: number, size = 256): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!
  const img = ctx.createImageData(size, size)
  const data = img.data

  const offX = (seed * 13.37) % 97
  const offY = (seed * 7.91) % 83
  const zSlice = (seed * 3.17) % 41

  for (let py = 0; py < size; py++) {
    const ny = (py / (size - 1)) * 2 - 1
    for (let px = 0; px < size; px++) {
      const nx = (px / (size - 1)) * 2 - 1
      const r = Math.hypot(nx, ny)
      const idx = (py * size + px) * 4
      if (r >= 1) {
        data[idx] = 255
        data[idx + 1] = 255
        data[idx + 2] = 255
        data[idx + 3] = 0
        continue
      }

      // Smooth radial Gaussian + edge smoothstep so sprite corners never show
      const edgeT = Math.max(0, Math.min(1, (1 - r) / 0.55))
      const edgeSmooth = edgeT * edgeT * (3 - 2 * edgeT)
      const radial = Math.exp(-r * r * 3.1) * edgeSmooth

      // Domain warp
      const sx = nx * 2.4 + offX
      const sy = ny * 2.4 + offY
      const wx = fbm3D(sx, sy, zSlice, 3) * 0.75
      const wy = fbm3D(sx + 5.2, sy - 3.7, zSlice + 1.9, 3) * 0.75
      const f = fbm3D(sx + wx, sy + wy, zSlice + 4.3, 5) * 0.5 + 0.5

      const density = Math.max(0, Math.min(1, Math.pow(f, 1.35) * radial * 1.45))
      const val = Math.round(215 + 40 * f)
      data[idx] = val
      data[idx + 1] = val
      data[idx + 2] = val
      data[idx + 3] = Math.round(density * 255)
    }
  }

  ctx.putImageData(img, 0, 0)
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.needsUpdate = true
  return tex
}

/** Compact Ashima 3D Simplex Noise GLSL snippet for vertex shaders. */
export const GLSL_SNOISE3 = /* glsl */ `
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}
`
