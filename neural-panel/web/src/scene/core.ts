/**
 * XUAN NEURAL — Volumetric Neural Core & Plexus Wings.
 *
 * Four core layers:
 *   1. Dark Smoke Occlusion Layer (32 NormalBlending FBM sprites in deep umber/slate/violet)
 *   2. Volumetric Neural Particles (12,000 density-clustered particles: 80% dim smoky + 15% medium + 5% HDR nodes)
 *   3. Curved Organic Neural Filaments (220 curl-advected fading filaments + subtle inner heart arcs)
 *   4. Tight Warm Energy Heart (5-10% HDR pinpoint + 2 soft warm halos)
 * Plus ~150 faint distant debris triangles and soft horizontal plexus wings.
 */

import * as THREE from 'three'
import { createFbmCloudTexture, curl3D, fbm3D, noise3D } from './noise'
import { createSoftPoints } from './softPoints'
import { createFlowingFilaments, type FilamentStrand } from './flowingFilaments'

function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1)
  return t * t * (3 - 2 * t)
}

function radialSprite(
  inner: string,
  mid: string,
  outer: string,
  size: number,
  opacity: number,
  tint?: THREE.Color,
): THREE.Sprite {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')!
  const grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 128)
  grad.addColorStop(0, inner)
  grad.addColorStop(0.38, mid)
  grad.addColorStop(1, outer)
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 256, 256)
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  const mat = new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  })
  if (tint) mat.color.copy(tint)
  const sp = new THREE.Sprite(mat)
  sp.scale.set(size, size, 1)
  return sp
}

function randomUnitDir(rand: () => number): THREE.Vector3 {
  const u = rand() * 2 - 1
  const theta = rand() * Math.PI * 2
  const s = Math.sqrt(Math.max(0, 1 - u * u))
  return new THREE.Vector3(s * Math.cos(theta), s * Math.sin(theta), u)
}

function gaussianRand(rand: () => number): number {
  const u1 = Math.max(1e-6, rand())
  const u2 = rand()
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2)
}

export interface CoreHandle {
  group: THREE.Group
  tick: (time: number, introProgress: number, modeFactor: number, showNebula: boolean) => void
}

export function createCore(R = 100): CoreHandle {
  const group = new THREE.Group()
  const rand = mulberry32(7717)

  const volumetricGroup = new THREE.Group()
  group.add(volumetricGroup)

  /* ---------- Ambient Soft Backing Depth Halo (Subtle Neutral Mist) ---------- */
  const backSmoke = radialSprite(
    'rgba(176,158,148,0.34)',
    'rgba(96,82,82,0.13)',
    'rgba(10,10,12,0)',
    R * 5.2,
    0.68,
  )
  backSmoke.position.set(0, 0, -90)
  backSmoke.renderOrder = 0
  group.add(backSmoke)

  /* ---------- 1. Dark Smoke Occlusion Layer (32 NormalBlending FBM Sprites) ---------- */
  const cloudTextures = [
    createFbmCloudTexture(11, 256),
    createFbmCloudTexture(29, 256),
    createFbmCloudTexture(47, 256),
    createFbmCloudTexture(73, 256),
  ]
  const smokePalette = [
    new THREE.Color('#171419'),
    new THREE.Color('#1a1512'),
    new THREE.Color('#12151d'),
    new THREE.Color('#18131d'),
  ]

  const pocketCenter = new THREE.Vector3(0.04 * R, -0.08 * R, 0.25 * R)
  const smokeSprites: { sprite: THREE.Sprite; baseRot: number; spin: number; baseOp: number }[] = []

  for (let i = 0; i < 16; i++) {
    const dir = randomUnitDir(rand)
    const r = R * (0.18 + rand() * 1.17)
    const pos = dir.multiplyScalar(r)

    // Leave a semi-open pocket around the heart-facing cavity
    if (pos.distanceTo(pocketCenter) < 0.42 * R && pos.z > 0) {
      pos.x += (pos.x - pocketCenter.x) * 1.4
      pos.y += (pos.y - pocketCenter.y) * 1.4
    }

    const mat = new THREE.SpriteMaterial({
      map: cloudTextures[i % cloudTextures.length],
      color: smokePalette[i % smokePalette.length]!,
      transparent: true,
      opacity: 0.035 + rand() * 0.045,
      blending: THREE.NormalBlending,
      depthWrite: false,
    })
    const baseRot = rand() * Math.PI * 2
    mat.rotation = baseRot
    const sprite = new THREE.Sprite(mat)
    const sc = R * (1.35 + rand() * 1.75)
    sprite.position.copy(pos)
    sprite.scale.set(sc, sc * (0.78 + rand() * 0.4), 1)
    sprite.renderOrder = 0
    volumetricGroup.add(sprite)
    smokeSprites.push({
      sprite,
      baseRot,
      spin: (rand() - 0.5) * 0.035,
      baseOp: mat.opacity,
    })
  }

  /* ---------- 2. Volumetric Neural Particle Layer (12,000 density-sculpted particles) ---------- */
  const TOTAL_PARTICLES = 12000
  const dimCountTarget = Math.round(TOTAL_PARTICLES * 0.80) // 9,600 micro dark
  const lumCountTarget = TOTAL_PARTICLES - dimCountTarget   // 2,400 medium + bright nodes

  const dimParticles = createSoftPoints(dimCountTarget, undefined, THREE.NormalBlending)
  dimParticles.material.uniforms.uCoreBoost!.value = 0.42
  dimParticles.material.uniforms.uOpacity!.value = 0.74
  dimParticles.material.uniforms.uNoiseAmp!.value = R * 0.065
  dimParticles.material.uniforms.uNoiseFreq!.value = 0.014
  dimParticles.points.renderOrder = 2

  const lumParticles = createSoftPoints(lumCountTarget, undefined, THREE.AdditiveBlending)
  lumParticles.material.uniforms.uCoreBoost!.value = 1.35
  lumParticles.material.uniforms.uOpacity!.value = 0.74
  lumParticles.material.uniforms.uNoiseAmp!.value = R * 0.065
  lumParticles.material.uniforms.uNoiseFreq!.value = 0.014
  lumParticles.points.renderOrder = 2

  const dimPalette = [
    new THREE.Color('#57505a'),
    new THREE.Color('#645248'),
    new THREE.Color('#434b5c'),
  ]
  const dimWarm = new THREE.Color('#835235')

  const medSilver = new THREE.Color('#8b8692')
  const medLav = new THREE.Color('#9488c8')
  const medCyan = new THREE.Color('#74afa6')
  const medBronze = new THREE.Color('#bf7c40')

  const hdrGold = new THREE.Color('#ffe09e').multiplyScalar(1.55)
  const hdrLav = new THREE.Color('#dcd0ff').multiplyScalar(1.42)
  const hdrCyan = new THREE.Color('#aff8e8').multiplyScalar(1.42)
  const hdrTop = new THREE.Color('#f5f5ff').multiplyScalar(1.38)

  let dimIdx = 0
  let lumIdx = 0
  let attempts = 0

  while ((dimIdx < dimCountTarget || lumIdx < lumCountTarget) && attempts < 140000) {
    attempts++
    const dir = randomUnitDir(rand)
    const r = R * (0.18 + Math.pow(rand(), 0.78) * 1.37)
    const px = dir.x * r
    const py = dir.y * r
    const pz = dir.z * r

    // FBM + ridged multi-fractal density creates clusters, hollow caves, and wisps
    const nx = px * 0.022
    const ny = py * 0.022
    const nz = pz * 0.022
    const f = fbm3D(nx, ny, nz, 4) * 0.5 + 0.5
    const ridge = 1 - Math.abs(fbm3D(nx * 1.65 + 7.4, ny * 1.65 - 3.1, nz * 1.65 + 5.2, 3))
    const radialBias = 1 - smoothstep(0.55 * R, 1.55 * R, r) * 0.55
    const keepProb = Math.min(1, (f * 0.65 + Math.pow(ridge, 2.2) * 0.85) * radialBias)

    if (rand() > keepProb) continue

    // Subtle hollow front pocket so inner heart gleams cleanly
    const distHeart = Math.hypot(px - 0.03 * R, py + 0.07 * R)
    if (pz > 0.25 * R && distHeart < 0.24 * R && rand() < 0.72) continue

    const depthNorm = THREE.MathUtils.clamp((pz / (1.4 * R)) * 0.5 + 0.5, 0, 1) // 0 = far back, 1 = front
    const depthAlpha = 0.5 + 0.5 * depthNorm
    const depthSize = 0.8 + 0.2 * depthNorm

    const pickDim = dimIdx < dimCountTarget && (lumIdx >= lumCountTarget || rand() < 0.80)
    if (pickDim) {
      const baseC = r < 0.5 * R && rand() < 0.55
        ? dimWarm.clone()
        : dimPalette[dimIdx % dimPalette.length]!.clone()
      const tintShade = 0.65 + 0.35 * depthNorm
      dimParticles.positions[dimIdx * 3] = px
      dimParticles.positions[dimIdx * 3 + 1] = py
      dimParticles.positions[dimIdx * 3 + 2] = pz
      dimParticles.colors[dimIdx * 3] = baseC.r * tintShade
      dimParticles.colors[dimIdx * 3 + 1] = baseC.g * tintShade
      dimParticles.colors[dimIdx * 3 + 2] = baseC.b * tintShade
      dimParticles.sizes[dimIdx] = (0.9 + rand() * 1.1) * depthSize
      dimParticles.alphas[dimIdx] = (0.16 + rand() * 0.18) * depthAlpha
      dimIdx++
    } else if (lumIdx < lumCountTarget) {
      const isBrightNode = rand() < 0.25 // 25% of 20% = 5% of total
      let col: THREE.Color
      if (isBrightNode) {
        if (r < 0.48 * R) col = hdrGold.clone()
        else if (px < -0.25 * R) col = hdrLav.clone()
        else if (px > 0.25 * R) col = hdrCyan.clone()
        else col = hdrTop.clone()

        lumParticles.sizes[lumIdx] = (4.5 + rand() * 3.5) * depthSize
        lumParticles.alphas[lumIdx] = (0.72 + rand() * 0.23) * depthAlpha
      } else {
        if (r < 0.5 * R) col = medBronze.clone()
        else if (px < -0.2 * R) col = medLav.clone()
        else if (px > 0.2 * R) col = medCyan.clone()
        else col = medSilver.clone()

        lumParticles.sizes[lumIdx] = (2.6 + rand() * 2.8) * depthSize
        lumParticles.alphas[lumIdx] = (0.18 + rand() * 0.16) * depthAlpha
      }

      const shade = 0.6 + 0.4 * depthNorm
      lumParticles.positions[lumIdx * 3] = px
      lumParticles.positions[lumIdx * 3 + 1] = py
      lumParticles.positions[lumIdx * 3 + 2] = pz
      lumParticles.colors[lumIdx * 3] = col.r * shade
      lumParticles.colors[lumIdx * 3 + 1] = col.g * shade
      lumParticles.colors[lumIdx * 3 + 2] = col.b * shade
      lumIdx++
    }
  }

  volumetricGroup.add(dimParticles.points)
  volumetricGroup.add(lumParticles.points)

  /* ---------- 3. Persistent flowing neural filaments ---------- */
  const coreStrands: FilamentStrand[] = []
  const innerAmber = new THREE.Color('#f5d7a0').multiplyScalar(1.18)
  const outerSilver = new THREE.Color('#8b8792').multiplyScalar(0.52)

  for (let f = 0; f < 220; f++) {
    const dir = randomUnitDir(rand)
    const startR = R * (0.22 + Math.pow(rand(), 1.55) * 1.08)
    let cur = dir.multiplyScalar(startR)
    const steps = 8 + Math.floor(rand() * 8)
    const stepLen = 0.04 * R
    const isInner = startR < 0.48 * R
    const pts: THREE.Vector3[] = [cur.clone()]

    for (let s = 0; s < steps; s++) {
      const [cx, cy, cz] = curl3D(cur.x * 0.022, cur.y * 0.022, cur.z * 0.022)
      const vel = new THREE.Vector3(cx, cy, cz)
      if (vel.lengthSq() < 1e-6) break
      vel.normalize().multiplyScalar(stepLen)
      cur = cur.clone().add(vel)
      pts.push(cur)
    }
    if (pts.length < 3) continue

    coreStrands.push({
      points: new THREE.CatmullRomCurve3(pts).getPoints(28),
      color: isInner ? innerAmber : outerSilver,
      alpha: isInner ? 0.42 + rand() * 0.24 : 0.16 + rand() * 0.16,
      phase: rand(),
      speed: 0.72 + rand() * 0.62,
    })
  }

  const coreFilaments = createFlowingFilaments(coreStrands, {
    noiseAmp: R * 0.048,
    noiseFreq: 0.018,
    opacity: 0.92,
  })
  coreFilaments.lines.renderOrder = 2
  volumetricGroup.add(coreFilaments.lines)

  /* ---------- 4. Warm energy heart: light only, no electrical arcs ---------- */
  const heartGroup = new THREE.Group()
  heartGroup.position.set(0.03 * R, -0.07 * R, 0.10 * R)

  /* ---------- 4. Tight Warm Energy Heart (5-10% hotspot) ---------- */
  const haloDeepAmber = radialSprite(
    'rgba(220,105,24,0.45)',
    'rgba(155,55,10,0.16)',
    'rgba(80,20,0,0)',
    R * 0.95,
    0.30,
  )
  const haloGold = radialSprite(
    'rgba(255,188,82,0.75)',
    'rgba(225,130,36,0.28)',
    'rgba(140,60,10,0)',
    R * 0.52,
    0.48,
  )
  const pinpointHot = radialSprite(
    'rgba(255,250,235,1)',
    'rgba(255,215,140,0.55)',
    'rgba(255,165,65,0)',
    R * 0.22,
    0.95,
    new THREE.Color(1.5, 1.35, 1.05),
  )
  heartGroup.add(haloDeepAmber, haloGold, pinpointHot)
  heartGroup.renderOrder = 4
  group.add(heartGroup)

  /* ---------- 5. Faint Distant Debris (~150 triangles, NormalBlending) ---------- */
  const debrisPos: number[] = []
  const debrisCol: number[] = []
  const tmpU = new THREE.Vector3()
  const tmpV = new THREE.Vector3()
  const tmpUp = new THREE.Vector3()

  for (let i = 0; i < 150; i++) {
    const d = randomUnitDir(rand)
    const r = R * (0.92 + rand() * 0.70)
    const center = d.clone().multiplyScalar(r)
    const size = R * (0.025 + rand() * 0.065)

    tmpUp.set(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize()
    if (Math.abs(tmpUp.dot(d)) > 0.92) tmpUp.set(1, 0, 0)
    tmpU.crossVectors(d, tmpUp).normalize()
    tmpV.crossVectors(d, tmpU).normalize()

    const baseAng = rand() * Math.PI * 2
    const shade = 0.08 + rand() * 0.12
    for (let k = 0; k < 3; k++) {
      const ang = baseAng + (k * Math.PI * 2) / 3 + (rand() - 0.5) * 0.4
      const rad = size * (0.5 + rand() * 0.5)
      const p = center.clone().addScaledVector(tmpU, Math.cos(ang) * rad).addScaledVector(tmpV, Math.sin(ang) * rad)
      debrisPos.push(p.x, p.y, p.z)
      debrisCol.push(shade * 1.05, shade * 0.92, shade * 0.88)
    }
  }
  const debrisGeo = new THREE.BufferGeometry()
  debrisGeo.setAttribute('position', new THREE.Float32BufferAttribute(debrisPos, 3))
  debrisGeo.setAttribute('color', new THREE.Float32BufferAttribute(debrisCol, 3))
  const debrisMesh = new THREE.Mesh(debrisGeo, new THREE.MeshBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.11,
    blending: THREE.NormalBlending,
    side: THREE.DoubleSide,
    depthWrite: false,
  }))
  group.add(debrisMesh)

  /* ---------- 6. Soft Horizontal Plexus Wings ---------- */
  const plexusGroup = new THREE.Group()
  const WING_COUNT = 170
  const TOP_COUNT = 18
  const PLEXUS_COUNT = WING_COUNT + TOP_COUNT

  const plexusSoft = createSoftPoints(PLEXUS_COUNT)
  plexusSoft.material.uniforms.uNoiseAmp!.value = R * 0.06
  plexusSoft.material.uniforms.uNoiseFreq!.value = 0.012
  const pBase: THREE.Vector3[] = []
  const cLav = new THREE.Color('#b9a8ff')
  const cWhite = new THREE.Color('#ffffff')
  const cMint = new THREE.Color('#8ef0d8')
  const cCyan = new THREE.Color('#7ee8fa')
  const cAmber = new THREE.Color('#ffcf7a')
  const cTop = new THREE.Color('#f2f2ff')

  const pCols: THREE.Color[] = []
  for (let i = 0; i < PLEXUS_COUNT; i++) {
    let x: number
    let y: number
    let z: number
    let col: THREE.Color

    if (i < WING_COUNT) {
      const side = rand() < 0.5 ? -1 : 1
      x = side * R * (1.05 + Math.pow(rand(), 0.85) * 2.85)
      y = gaussianRand(rand) * 0.36 * R + 0.38 * R * Math.pow(rand(), 3)
      z = (rand() * 2 - 1) * 0.8 * R

      if (x < 0) {
        col = cLav.clone().lerp(cWhite, rand() * 0.3)
      } else if (y < -0.25 * R && rand() < 0.35) {
        col = cAmber.clone()
      } else {
        col = rand() < 0.5 ? cMint.clone() : cCyan.clone()
      }
    } else {
      x = (rand() * 2 - 1) * 1.15 * R
      y = R * (0.95 + rand() * 0.95)
      z = (rand() * 2 - 1) * 0.6 * R
      col = cTop.clone()
    }

    const rBucket = rand()
    let sz: number
    let alpha: number
    if (rBucket < 0.70) {
      sz = 4 + rand() * 4.5
      alpha = 0.68
    } else if (rBucket < 0.92) {
      sz = 10 + rand() * 6
      alpha = 0.58
    } else {
      sz = 18 + rand() * 10
      alpha = 0.34
      col = col.clone().multiplyScalar(0.55)
    }

    pBase.push(new THREE.Vector3(x, y, z))
    pCols.push(col)
    plexusSoft.positions[i * 3] = x
    plexusSoft.positions[i * 3 + 1] = y
    plexusSoft.positions[i * 3 + 2] = z
    plexusSoft.colors[i * 3] = col.r
    plexusSoft.colors[i * 3 + 1] = col.g
    plexusSoft.colors[i * 3 + 2] = col.b
    plexusSoft.sizes[i] = sz
    plexusSoft.alphas[i] = alpha
  }
  plexusGroup.add(plexusSoft.points)

  // Soft curved, fading filaments between nearby wing nodes (not harsh triangle mesh)
  const plexusPairs: [number, number, THREE.Vector3][] = []
  const plexusSeen = new Set<string>()
  const pMaxDistSq = (1.12 * R) ** 2
  for (let i = 0; i < PLEXUS_COUNT; i++) {
    const a = pBase[i]!
    const nearest = pBase
      .map((b, j) => ({ j, d: a.distanceToSquared(b) }))
      .filter(row => row.j !== i && row.d < pMaxDistSq)
      .sort((p, q) => p.d - q.d)
      .slice(0, 2)
    for (const n of nearest) {
      const key = i < n.j ? `${i}-${n.j}` : `${n.j}-${i}`
      if (plexusSeen.has(key)) continue
      plexusSeen.add(key)
      const b = pBase[n.j]!
      const mid = a.clone().add(b).multiplyScalar(0.5)
      const [cx, cy, cz] = curl3D(mid.x * 0.015, mid.y * 0.015, mid.z * 0.015)
      mid.add(new THREE.Vector3(cx, cy, cz).multiplyScalar(0.14 * R))
      plexusPairs.push([i, n.j, mid])
    }
  }

  // 2 segments per curved wing link (a -> mid -> b) with soft fading ends
  const plexusLinePos = new Float32Array(plexusPairs.length * 12)
  const plexusLineCol = new Float32Array(plexusPairs.length * 12)
  plexusPairs.forEach(([ia, ib, mid], idx) => {
    const pa = pBase[ia]!
    const pb = pBase[ib]!
    const ca = pCols[ia]!
    const cb = pCols[ib]!
    const cm = ca.clone().lerp(cb, 0.5).multiplyScalar(0.55)
    const o = idx * 12
    plexusLinePos[o] = pa.x; plexusLinePos[o + 1] = pa.y; plexusLinePos[o + 2] = pa.z
    plexusLinePos[o + 3] = mid.x; plexusLinePos[o + 4] = mid.y; plexusLinePos[o + 5] = mid.z
    plexusLinePos[o + 6] = mid.x; plexusLinePos[o + 7] = mid.y; plexusLinePos[o + 8] = mid.z
    plexusLinePos[o + 9] = pb.x; plexusLinePos[o + 10] = pb.y; plexusLinePos[o + 11] = pb.z

    plexusLineCol[o] = ca.r * 0.25; plexusLineCol[o + 1] = ca.g * 0.25; plexusLineCol[o + 2] = ca.b * 0.25
    plexusLineCol[o + 3] = cm.r; plexusLineCol[o + 4] = cm.g; plexusLineCol[o + 5] = cm.b
    plexusLineCol[o + 6] = cm.r; plexusLineCol[o + 7] = cm.g; plexusLineCol[o + 8] = cm.b
    plexusLineCol[o + 9] = cb.r * 0.25; plexusLineCol[o + 10] = cb.g * 0.25; plexusLineCol[o + 11] = cb.b * 0.25
  })
  const plexusLineGeo = new THREE.BufferGeometry()
  plexusLineGeo.setAttribute('position', new THREE.BufferAttribute(plexusLinePos, 3))
  plexusLineGeo.setAttribute('color', new THREE.BufferAttribute(plexusLineCol, 3))
  const plexusLineMat = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.09,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  })
  plexusGroup.add(new THREE.LineSegments(plexusLineGeo, plexusLineMat))
  group.add(plexusGroup)

  const tick = (time: number, introProgress: number, modeFactor: number, showNebula: boolean) => {
    // Organic slow drift rotation (no fast mechanical spin)
    volumetricGroup.rotation.y = noise3D(time * 0.06, 0, 0) * 0.18 + time * 0.012
    volumetricGroup.rotation.x = noise3D(0, time * 0.05, 0) * 0.09
    debrisMesh.rotation.y = -time * 0.018

    for (const s of smokeSprites) {
      ;(s.sprite.material as THREE.SpriteMaterial).rotation = s.baseRot + time * s.spin
    }

    dimParticles.material.uniforms.uTime!.value = time
    lumParticles.material.uniforms.uTime!.value = time
    plexusSoft.material.uniforms.uTime!.value = time
    coreFilaments.tick(time)

    // Tight heart breathe +-5%
    const breathe = 0.95 + (Math.sin(time * 1.25) * 0.5 + 0.5) * 0.10
    heartGroup.scale.setScalar(breathe)

    // The heart breathes gently; no random arc regeneration.
    const intro = smoothstep(0.15, 0.9, introProgress)
    const pOpacity = intro * (showNebula ? 1 : 0) * (1 - 0.8 * modeFactor)
    plexusGroup.visible = pOpacity >= 0.01
    if (plexusGroup.visible) {
      plexusGroup.scale.setScalar(0.35 + 0.65 * intro)
      plexusSoft.material.uniforms.uOpacity!.value = pOpacity * 0.65
      plexusLineMat.opacity = 0.10 * pOpacity
    }
  }

  return { group, tick }
}
