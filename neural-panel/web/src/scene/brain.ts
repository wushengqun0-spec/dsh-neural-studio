/**
 * 3D Point-Cloud Brain with organic FBM clefts, density gaps, Z-depth attenuation,
 * cerebellum, localized HDR glow clusters, and continuously flowing neural filaments.
 */

import * as THREE from 'three'
import { fbm3D } from './noise'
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

function randomUnitDir(rand: () => number): THREE.Vector3 {
  const u = rand() * 2 - 1
  const theta = rand() * Math.PI * 2
  const s = Math.sqrt(Math.max(0, 1 - u * u))
  return new THREE.Vector3(s * Math.cos(theta), s * Math.sin(theta), u)
}

function sampleCortexSurface(dir: THREE.Vector3, seedOffset: number): THREE.Vector3 {
  let x = dir.x * 1.0
  let y = dir.y * 0.78
  let z = dir.z * 0.74
  // Organic FBM deformation breaks regular ellipsoid symmetry & carves clefts
  const f = fbm3D(x * 1.85 + seedOffset, y * 1.85 - seedOffset * 0.7, z * 1.85 + seedOffset * 0.4, 3)
  const gyri = 1 + f * 0.14 + 0.05 * Math.sin(9 * x + 3 * y) * Math.sin(7 * z + 2 * y)
  x *= gyri
  y *= gyri
  z *= gyri
  if (y < -0.45) y = -0.45 + (y + 0.45) * 0.55
  if (Math.abs(z) < 0.08) {
    x *= 0.88
    y *= 0.88
    z *= 0.88
  }
  return new THREE.Vector3(x, y, z)
}

export interface BrainPalette {
  line: string
  fibre: string
}

export interface BrainHandle {
  group: THREE.Group
  hitMesh: THREE.Mesh
  baseRotY: number
  setHighlight: (level: number) => void
  tick: (time: number) => void
}

export function createBrain(palette: BrainPalette, seed: number, scale = 1, facing: 1 | -1 = 1): BrainHandle {
  const rand = mulberry32(seed)
  const group = new THREE.Group()
  const baseRotY = facing * 0.55
  group.rotation.y = baseRotY
  const seedOffset = (seed % 100) * 0.37

  /* ---------- Invisible hit-sphere for raycasting ---------- */
  const hitMesh = new THREE.Mesh(
    new THREE.SphereGeometry(1.2, 12, 10),
    new THREE.MeshBasicMaterial({ visible: false }),
  )
  group.add(hitMesh)

  /* ---------- Density-sculpted Surface + Cerebellum + Interior points ---------- */
  const netPoints: THREE.Vector3[] = []
  let guard = 0
  while (netPoints.length < 1350 && guard < 9000) {
    guard++
    const p = sampleCortexSurface(randomUnitDir(rand), seedOffset)
    const density = fbm3D(p.x * 2.5 + seedOffset * 1.3, p.y * 2.5, p.z * 2.5, 3) * 0.5 + 0.5
    // Carve natural hollow pockets & density variations across the cortex
    if (density < 0.27 && rand() < 0.82) continue
    netPoints.push(p)
  }
  const surfaceCount = netPoints.length

  for (let i = 0; i < 220; i++) {
    const d = randomUnitDir(rand)
    const r = 0.82 + rand() * 0.18
    netPoints.push(new THREE.Vector3(
      -0.55 + d.x * 0.30 * r,
      -0.50 + d.y * 0.20 * r,
      d.z * 0.32 * r,
    ))
  }

  const interiorPoints: THREE.Vector3[] = []
  for (let i = 0; i < 360; i++) {
    const p = sampleCortexSurface(randomUnitDir(rand), seedOffset)
    p.multiplyScalar(0.32 + rand() * 0.52)
    interiorPoints.push(p)
  }

  /* ---------- Fast 3D Spatial Grid kNN (2 nearest per surface/cerebellum point) ---------- */
  const cellSize = 0.25
  const buckets = new Map<string, number[]>()
  const keyOf = (ix: number, iy: number, iz: number) => `${ix},${iy},${iz}`
  for (let i = 0; i < netPoints.length; i++) {
    const p = netPoints[i]!
    const key = keyOf(Math.floor(p.x / cellSize), Math.floor(p.y / cellSize), Math.floor(p.z / cellSize))
    let arr = buckets.get(key)
    if (!arr) { arr = []; buckets.set(key, arr) }
    arr.push(i)
  }

  const linePositions: number[] = []
  const lineColors: number[] = []
  const lineSeen = new Set<string>()
  const lineBaseColor = new THREE.Color('#8e929e')

  for (let i = 0; i < netPoints.length; i++) {
    const a = netPoints[i]!
    const cx = Math.floor(a.x / cellSize)
    const cy = Math.floor(a.y / cellSize)
    const cz = Math.floor(a.z / cellSize)
    const candidates: { j: number; d: number }[] = []

    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        for (let dz = -1; dz <= 1; dz++) {
          const arr = buckets.get(keyOf(cx + dx, cy + dy, cz + dz))
          if (!arr) continue
          for (const j of arr) {
            if (j === i) continue
            candidates.push({ j, d: a.distanceToSquared(netPoints[j]!) })
          }
        }
      }
    }

    if (candidates.length < 2) {
      for (let j = 0; j < netPoints.length; j++) {
        if (j === i) continue
        candidates.push({ j, d: a.distanceToSquared(netPoints[j]!) })
      }
    }

    candidates.sort((p, q) => p.d - q.d)
    for (let k = 0; k < Math.min(2, candidates.length); k++) {
      const j = candidates[k]!.j
      const edgeKey = i < j ? `${i}-${j}` : `${j}-${i}`
      if (lineSeen.has(edgeKey)) continue
      lineSeen.add(edgeKey)
      const b = netPoints[j]!
      const depthShade = THREE.MathUtils.clamp(((a.z + b.z) * 0.5 + 0.8) / 1.6, 0.35, 1.0)
      const shade = (0.18 + rand() * 0.32) * depthShade
      linePositions.push(a.x, a.y, a.z, b.x, b.y, b.z)
      lineColors.push(
        lineBaseColor.r * shade, lineBaseColor.g * shade, lineBaseColor.b * shade,
        lineBaseColor.r * shade, lineBaseColor.g * shade, lineBaseColor.b * shade,
      )
    }
  }

  const lineGeo = new THREE.BufferGeometry()
  lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3))
  lineGeo.setAttribute('color', new THREE.Float32BufferAttribute(lineColors, 3))
  const lineMat = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.11,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  })
  group.add(new THREE.LineSegments(lineGeo, lineMat))

  /* ---------- Soft Points with Z-depth attenuation ---------- */
  const totalCloudPts = netPoints.length + interiorPoints.length
  const cloud = createSoftPoints(totalCloudPts)
  const ptColor = new THREE.Color('#767984')
  for (let i = 0; i < netPoints.length; i++) {
    const p = netPoints[i]!
    const zNorm = THREE.MathUtils.clamp((p.z + 0.85) / 1.7, 0, 1)
    cloud.positions[i * 3] = p.x
    cloud.positions[i * 3 + 1] = p.y
    cloud.positions[i * 3 + 2] = p.z
    cloud.colors[i * 3] = ptColor.r
    cloud.colors[i * 3 + 1] = ptColor.g
    cloud.colors[i * 3 + 2] = ptColor.b
    cloud.sizes[i] = (0.85 + rand() * 0.85) * (0.75 + 0.25 * zNorm)
    cloud.alphas[i] = 0.45 + 0.55 * zNorm
  }
  for (let i = 0; i < interiorPoints.length; i++) {
    const idx = netPoints.length + i
    const p = interiorPoints[i]!
    const zNorm = THREE.MathUtils.clamp((p.z + 0.85) / 1.7, 0, 1)
    cloud.positions[idx * 3] = p.x
    cloud.positions[idx * 3 + 1] = p.y
    cloud.positions[idx * 3 + 2] = p.z
    cloud.colors[idx * 3] = ptColor.r * 0.45
    cloud.colors[idx * 3 + 1] = ptColor.g * 0.45
    cloud.colors[idx * 3 + 2] = ptColor.b * 0.45
    cloud.sizes[idx] = 0.8 + rand() * 0.7
    cloud.alphas[idx] = 0.35 + 0.45 * zNorm
  }
  cloud.material.uniforms.uOpacity!.value = 0.34
  cloud.material.uniforms.uNoiseAmp!.value = 0.045
  cloud.material.uniforms.uNoiseFreq!.value = 2.1
  group.add(cloud.points)

  /* ---------- 5 Localized HDR Coloured Glow Clusters ---------- */
  const CLUSTER_COUNT = 5
  const CLUSTER_SIZE = 12
  const glow = createSoftPoints(CLUSTER_COUNT * CLUSTER_SIZE)
  const spotColor = new THREE.Color(palette.fibre).lerp(new THREE.Color('#ffffff'), 0.18).multiplyScalar(1.45)

  for (let c = 0; c < CLUSTER_COUNT; c++) {
    const anchor = netPoints[Math.floor(rand() * surfaceCount)]!
    const baseIdx = c * CLUSTER_SIZE

    glow.positions[baseIdx * 3] = anchor.x * 0.82
    glow.positions[baseIdx * 3 + 1] = anchor.y * 0.82
    glow.positions[baseIdx * 3 + 2] = anchor.z * 0.82
    glow.colors[baseIdx * 3] = spotColor.r
    glow.colors[baseIdx * 3 + 1] = spotColor.g
    glow.colors[baseIdx * 3 + 2] = spotColor.b
    glow.sizes[baseIdx] = 9.5
    glow.alphas[baseIdx] = 0.95

    for (let k = 1; k < CLUSTER_SIZE; k++) {
      const idx = baseIdx + k
      const off = randomUnitDir(rand).multiplyScalar(0.03 + rand() * 0.10)
      glow.positions[idx * 3] = anchor.x * 0.82 + off.x
      glow.positions[idx * 3 + 1] = anchor.y * 0.82 + off.y
      glow.positions[idx * 3 + 2] = anchor.z * 0.82 + off.z
      glow.colors[idx * 3] = spotColor.r * 0.85
      glow.colors[idx * 3 + 1] = spotColor.g * 0.85
      glow.colors[idx * 3 + 2] = spotColor.b * 0.85
      glow.sizes[idx] = 2.2 + rand() * 2.8
      glow.alphas[idx] = 0.65
    }
  }
  glow.material.uniforms.uOpacity!.value = 0.88
  glow.material.uniforms.uNoiseAmp!.value = 0.04
  glow.material.uniforms.uNoiseFreq!.value = 2.1
  group.add(glow.points)

  /* ---------- Flowing internal neural bundles + free-tip outer wisps ---------- */
  const strands: FilamentStrand[] = []
  const champagne = new THREE.Color('#f5d7a0').multiplyScalar(1.22)
  const coolFibre = new THREE.Color(palette.line).lerp(new THREE.Color(palette.fibre), 0.38)

  // 42 curved bundles follow the cortex instead of forming a rigid wireframe.
  for (let i = 0; i < 42; i++) {
    const radius = 0.38 + rand() * 0.52
    let cur = sampleCortexSurface(randomUnitDir(rand), seedOffset).normalize().multiplyScalar(radius)
    let tangent = randomUnitDir(rand).cross(cur.clone().normalize()).normalize()
    if (tangent.lengthSq() < 1e-5) tangent = new THREE.Vector3(1, 0, 0)
    const controls: THREE.Vector3[] = [cur.clone()]
    const steps = 5 + Math.floor(rand() * 3)

    for (let s = 1; s <= steps; s++) {
      const wobble = new THREE.Vector3(
        fbm3D(cur.x * 2.2 + i, cur.y * 2.2, cur.z * 2.2 + seedOffset, 2),
        fbm3D(cur.x * 2.2 + 7.1, cur.y * 2.2 + i, cur.z * 2.2, 2),
        fbm3D(cur.x * 2.2, cur.y * 2.2 + 11.3, cur.z * 2.2 + i, 2),
      ).multiplyScalar(0.58)
      tangent.add(wobble).projectOnPlane(cur.clone().normalize()).normalize()
      cur = cur.clone().addScaledVector(tangent, 0.13 + rand() * 0.075)
      cur.setLength(radius + Math.sin(s * 0.85 + i) * 0.045)
      controls.push(cur.clone())
    }

    const golden = i % 5 === 0
    strands.push({
      points: new THREE.CatmullRomCurve3(controls).getPoints(28),
      color: golden ? champagne : coolFibre,
      alpha: golden ? 0.48 + rand() * 0.18 : 0.22 + rand() * 0.16,
      phase: rand(),
      speed: 0.68 + rand() * 0.72,
    })
  }

  // A few loose fibres escape the silhouette; only their roots stay anchored.
  for (let i = 0; i < 10; i++) {
    const ax = (rand() * 2 - 1) * 0.38
    const ay = -0.40 - rand() * 0.12
    const az = (rand() * 2 - 1) * 0.30
    const len = 0.72 + rand() * 0.82
    const side = (rand() - 0.5) * 0.72
    const phase = rand() * Math.PI * 2
    const controls: THREE.Vector3[] = []
    for (let s = 0; s <= 6; s++) {
      const t = s / 6
      controls.push(new THREE.Vector3(
        ax + side * t * t + Math.sin(t * 4.2 + phase) * 0.10 * t,
        ay - len * t,
        az + Math.cos(t * 3.4 + phase) * 0.13 * t,
      ))
    }
    const golden = i === 2 || i === 7
    strands.push({
      points: new THREE.CatmullRomCurve3(controls).getPoints(34),
      color: golden ? champagne : coolFibre,
      alpha: golden ? 0.38 : 0.20 + rand() * 0.12,
      phase: rand(),
      speed: 0.62 + rand() * 0.55,
      freeTip: true,
    })
  }

  const flowing = createFlowingFilaments(strands, {
    noiseAmp: 0.075,
    noiseFreq: 1.65,
    opacity: 1.05,
  })
  group.add(flowing.lines)

  group.scale.setScalar(scale)

  let targetHighlight = 0.65
  let currentHighlight = 0.65

  const setHighlight = (level: number) => {
    targetHighlight = THREE.MathUtils.clamp(level, 0.08, 1.35)
  }

  const tick = (time: number) => {
    currentHighlight += (targetHighlight - currentHighlight) * 0.14
    const h = currentHighlight

    lineMat.opacity = Math.min(0.28, 0.11 * h)
    cloud.material.uniforms.uOpacity!.value = Math.min(0.68, 0.34 * h)
    cloud.material.uniforms.uTime!.value = time
    glow.material.uniforms.uOpacity!.value = Math.min(1.25, 0.88 * Math.max(0.55, h))
    glow.material.uniforms.uTime!.value = time
    flowing.setHighlight(h)
    flowing.tick(time)
  }

  return { group, hitMesh, baseRotY, setHighlight, tick }
}
