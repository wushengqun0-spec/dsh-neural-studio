/**
 * XUAN NEURAL — Organic particle currents for the expanded workspace.
 *
 * Five asymmetrical, depth-layered streams. Dense FBM particle islands and
 * small organic cloudlets follow the flows; no central heart, spherical core,
 * geometric wireframe, or large coloured mist overlay.
 */

import * as THREE from 'three'
import { curl3D, fbm3D, noise3D, createFbmCloudTexture } from './noise'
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

function randomUnitDir(rand: () => number): THREE.Vector3 {
  const u = rand() * 2 - 1
  const theta = rand() * Math.PI * 2
  const s = Math.sqrt(Math.max(0, 1 - u * u))
  return new THREE.Vector3(s * Math.cos(theta), s * Math.sin(theta), u)
}

export interface BackgroundNebulaHandle {
  group: THREE.Group
  tick: (time: number, visibility: number, resonance: number) => void
}

export function createBackgroundNebula(R = 195): BackgroundNebulaHandle {
  const group = new THREE.Group()
  const currentsGroup = new THREE.Group()
  group.add(currentsGroup)

  const rand = mulberry32(9319)
  const v = (x: number, y: number, z: number) => new THREE.Vector3(x * R, y * R, z)

  // Three original currents plus one central and one lower current. Their dense
  // regions and depths are deliberately staggered so the field feels occupied
  // without becoming a mirrored fan or a second central core.
  const curves = [
    new THREE.CatmullRomCurve3([
      v(-2.20, 0.68, -95),
      v(-1.38, 0.34, 25),
      v(-0.54, 0.48, 70),
      v(0.34, 0.04, -20),
      v(1.10, -0.28, 45),
      v(2.04, -0.64, -55),
    ]),
    new THREE.CatmullRomCurve3([
      v(-1.86, -0.88, 35),
      v(-1.02, -0.48, -65),
      v(-0.20, -0.66, 45),
      v(0.58, -0.42, 80),
      v(1.22, 0.02, -35),
      v(1.92, 0.34, 20),
    ]),
    new THREE.CatmullRomCurve3([
      v(-0.92, 1.04, -120),
      v(-0.18, 0.72, -35),
      v(0.46, 0.88, 30),
      v(1.04, 0.64, -45),
      v(1.78, 0.82, -90),
    ]),
    new THREE.CatmullRomCurve3([
      v(-1.96, 0.02, -100),
      v(-1.12, -0.12, 25),
      v(-0.38, 0.18, 70),
      v(0.36, 0.12, -15),
      v(1.06, 0.36, 45),
      v(1.82, 0.06, -55),
    ]),
    new THREE.CatmullRomCurve3([
      v(-1.72, -1.18, -85),
      v(-0.92, -0.96, 15),
      v(-0.15, -1.08, 65),
      v(0.62, -0.86, -30),
      v(1.28, -1.02, 25),
      v(1.94, -0.72, -70),
    ]),
  ]

  const clusterCentres = [
    [0.20, 0.51, 0.82],
    [0.16, 0.46, 0.76],
    [0.24, 0.62, 0.86],
    [0.18, 0.50, 0.82],
    [0.22, 0.56, 0.84],
  ]

  const dimPalettes = [
    ['#654b38', '#4c3d5b', '#5c4638'],
    ['#304f48', '#41385c', '#454337'],
    ['#453b64', '#583c5c', '#34494b'],
    ['#513d61', '#5f4938', '#384c60'],
    ['#304b43', '#594338', '#453a60'],
  ].map(colours => colours.map(c => new THREE.Color(c)))

  const glowPalettes = [
    ['#ffd18a', '#d6b0ff', '#fff0c7'],
    ['#7fffd8', '#b5fff0', '#c0a4ff'],
    ['#c1a0ff', '#ffd38f', '#8fe8ff'],
    ['#e3a8ff', '#ffc38a', '#9fd8ff'],
    ['#80f2d0', '#ffd08a', '#c0a7ff'],
  ].map(colours => colours.map(c => new THREE.Color(c)))

  const filamentColours = [
    new THREE.Color('#ffd79a'),
    new THREE.Color('#a8ffe7'),
    new THREE.Color('#d0b2ff'),
    new THREE.Color('#e4b8ff'),
    new THREE.Color('#c2ffe6'),
  ]

  /* ---------- Small FBM cloudlets give each dense island an organic body ---------- */
  const cloudTextures = [101, 233, 389, 557].map(seed => createFbmCloudTexture(seed, 192))
  const cloudSprites: { sprite: THREE.Sprite; baseOp: number; baseRot: number; spin: number }[] = []
  curves.forEach((curve, flow) => {
    clusterCentres[flow]!.forEach((t, cluster) => {
      const p = curve.getPoint(t)
      const tangent = curve.getTangent(t)
      const baseRot = Math.atan2(tangent.y, tangent.x)
      const flowOpacity = flow === 2 ? 0.160 : flow === 4 ? 0.180 : 0.220
      const baseOp = flowOpacity * (0.58 + cluster * 0.20)
      const mat = new THREE.SpriteMaterial({
        map: cloudTextures[(flow + cluster) % cloudTextures.length]!,
        color: glowPalettes[flow]![cluster % glowPalettes[flow]!.length]!.clone().multiplyScalar(1.18),
        transparent: true,
        opacity: baseOp,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        rotation: baseRot,
      })
      const sprite = new THREE.Sprite(mat)
      sprite.position.copy(p)
      sprite.position.z -= 45
      sprite.scale.set(R * (0.85 + rand() * 0.35), R * (0.42 + rand() * 0.22), 1)
      sprite.renderOrder = 0
      currentsGroup.add(sprite)
      cloudSprites.push({ sprite, baseOp, baseRot, spin: (rand() - 0.5) * 0.018 })
    })
  })

  /* ---------- Density-sculpted particles distributed along the five currents ---------- */
  const dimCountTarget = 7800
  const lumCountTarget = 4200
  const dimParticles = createSoftPoints(dimCountTarget, undefined, THREE.NormalBlending)
  const lumParticles = createSoftPoints(lumCountTarget, undefined, THREE.AdditiveBlending)

  dimParticles.material.uniforms.uCoreBoost!.value = 0.45
  dimParticles.material.uniforms.uNoiseAmp!.value = R * 0.020
  dimParticles.material.uniforms.uNoiseFreq!.value = 0.013
  dimParticles.material.uniforms.uDepthFade!.value = 0.0
  dimParticles.material.uniforms.uFocusDist!.value = 1100
  dimParticles.material.uniforms.uDofStrength!.value = 0.42
  dimParticles.points.renderOrder = 1

  lumParticles.material.uniforms.uCoreBoost!.value = 1.35
  lumParticles.material.uniforms.uNoiseAmp!.value = R * 0.024
  lumParticles.material.uniforms.uNoiseFreq!.value = 0.013
  lumParticles.material.uniforms.uDepthFade!.value = 0.0
  lumParticles.material.uniforms.uFocusDist!.value = 1100
  lumParticles.material.uniforms.uDofStrength!.value = 0.36
  lumParticles.points.renderOrder = 1

  // Enable real advection along each current's tangent.
  dimParticles.material.uniforms.uFlowSpeed!.value = 0.030
  lumParticles.material.uniforms.uFlowSpeed!.value = 0.040

  const pickFlow = (): number => {
    const p = rand()
    if (p < 0.23) return 0
    if (p < 0.47) return 1
    if (p < 0.61) return 2
    if (p < 0.83) return 3
    return 4
  }

  const sampleT = (flow: number): number => {
    // Keep the bright islands, but reserve enough particles for the gaps so the
    // currents read as continuous rivers rather than disconnected constellations.
    if (rand() < 0.70) {
      const centres = clusterCentres[flow]!
      const centre = centres[Math.floor(rand() * centres.length)]!
      const spread = (rand() + rand() - 1) * 0.115
      return THREE.MathUtils.clamp(centre + spread, 0.015, 0.985)
    }
    return 0.02 + rand() * 0.96
  }

  let dimIdx = 0
  let lumIdx = 0
  let attempts = 0

  while ((dimIdx < dimCountTarget || lumIdx < lumCountTarget) && attempts < 110000) {
    attempts++
    const flow = pickFlow()
    const curve = curves[flow]!
    const t = sampleT(flow)
    const nearestCluster = Math.min(...clusterCentres[flow]!.map(centreT => Math.abs(t - centreT)))
    const bridge = smoothstep(0.055, 0.17, nearestCluster)
    const bridgeBoost = 1 + bridge * 0.85
    const centre = curve.getPoint(t)
    const tangent = curve.getTangent(t)
    const flowDir = tangent.clone().normalize()
    const flowRange = R * (0.30 + rand() * 0.24)
    const flowRate = 0.55 + rand() * 0.9
    const flowOffset = rand()
    const spread = R * (0.035 + Math.pow(rand(), 1.65) * 0.19)
    const offset = randomUnitDir(rand).multiplyScalar(spread)
    offset.z *= 1.45
    const p = centre.clone()
      .add(offset)
      .addScaledVector(tangent, (rand() + rand() - 1) * R * 0.12)

    const nx = p.x * 0.018 + flow * 5.3
    const ny = p.y * 0.018 - flow * 2.7
    const nz = p.z * 0.018 + 7.1
    const f = fbm3D(nx, ny, nz, 4) * 0.5 + 0.5
    const ridge = 1 - Math.abs(fbm3D(nx * 1.7 + 4.2, ny * 1.7 - 1.8, nz * 1.7, 3))
    const keepProb = Math.min(1, f * 0.56 + Math.pow(ridge, 2.0) * 0.72)
    if (rand() > keepProb) continue

    // Keep the list-facing upper left quiet; far/right and lower islands carry
    // more light without turning the text column into a textured backdrop.
    const horizontalFocus = 0.32 + 0.68 * smoothstep(-1.35 * R, 0.95 * R, p.x)
    const verticalFocus = 0.58 + 0.42 * (1 - smoothstep(-0.70 * R, 1.05 * R, p.y))
    const focus = horizontalFocus * verticalFocus
    const depthNorm = THREE.MathUtils.clamp(p.z / (R * 1.2) * 0.5 + 0.5, 0, 1)
    const depthAlpha = 0.58 + 0.42 * depthNorm
    const depthSize = 0.76 + 0.34 * depthNorm

    const pickDim = dimIdx < dimCountTarget && (lumIdx >= lumCountTarget || rand() < 0.72)
    if (pickDim) {
      const palette = dimPalettes[flow]!
      const col = palette[Math.floor(rand() * palette.length)]!
      const shade = (0.72 + rand() * 0.28) * (0.76 + depthNorm * 0.24)
      dimParticles.positions[dimIdx * 3] = p.x
      dimParticles.positions[dimIdx * 3 + 1] = p.y
      dimParticles.positions[dimIdx * 3 + 2] = p.z
      dimParticles.colors[dimIdx * 3] = col.r * shade
      dimParticles.colors[dimIdx * 3 + 1] = col.g * shade
      dimParticles.colors[dimIdx * 3 + 2] = col.b * shade
      dimParticles.sizes[dimIdx] = (1.05 + rand() * 1.35) * depthSize
      dimParticles.alphas[dimIdx] = (0.24 + rand() * 0.24) * focus * depthAlpha * bridgeBoost
      dimParticles.flowDirs[dimIdx * 3] = flowDir.x
      dimParticles.flowDirs[dimIdx * 3 + 1] = flowDir.y
      dimParticles.flowDirs[dimIdx * 3 + 2] = flowDir.z * 0.35
      dimParticles.flowRanges[dimIdx] = flowRange
      dimParticles.flowRates[dimIdx] = flowRate
      dimParticles.flowOffsets[dimIdx] = flowOffset
      dimIdx++
    } else if (lumIdx < lumCountTarget) {
      const palette = glowPalettes[flow]!
      const col = palette[Math.floor(rand() * palette.length)]!.clone()
      const brightNode = rand() < 0.16
      if (brightNode) col.multiplyScalar(1.10)
      const shade = 0.66 + depthNorm * 0.30
      lumParticles.positions[lumIdx * 3] = p.x
      lumParticles.positions[lumIdx * 3 + 1] = p.y
      lumParticles.positions[lumIdx * 3 + 2] = p.z
      lumParticles.colors[lumIdx * 3] = col.r * shade
      lumParticles.colors[lumIdx * 3 + 1] = col.g * shade
      lumParticles.colors[lumIdx * 3 + 2] = col.b * shade
      lumParticles.sizes[lumIdx] = (brightNode ? 4.8 + rand() * 2.8 : 2.3 + rand() * 2.6) * depthSize
      lumParticles.alphas[lumIdx] = (brightNode ? 0.55 + rand() * 0.30 : 0.28 + rand() * 0.24) * focus * depthAlpha * bridgeBoost
      lumParticles.flowDirs[lumIdx * 3] = flowDir.x
      lumParticles.flowDirs[lumIdx * 3 + 1] = flowDir.y
      lumParticles.flowDirs[lumIdx * 3 + 2] = flowDir.z * 0.35
      lumParticles.flowRanges[lumIdx] = flowRange
      lumParticles.flowRates[lumIdx] = flowRate
      lumParticles.flowOffsets[lumIdx] = flowOffset
      lumIdx++
    }
  }

  currentsGroup.add(dimParticles.points)
  currentsGroup.add(lumParticles.points)

  /* ---------- Short silky fibres follow each current rather than radiating ---------- */
  const strands: FilamentStrand[] = []
  for (let flow = 0; flow < curves.length; flow++) {
    const curve = curves[flow]!
    const count = flow === 2 ? 15 : flow === 4 ? 18 : 23
    for (let f = 0; f < count; f++) {
      // Six long, low-intensity strands bridge the islands. The remaining short
      // fibres still supply local texture and travelling highlights.
      const continuous = f < 6
      const t0 = continuous ? 0.025 : 0.025 + rand() * 0.79
      const length = 0.075 + rand() * 0.16
      const t1 = continuous ? 0.985 : Math.min(0.985, t0 + length)
      const drift = randomUnitDir(rand).multiplyScalar(
        R * (continuous ? 0.012 + rand() * 0.035 : 0.018 + rand() * 0.10),
      )
      const controls: THREE.Vector3[] = []
      const segments = continuous ? 40 : 9

      for (let s = 0; s <= segments; s++) {
        const localT = s / segments
        const t = THREE.MathUtils.lerp(t0, t1, localT)
        const p = curve.getPoint(t)
        const envelope = 0.35 + Math.sin(Math.PI * localT) * 0.65
        p.addScaledVector(drift, envelope)
        const [cx, cy, cz] = curl3D(
          p.x * 0.014 + flow * 3.7,
          p.y * 0.014 - 1.4,
          p.z * 0.014 + f * 0.31,
        )
        p.add(new THREE.Vector3(cx, cy, cz).multiplyScalar(R * (continuous ? 0.010 : 0.018) * envelope))
        controls.push(p)
      }

      const brighter = !continuous && f % 7 === 0
      strands.push({
        points: new THREE.CatmullRomCurve3(controls).getPoints(continuous ? 84 : 24),
        color: filamentColours[flow]!,
        alpha: continuous
          ? 0.22 + rand() * 0.12
          : (brighter ? 0.25 : 0.11) + rand() * (brighter ? 0.12 : 0.13),
        phase: rand(),
        speed: continuous ? 0.34 + rand() * 0.24 : 0.48 + rand() * 0.48,
      })
    }
  }

  const filaments = createFlowingFilaments(strands, {
    noiseAmp: R * 0.022,
    noiseFreq: 0.013,
    opacity: 0.72,
  })
  filaments.lines.renderOrder = 1
  currentsGroup.add(filaments.lines)

  const tick = (time: number, visibility: number, resonance: number) => {
    const vis = THREE.MathUtils.clamp(visibility, 0, 1)
    group.visible = vis > 0.01
    if (!group.visible) return

    currentsGroup.rotation.y = noise3D(time * 0.035, 3.1, 0) * 0.035
    currentsGroup.rotation.x = noise3D(0, time * 0.030, 2.2) * 0.020
    currentsGroup.rotation.z = noise3D(4.7, time * 0.026, 0) * 0.012
    currentsGroup.position.y = noise3D(0, time * 0.045, 8.1) * R * 0.022

    const resBoost = 1 + resonance * 0.14
    dimParticles.material.uniforms.uTime!.value = time * 0.72
    lumParticles.material.uniforms.uTime!.value = time * 0.78
    dimParticles.material.uniforms.uOpacity!.value = 0.92 * vis
    lumParticles.material.uniforms.uOpacity!.value = 0.94 * vis * resBoost
    filaments.material.uniforms.uOpacity!.value = 0.72 * vis * resBoost
    filaments.tick(time * 0.74)

    for (const cloud of cloudSprites) {
      const mat = cloud.sprite.material as THREE.SpriteMaterial
      mat.opacity = cloud.baseOp * vis * (1 + resonance * 0.08)
      mat.rotation = cloud.baseRot + time * cloud.spin
    }
  }

  return { group, tick }
}
