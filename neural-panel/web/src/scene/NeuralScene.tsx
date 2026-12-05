/**
 * XUAN NEURAL — 3D WebGL Neural Universe & Spatial Morph Controller.
 *
 * Orchestrates:
 *   - 2.2s intro (camera pull-back + plexus reveal + brain ejection)
 *   - Smooth damped spatial morphing across 'overview', 'expanded' (left-docked vertical arc), and 'graph'
 *   - Nearly straight, luminous coloured axons + soft-point sparks
 *   - Global smoothed multi-depth pointer parallax & Three.js Raycaster hit-testing on the 5 point-cloud brains
 *   - EffectComposer + UnrealBloomPass post-processing
 */

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js'
import { createBrain } from './brain'
import type { BrainHandle } from './brain'
import { createCore } from './core'
import { createBackgroundNebula } from './backgroundNebula'
import { noise3D } from './noise'
import { createSoftPoints } from './softPoints'

export interface SceneAnchor {
  id: string
  x: number
  y: number
  scale: number
}

export interface SceneNode {
  id: string
  color: string
}

export type LayoutMode = 'overview' | 'expanded' | 'graph'

export type ResonancePhase = 'idle' | 'thinking' | 'streaming'

interface Props {
  nodes: SceneNode[]
  layoutMode: LayoutMode
  activeModuleId: string | null
  hoveredModuleId: string | null
  bridgedBranchIds?: string[]
  resonancePhase?: ResonancePhase
  completionPulseKey?: number
  drawerWidth: number
  showNebula: boolean
  introKey: number
  onLayout: (anchors: SceneAnchor[]) => void
  onSelectModule: (id: string) => void
  onHoverModule: (id: string | null) => void
}

const POST_VIGNETTE_GRAIN_SHADER = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0.0 },
    uModeFactor: { value: 0.0 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uModeFactor;
    varying vec2 vUv;

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    void main() {
      vec4 texel = texture2D(tDiffuse, vUv);
      vec2 indigoDelta = (vUv - vec2(0.74, 0.44)) * vec2(1.1, 1.35);
      float indigoPool = exp(-dot(indigoDelta, indigoDelta) * 3.6);
      vec2 tealDelta = (vUv - vec2(0.56, 0.76)) * vec2(1.15, 1.45);
      float tealPool = exp(-dot(tealDelta, tealDelta) * 4.2);
      float modeGain = 0.7 + uModeFactor * 0.5;
      vec3 nebula =
        vec3(0.022, 0.024, 0.052) * indigoPool * modeGain +
        vec3(0.012, 0.028, 0.038) * tealPool * modeGain;

      vec2 centered = (vUv - 0.5) * vec2(1.4, 1.0);
      float dist = length(centered);
      float vignette = 1.0 - smoothstep(0.35, 0.95, dist) * 0.10;
      float grain = (hash12(vUv * 1200.0 + fract(uTime * 17.3) * 100.0) - 0.5) * 0.018;
      vec3 col = (texel.rgb + nebula * (1.0 - uModeFactor * 0.82)) * vignette + grain;
      gl_FragColor = vec4(max(col, 0.0), texel.a);
    }
  `,
}

const FOV = 40
const CAMERA_Z = 900
const CORE_RADIUS = 100
const BRAIN_BASE_SCALE = 46
const BG = 0x0a0a0b
const AXON_SEGMENTS = 64

/** Wide asymmetric overview slots matching the reference composition. */
const OVERVIEW_SLOTS: Record<string, { mx: number; my: number }> = {
  concepts: { mx: 0.54, my: 0.17 },
  works: { mx: 0.175, my: 0.49 },
  drafts: { mx: 0.26, my: 0.64 },
  methods: { mx: 0.89, my: 0.49 },
  ideas: { mx: 0.825, my: 0.66 },
}

const SLOT_LAYOUTS_BY_COUNT: Record<number, { mx: number; my: number }[]> = {
  1: [{ mx: 0.24, my: 0.44 }],
  2: [{ mx: 0.20, my: 0.48 }, { mx: 0.82, my: 0.48 }],
  3: [{ mx: 0.54, my: 0.19 }, { mx: 0.20, my: 0.55 }, { mx: 0.82, my: 0.55 }],
  4: [{ mx: 0.22, my: 0.27 }, { mx: 0.80, my: 0.27 }, { mx: 0.22, my: 0.63 }, { mx: 0.80, my: 0.63 }],
  5: [
    { mx: 0.54, my: 0.17 },
    { mx: 0.175, my: 0.49 },
    { mx: 0.89, my: 0.49 },
    { mx: 0.26, my: 0.64 },
    { mx: 0.825, my: 0.66 },
  ],
  6: [
    { mx: 0.50, my: 0.16 },
    { mx: 0.18, my: 0.34 },
    { mx: 0.84, my: 0.34 },
    { mx: 0.18, my: 0.63 },
    { mx: 0.84, my: 0.63 },
    { mx: 0.54, my: 0.72 },
  ],
  7: [
    { mx: 0.50, my: 0.15 },
    { mx: 0.21, my: 0.25 },
    { mx: 0.81, my: 0.25 },
    { mx: 0.15, my: 0.52 },
    { mx: 0.87, my: 0.52 },
    { mx: 0.26, my: 0.71 },
    { mx: 0.78, my: 0.71 },
  ],
  8: [
    { mx: 0.50, my: 0.14 },
    { mx: 0.22, my: 0.23 },
    { mx: 0.79, my: 0.23 },
    { mx: 0.14, my: 0.45 },
    { mx: 0.87, my: 0.45 },
    { mx: 0.23, my: 0.64 },
    { mx: 0.78, my: 0.64 },
    { mx: 0.50, my: 0.68 },
  ],
}

function getOverviewSlot(id: string, index: number, total: number): { mx: number; my: number } {
  const fixed = OVERVIEW_SLOTS[id]
  if (fixed) return fixed
  const clamped = Math.max(1, Math.min(8, total))
  const list = SLOT_LAYOUTS_BY_COUNT[clamped] ?? SLOT_LAYOUTS_BY_COUNT[8]!
  return list[index % list.length] ?? { mx: 0.5, my: 0.5 }
}

const EXPANDED_ORDER = ['concepts', 'methods', 'works', 'ideas', 'drafts']

const PALETTES: Record<string, { line: string; fibre: string }> = {
  concepts: { line: '#dcdce6', fibre: '#f2f2ff' },
  works: { line: '#dcdce6', fibre: '#c6b8ff' },
  drafts: { line: '#dcdce6', fibre: '#9fd0ff' },
  methods: { line: '#dcdce6', fibre: '#8ef0d8' },
  ideas: { line: '#dcdce6', fibre: '#ffc66b' },
}

const SLOT_PALETTES: { line: string; fibre: string }[] = [
  { line: '#dcdce6', fibre: '#c6b8ff' },
  { line: '#dcdce6', fibre: '#8ef0d8' },
  { line: '#dcdce6', fibre: '#9fd0ff' },
  { line: '#dcdce6', fibre: '#ffc66b' },
  { line: '#dcdce6', fibre: '#f2f2ff' },
  { line: '#dcdce6', fibre: '#ff9ec7' },
  { line: '#dcdce6', fibre: '#a8f08e' },
  { line: '#dcdce6', fibre: '#7cc7ff' },
]

const FALLBACK = { line: '#dcdce6', fibre: '#c0c8d8' }

function screenToWorld(screenX: number, screenY: number, width: number, height: number): THREE.Vector3 {
  const focal = (height / 2) / Math.tan((FOV * Math.PI) / 180 / 2)
  const scale = focal / CAMERA_Z
  return new THREE.Vector3(
    (screenX - width / 2) / scale,
    -(screenY - height / 2) / scale,
    0,
  )
}

function worldToScreen(world: THREE.Vector3, camera: THREE.PerspectiveCamera, width: number, height: number): { x: number; y: number } {
  const v = world.clone().project(camera)
  return {
    x: (v.x * 0.5 + 0.5) * width,
    y: (-v.y * 0.5 + 0.5) * height,
  }
}

export function NeuralScene({
  nodes,
  layoutMode,
  activeModuleId,
  hoveredModuleId,
  bridgedBranchIds,
  resonancePhase = 'idle',
  completionPulseKey = 0,
  drawerWidth,
  showNebula,
  introKey,
  onLayout,
  onSelectModule,
  onHoverModule,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const rosterKey = nodes.map(n => `${n.id}:${n.color}`).join('|')

  const propsRef = useRef({
    layoutMode,
    activeModuleId,
    hoveredModuleId,
    bridgedBranchIds: bridgedBranchIds ?? [],
    resonancePhase,
    drawerWidth,
    showNebula,
    onLayout,
    onSelectModule,
    onHoverModule,
  })
  propsRef.current = {
    layoutMode,
    activeModuleId,
    hoveredModuleId,
    bridgedBranchIds: bridgedBranchIds ?? [],
    resonancePhase,
    drawerWidth,
    showNebula,
    onLayout,
    onSelectModule,
    onHoverModule,
  }

  const introStartRef = useRef<number>(performance.now())
  useEffect(() => {
    introStartRef.current = performance.now()
  }, [introKey])

  const completionPulseStartRef = useRef<number>(0)
  useEffect(() => {
    if (completionPulseKey > 0) {
      completionPulseStartRef.current = performance.now()
    }
  }, [completionPulseKey])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const getSize = () => {
      const host = canvas.parentElement
      const w = Math.max(1, host?.clientWidth || window.innerWidth)
      const h = Math.max(1, host?.clientHeight || window.innerHeight)
      return { w, h }
    }
    const initSize = getSize()

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' })
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.75)
    renderer.setPixelRatio(pixelRatio)
    renderer.setSize(initSize.w, initSize.h, false)
    renderer.setClearColor(BG, 1)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.02

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(BG)
    scene.fog = new THREE.FogExp2(0x0a090b, 0.00045)
    const camera = new THREE.PerspectiveCamera(FOV, initSize.w / initSize.h, 1, 5000)
    camera.position.set(0, 0, CAMERA_Z)
    camera.lookAt(0, 0, 0)

    /* ---------- Core ---------- */
    const core = createCore(CORE_RADIUS)
    scene.add(core.group)

    /* ---------- Brains (3D point cloud, 3/4 view facing core) ---------- */
    interface BrainSlot {
      id: string
      handle: BrainHandle
      pos: THREE.Vector3
      scale: number
      phase: number
    }
    const brains: BrainSlot[] = nodes.map((node, index) => {
      const palette = PALETTES[node.id] ?? (node.color ? { line: '#dcdce6', fibre: node.color } : SLOT_PALETTES[index % SLOT_PALETTES.length]!) ?? FALLBACK
      const ovSlot = getOverviewSlot(node.id, index, nodes.length)
      const facing: 1 | -1 = ovSlot.mx < 0.505 ? 1 : -1
      const handle = createBrain(palette, 1000 + index * 97, BRAIN_BASE_SCALE, facing)
      handle.hitMesh.userData.moduleId = node.id
      scene.add(handle.group)
      return {
        id: node.id,
        handle,
        pos: new THREE.Vector3(0, 0, 0),
        scale: 0.01,
        phase: index * 1.37,
      }
    })

    /* ---------- Pre-allocated Live Axons + Tight Sub-strands ---------- */
    interface AxonBundle {
      mainLine: THREE.Line
      mainPos: Float32Array
      mainMat: THREE.LineBasicMaterial
      subLines: { line: THREE.Line; pos: Float32Array; mat: THREE.LineBasicMaterial }[]
      curve: THREE.CubicBezierCurve3
    }
    const axons: AxonBundle[] = nodes.map((node, index) => {
      const palette = PALETTES[node.id] ?? (node.color ? { line: '#dcdce6', fibre: node.color } : SLOT_PALETTES[index % SLOT_PALETTES.length]!) ?? FALLBACK
      const colour = new THREE.Color(palette.fibre).multiplyScalar(1.35)

      const mainPos = new Float32Array((AXON_SEGMENTS + 1) * 3)
      const mainGeo = new THREE.BufferGeometry()
      mainGeo.setAttribute('position', new THREE.BufferAttribute(mainPos, 3))
      const mainMat = new THREE.LineBasicMaterial({
        color: colour,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
      const mainLine = new THREE.Line(mainGeo, mainMat)
      scene.add(mainLine)

      const subLines = [-1, 1].map(() => {
        const pos = new Float32Array((AXON_SEGMENTS + 1) * 3)
        const geo = new THREE.BufferGeometry()
        geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
        const mat = new THREE.LineBasicMaterial({
          color: new THREE.Color(palette.fibre),
          transparent: true,
          opacity: 0.18,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
        const line = new THREE.Line(geo, mat)
        scene.add(line)
        return { line, pos, mat }
      })

      return {
        mainLine,
        mainPos,
        mainMat,
        subLines,
        curve: new THREE.CubicBezierCurve3(
          new THREE.Vector3(),
          new THREE.Vector3(),
          new THREE.Vector3(),
          new THREE.Vector3(),
        ),
      }
    })

    /* ---------- Travelling Soft-Point Sparks along Axons (independent speed & phase) ---------- */
    const SPARKS_PER = 11
    const sparkCount = Math.max(1, nodes.length) * SPARKS_PER
    const sparks = createSoftPoints(sparkCount, pixelRatio)
    const sparkMeta: { speed: number; pos: number }[] = []
    const white = new THREE.Color('#ffffff')
    let spSeed = 3131
    const spRand = () => {
      spSeed = (spSeed * 1664525 + 1013904223) >>> 0
      return spSeed / 4294967296
    }
    nodes.forEach((node, index) => {
      const palette = PALETTES[node.id] ?? FALLBACK
      const c = new THREE.Color(palette.fibre).lerp(white, 0.4).multiplyScalar(1.25)
      for (let k = 0; k < SPARKS_PER; k++) {
        const i = index * SPARKS_PER + k
        sparks.colors[i * 3] = c.r
        sparks.colors[i * 3 + 1] = c.g
        sparks.colors[i * 3 + 2] = c.b
        sparks.sizes[i] = 3.8 + spRand() * 2.6
        sparks.alphas[i] = 0
        sparkMeta.push({
          speed: 0.08 + spRand() * 0.14,
          pos: (k / SPARKS_PER + spRand() * 0.18) % 1,
        })
      }
    })
    scene.add(sparks.points)

    /* ---------- Core Completion Ripple Ring (subtle pulse when DeepSeek finishes) ---------- */
    const ringPts: THREE.Vector3[] = []
    const RING_SEGS = 72
    for (let s = 0; s < RING_SEGS; s++) {
      const a = (s / RING_SEGS) * Math.PI * 2
      ringPts.push(new THREE.Vector3(Math.cos(a) * CORE_RADIUS, Math.sin(a) * CORE_RADIUS, 0))
    }
    const completionRingGeo = new THREE.BufferGeometry().setFromPoints(ringPts)
    const completionRingMat = new THREE.LineBasicMaterial({
      color: '#e9ddff',
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const completionRing = new THREE.LineLoop(completionRingGeo, completionRingMat)
    completionRing.visible = false
    scene.add(completionRing)

    /* ---------- Full-Viewport Multi-Tone Cosmic Starfield ---------- */
    const dustCount = 760
    const dust = createSoftPoints(dustCount, pixelRatio)
    let seed = 4242
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0
      return seed / 4294967296
    }
    const starTints = ['#cfd6ea', '#9bc2f0', '#b8a8ec', '#9bd6c8', '#e5cfa8'].map(hex => new THREE.Color(hex))
    for (let i = 0; i < dustCount; i++) {
      const rx = (rand() - 0.5) * 2 * 1060
      const ry = (rand() - 0.5) * 2 * 560
      const rz = -120 - rand() * 580
      const radialFalloff = 0.52 + 0.48 * Math.max(0, 1 - Math.hypot(rx / 1180, ry / 640))
      const tint = starTints[i % starTints.length]!
      dust.positions[i * 3] = rx
      dust.positions[i * 3 + 1] = ry
      dust.positions[i * 3 + 2] = rz
      dust.colors[i * 3] = tint.r
      dust.colors[i * 3 + 1] = tint.g
      dust.colors[i * 3 + 2] = tint.b
      dust.sizes[i] = 1.0 + rand() * 1.9
      dust.alphas[i] = (0.24 + rand() * 0.34) * radialFalloff
    }
    dust.material.uniforms.uOpacity!.value = 0.55
    scene.add(dust.points)

    /* ---------- Volumetric Right-Side Organic Neural Nebula Echo ---------- */
    const bgNebula = createBackgroundNebula(195)
    scene.add(bgNebula.group)

    /* ---------- Post-Processing Composer ---------- */
    const composer = new EffectComposer(renderer)
    composer.addPass(new RenderPass(scene, camera))
    const bloom = new UnrealBloomPass(
      new THREE.Vector2(initSize.w, initSize.h),
      0.65,
      0.65,
      0.68,
    )
    composer.addPass(bloom)
    composer.addPass(new OutputPass())
    const vignettePass = new ShaderPass(POST_VIGNETTE_GRAIN_SHADER)
    composer.addPass(vignettePass)

    /* ---------- Pointer Parallax & Raycaster ---------- */
    const pointerNdc = new THREE.Vector2(0, 0)
    const parallaxTarget = new THREE.Vector2(0, 0)
    const parallaxCur = new THREE.Vector2(0, 0)
    const reducedMotion = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const parallaxGain = reducedMotion ? 0.35 : 1
    const raycaster = new THREE.Raycaster()
    const hitTargets = brains.map(b => b.handle.hitMesh)

    const setPointerFromClient = (clientX: number, clientY: number): boolean => {
      const rect = canvas.getBoundingClientRect()
      if (rect.width <= 0 || rect.height <= 0) return false
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1
      return true
    }

    const updatePointer = (clientX: number, clientY: number) => {
      if (!setPointerFromClient(clientX, clientY)) return
      if (propsRef.current.layoutMode === 'graph') {
        propsRef.current.onHoverModule(null)
        return
      }
      raycaster.setFromCamera(pointerNdc, camera)
      const hits = raycaster.intersectObjects(hitTargets, false)
      const hitId = (hits[0]?.object.userData.moduleId as string | undefined) ?? null
      propsRef.current.onHoverModule(hitId)
      canvas.style.cursor = hitId ? 'pointer' : 'default'
    }

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY)
    }

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 || propsRef.current.layoutMode === 'graph') return
      if (!setPointerFromClient(e.clientX, e.clientY)) return
      raycaster.setFromCamera(pointerNdc, camera)
      const hits = raycaster.intersectObjects(hitTargets, false)
      const hitId = hits[0]?.object.userData.moduleId as string | undefined
      if (hitId) propsRef.current.onSelectModule(hitId)
    }

    const onWindowPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      if (rect.width <= 0 || rect.height <= 0) return
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1
      parallaxTarget.set(THREE.MathUtils.clamp(nx, -1, 1), THREE.MathUtils.clamp(ny, -1, 1))
    }
    const onWindowPointerLeave = () => parallaxTarget.set(0, 0)

    canvas.addEventListener('pointermove', onPointerMove)
    canvas.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onWindowPointerMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onWindowPointerLeave)
    window.addEventListener('blur', onWindowPointerLeave)

    const onResize = () => {
      const { w: width, h: height } = getSize()
      renderer.setSize(width, height, false)
      composer.setSize(width, height)
      bloom.setSize(width, height)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    }
    window.addEventListener('resize', onResize)
    const resizeObserver = typeof ResizeObserver !== 'undefined' && canvas.parentElement
      ? new ResizeObserver(onResize)
      : null
    if (resizeObserver && canvas.parentElement) resizeObserver.observe(canvas.parentElement)

    /* ---------- Morph State & Layout Targets ---------- */
    const corePos = new THREE.Vector3(0, 0, 0)
    let coreScale = 1
    let modeFactor = 0
    let graphFade = 1
    let resonanceLevel = 0
    const lastAnchors: SceneAnchor[] = []

    const updateAxon = (index: number, from: THREE.Vector3, to: THREE.Vector3, dirSign: number, modeBlend: number, time: number) => {
      const axon = axons[index]
      if (!axon) return
      const delta = to.clone().sub(from)
      const dist = Math.max(1, delta.length())
      const dir = delta.clone().divideScalar(dist)
      const perp = new THREE.Vector3(-dir.y, dir.x, 0).normalize()
      const bow = (34 + (index % 2) * 14) * dirSign
      const organic = noise3D(time * 0.11, index * 2.7, 0) * 20

      // Long, continuously deforming arcs keep both ends attached while the body floats.
      const c1Ov = from.clone().lerp(to, 0.33).addScaledVector(perp, bow + organic)
      const c2Ov = from.clone().lerp(to, 0.66).addScaledVector(perp, bow * 0.72 - organic * 0.55)
      const c1Exp = new THREE.Vector3(from.x + dist * 0.45, from.y + delta.y * 0.14, 0)
      const c2Exp = new THREE.Vector3(to.x - dist * 0.35, to.y, 0)

      const c1 = c1Ov.lerp(c1Exp, modeBlend)
      const c2 = c2Ov.lerp(c2Exp, modeBlend)

      axon.curve.v0.copy(from)
      axon.curve.v1.copy(c1)
      axon.curve.v2.copy(c2)
      axon.curve.v3.copy(to)

      for (let s = 0; s <= AXON_SEGMENTS; s++) {
        const t = s / AXON_SEGMENTS
        const pt = axon.curve.getPoint(t)
        const envelope = Math.sin(Math.PI * t)
        const flutter = noise3D(time * 0.24 + index * 5.1, t * 2.4, 4.2) * 4.2 * envelope
        pt.addScaledVector(perp, flutter)
        pt.z += noise3D(t * 2.0, time * 0.18 + index, 8.3) * 8 * envelope
        axon.mainPos[s * 3] = pt.x
        axon.mainPos[s * 3 + 1] = pt.y
        axon.mainPos[s * 3 + 2] = pt.z
      }
      ;(axon.mainLine.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true

      axon.subLines.forEach((sub, sIdx) => {
        const sign = sIdx === 0 ? -1 : 1
        const subOffset = THREE.MathUtils.lerp(2, 5, modeBlend)
        const subCurve = new THREE.CubicBezierCurve3(
          from,
          c1.clone().add(new THREE.Vector3(0, sign * subOffset, sign * 2)),
          c2.clone().add(new THREE.Vector3(0, -sign * subOffset, sign * 2)),
          to,
        )
        for (let s = 0; s <= AXON_SEGMENTS; s++) {
          const pt = subCurve.getPoint(s / AXON_SEGMENTS)
          sub.pos[s * 3] = pt.x
          sub.pos[s * 3 + 1] = pt.y
          sub.pos[s * 3 + 2] = pt.z
        }
        ;(sub.line.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true
      })
    }

    /* ---------- Frame Loop ---------- */
    let raf = 0
    let running = true
    let last = performance.now()
    const start = last

    const frame = (now: number) => {
      if (!running) return
      raf = requestAnimationFrame(frame)
      const dt = THREE.MathUtils.clamp((now - last) / 1000, 0.001, 0.15)
      last = now
      const time = (now - start) / 1000
      const introProgress = THREE.MathUtils.clamp((now - introStartRef.current) / 2200, 0, 1)

      const {
        layoutMode: mode,
        activeModuleId: activeId,
        hoveredModuleId: hoverId,
        resonancePhase: rPhase,
        drawerWidth: dWidth,
        showNebula: nebulaVisible,
      } = propsRef.current

      const targetResonance = rPhase === 'thinking' ? 1 : (rPhase === 'streaming' ? 0.72 : 0)
      const dampRes = 1 - Math.exp(-dt * 4.2)
      resonanceLevel += (targetResonance - resonanceLevel) * dampRes

      const compElapsed = completionPulseStartRef.current > 0
        ? (now - completionPulseStartRef.current) / 1150
        : 2
      const compT = THREE.MathUtils.clamp(compElapsed, 0, 1)
      const completionPulse = compT < 1 ? 1 - compT : 0

      const { w, h } = getSize()
      const freeW = Math.max(520, w - dWidth)

      const targetModeFactor = mode === 'expanded' ? 1 : 0
      const targetGraphFade = mode === 'graph' ? 0.14 : 1
      // Multi-tier staggered inertia: core moves first (2.5), brains follow (~3.5), camera lags (1.75)
      const dampCam = 1 - Math.exp(-dt * 1.75)
      const dampCore = 1 - Math.exp(-dt * 2.5)
      const dampMode = 1 - Math.exp(-dt * 3.0)
      modeFactor += (targetModeFactor - modeFactor) * dampMode
      graphFade += (targetGraphFade - graphFade) * dampMode

      // Camera intro pull-back (560 -> 900) + ultra-slow organic drift + global smoothed pointer parallax
      parallaxCur.lerp(parallaxTarget, 1 - Math.exp(-dt * 3.2))
      const driftX = noise3D(0, time * 0.04, 0) * 14 * (1 - modeFactor)
      const driftY = noise3D(0, 0, time * 0.04) * 9 * (1 - modeFactor)
      const driftZ = CAMERA_Z + noise3D(time * 0.05, 0, 0) * 24 * (1 - modeFactor)
      const introCamZ = mode === 'overview' && introProgress < 1
        ? THREE.MathUtils.lerp(560, driftZ, 1 - Math.pow(1 - introProgress, 3))
        : driftZ
      const camParallax = (1 - modeFactor) * (mode === 'graph' ? 0 : 1) * parallaxGain
      const targetCamX = driftX + parallaxCur.x * 78 * camParallax
      const targetCamY = driftY + parallaxCur.y * 46 * camParallax
      camera.position.x += (targetCamX - camera.position.x) * dampCam
      camera.position.y += (targetCamY - camera.position.y) * dampCam
      camera.position.z += (introCamZ - camera.position.z) * (introProgress < 1 ? (1 - Math.exp(-dt * 5.2)) : dampCam)
      camera.lookAt(0, 0, 0)

      // Core target position & scale
      const overviewCoreScreenX = freeW * 0.505
      const overviewCoreScreenY = h * 0.47
      const expandedCoreScreenX = Math.max(46, Math.min(76, w * 0.042))
      const expandedCoreScreenY = h * 0.50

      const targetCoreScreenX = THREE.MathUtils.lerp(overviewCoreScreenX, expandedCoreScreenX, modeFactor)
      const targetCoreScreenY = THREE.MathUtils.lerp(overviewCoreScreenY, expandedCoreScreenY, modeFactor)
      const targetCoreWorld = screenToWorld(targetCoreScreenX, targetCoreScreenY, w, h)
      const targetCoreScale = THREE.MathUtils.lerp(1.0, 0.42, modeFactor) * (mode === 'graph' ? 0.35 : 1)

      corePos.lerp(targetCoreWorld, dampCore)
      coreScale += (targetCoreScale - coreScale) * dampCore
      const resScale = 1 + resonanceLevel * (0.045 + Math.sin(time * 4.4) * 0.032) + completionPulse * 0.06
      core.group.position.copy(corePos)
      core.group.rotation.x = -parallaxCur.y * 0.12 * camParallax
      core.group.rotation.y += dt * resonanceLevel * 0.52
      core.group.scale.setScalar(coreScale * resScale)
      core.tick(time, introProgress, modeFactor, nebulaVisible && mode !== 'graph')

      bloom.strength = 0.65 + resonanceLevel * 0.34 + completionPulse * 0.28
      if (completionPulse > 0.005) {
        completionRing.visible = true
        const ringScale = coreScale * (0.95 + (1 - Math.pow(1 - compT, 3)) * 2.15)
        completionRing.position.copy(corePos)
        completionRing.scale.setScalar(ringScale)
        completionRingMat.opacity = Math.pow(completionPulse, 1.35) * 0.72 * graphFade
      } else {
        completionRing.visible = false
      }

      // Brains target positions & scales
      const brainEject = THREE.MathUtils.clamp((introProgress - 0.32) / 0.55, 0, 1)
      const ejectEase = 1 - Math.pow(1 - brainEject, 3)

      const nextAnchors: SceneAnchor[] = []
      const bridgedSet = new Set(propsRef.current.bridgedBranchIds)
      brains.forEach((slot, index) => {
        const ovSlot = getOverviewSlot(slot.id, index, brains.length)
        const ovScreenX = freeW * ovSlot.mx
        const ovScreenY = h * ovSlot.my

        const expIdx = EXPANDED_ORDER.indexOf(slot.id)
        const expRank = expIdx >= 0 ? expIdx : index
        const expNorm = brains.length > 1 ? expRank / (brains.length - 1) : 0.5
        const arcBulge = Math.sin(expNorm * Math.PI) * 12
        const expScreenX = Math.max(122, Math.min(182, w * 0.102)) + arcBulge
        const expScreenY = brains.length > 6
          ? h * (0.145 + expNorm * 0.71)
          : brains.length > 5
            ? h * (0.165 + expNorm * 0.67)
            : h * (0.24 + expNorm * 0.53)

        const targetScreenX = THREE.MathUtils.lerp(ovScreenX, expScreenX, modeFactor)
        const targetScreenY = THREE.MathUtils.lerp(ovScreenY, expScreenY, modeFactor)
        const fullTargetWorld = screenToWorld(targetScreenX, targetScreenY, w, h)

        const introWorld = corePos.clone().lerp(fullTargetWorld, ejectEase)
        const expandedScale = brains.length > 6 ? 0.28 : brains.length > 5 ? 0.31 : 0.38
        const overviewScale = brains.length > 6 ? 0.88 : 1.0
        const targetScale = THREE.MathUtils.lerp(overviewScale, expandedScale, modeFactor) * (0.15 + 0.85 * ejectEase) * (mode === 'graph' ? 0.3 : 1)

        const dampBrain = 1 - Math.exp(-dt * (3.3 + index * 0.15))
        slot.pos.lerp(introWorld, dampBrain)
        slot.scale += (targetScale - slot.scale) * dampBrain

        // Desynchronized organic noise float per brain
        const freq = 0.16 + index * 0.037
        const seedOff = index * 11.7
        const floatAmp = 3.2 - modeFactor * 1.6
        slot.handle.group.position.copy(slot.pos)
        slot.handle.group.position.x += noise3D(time * freq + seedOff, 1.3, 0) * floatAmp * 0.55
        slot.handle.group.position.y += noise3D(0, time * freq + seedOff, 2.7) * floatAmp
        slot.handle.group.rotation.y = slot.handle.baseRotY + noise3D(time * freq * 0.7, seedOff, 4.1) * 0.10
        slot.handle.group.rotation.z = noise3D(4.9, time * freq * 0.6, seedOff) * 0.045
        slot.handle.group.scale.setScalar(BRAIN_BASE_SCALE * slot.scale)

        const isActive = activeId === slot.id
        const isHovered = hoverId === slot.id
        const isBridged = bridgedSet.has(slot.id)
        const bridgePulseBoost = isBridged && resonanceLevel > 0.01
          ? resonanceLevel * (0.28 + Math.sin(time * 5.2 + index) * 0.14)
          : 0
        const highlightLevel = (mode === 'graph'
          ? 0.08
          : mode === 'expanded'
            ? (isActive ? 1.25 : isBridged ? 0.98 : isHovered ? 0.90 : 0.28)
            : (isHovered ? 1.20 : isBridged ? 1.15 : 0.62)) + bridgePulseBoost
        slot.handle.setHighlight(highlightLevel)
        slot.handle.tick(time)

        const to = slot.handle.group.position.clone()
        const dir = to.clone().sub(corePos)
        const dist = dir.length()
        const from = dist > 1
          ? corePos.clone().addScaledVector(dir.normalize(), CORE_RADIUS * coreScale * 0.92)
          : corePos.clone()
        updateAxon(index, from, to, index % 2 === 0 ? 1 : -1, modeFactor, time)

        const axon = axons[index]
        if (axon) {
          const baseAxonStrength = mode === 'graph'
            ? 0.04
            : mode === 'expanded'
              ? (isActive ? 0.88 : isBridged ? 0.72 : isHovered ? 0.55 : 0.10)
              : (isHovered ? 0.92 : isBridged ? 0.90 : 0.68) * ejectEase
          const axonStrength = Math.min(1, baseAxonStrength * (1 + bridgePulseBoost))
          axon.mainMat.opacity = axonStrength
          const subStrength = (mode === 'expanded'
            ? axonStrength * 0.22
            : (isHovered || isBridged ? 0.32 : 0.18) * ejectEase * (mode === 'graph' ? 0.1 : 1)) * (1 + bridgePulseBoost * 0.6)
          axon.subLines.forEach(s => { s.mat.opacity = Math.min(0.65, subStrength) })
        }

        const projected = worldToScreen(slot.handle.group.position, camera, w, h)
        nextAnchors.push({ id: slot.id, x: projected.x, y: projected.y, scale: slot.scale })
      })

      // Update travelling soft-point sparks with natural fade-in/fade-out at core & brain
      const spPos = sparks.points.geometry.attributes.position as THREE.BufferAttribute
      const spAlpha = sparks.points.geometry.attributes.aAlpha as THREE.BufferAttribute
      axons.forEach((axon, index) => {
        const nodeId = nodes[index]?.id
        const isActive = activeId === nodeId
        const isBridged = nodeId ? bridgedSet.has(nodeId) : false
        let speedMul = (mode === 'expanded' && isActive) || isBridged ? 1.8 : 1.0
        let sparkDir = 1
        if (rPhase === 'thinking' && isBridged) {
          sparkDir = -1
          speedMul = 3.4
        } else if (rPhase === 'streaming' && (isBridged || isActive)) {
          sparkDir = 1
          speedMul = 2.4
        }
        const alphaBoost = isBridged && rPhase !== 'idle' ? 1.2 : 1.0
        for (let k = 0; k < SPARKS_PER; k++) {
          const i = index * SPARKS_PER + k
          const m = sparkMeta[i]!
          m.pos = (m.pos + dt * m.speed * speedMul * sparkDir + 10) % 1
          const p = axon.curve.getPoint(m.pos)
          spPos.setXYZ(i, p.x, p.y, p.z)
          spAlpha.setX(i, Math.min(1, Math.pow(Math.sin(Math.PI * m.pos), 1.35) * alphaBoost))
        }
      })
      spPos.needsUpdate = true
      spAlpha.needsUpdate = true
      sparks.material.uniforms.uOpacity!.value = (0.88 + resonanceLevel * 0.18) * ejectEase * graphFade

      const layerGain = (mode === 'graph' ? 0 : 1) * parallaxGain
      dust.points.position.x = -parallaxCur.x * 52 * layerGain
      dust.points.position.y = -parallaxCur.y * 30 * layerGain
      dust.points.rotation.y += dt * 0.01
      dust.material.uniforms.uOpacity!.value = (0.55 + modeFactor * 0.12) * graphFade

      const nebScreenX = w * 0.66
      const nebScreenY = h * 0.56
      const nebWorld = screenToWorld(nebScreenX, nebScreenY, w, h)
      bgNebula.group.position.set(
        nebWorld.x - parallaxCur.x * 30 * layerGain,
        nebWorld.y - parallaxCur.y * 18 * layerGain,
        -240,
      )
      bgNebula.group.rotation.x = -parallaxCur.y * 0.10 * layerGain
      bgNebula.group.rotation.y = parallaxCur.x * 0.14 * layerGain
      // Wider horizontal reach fills the empty edges of the expanded view.
      bgNebula.group.scale.set(1.52, 1.14, 1.08)
      const drawerFade = dWidth > 80 ? 0.34 : 1.0
      const nebVis = modeFactor * drawerFade * graphFade * (nebulaVisible ? 1 : 0)
      bgNebula.tick(time, nebVis, resonanceLevel)

      let changed = nextAnchors.length !== lastAnchors.length
      if (!changed) {
        for (let i = 0; i < nextAnchors.length; i++) {
          const a = nextAnchors[i]!
          const b = lastAnchors[i]!
          if (Math.abs(a.x - b.x) >= 0.5 || Math.abs(a.y - b.y) >= 0.5 || Math.abs(a.scale - b.scale) >= 0.01) {
            changed = true
            break
          }
        }
      }
      if (changed) {
        lastAnchors.length = 0
        lastAnchors.push(...nextAnchors)
        propsRef.current.onLayout(nextAnchors)
      }

      vignettePass.uniforms.uTime!.value = time
      vignettePass.uniforms.uModeFactor!.value = modeFactor
      composer.render()
    }
    raf = requestAnimationFrame(frame)

    const onVisibility = () => {
      if (document.hidden) {
        running = false
        cancelAnimationFrame(raf)
      } else if (!running) {
        running = true
        last = performance.now()
        raf = requestAnimationFrame(frame)
      }
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onWindowPointerMove)
      document.documentElement.removeEventListener('pointerleave', onWindowPointerLeave)
      window.removeEventListener('blur', onWindowPointerLeave)
      window.removeEventListener('resize', onResize)
      resizeObserver?.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      composer.dispose()
      renderer.dispose()
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh
        if (mesh.geometry) mesh.geometry.dispose()
        const mat = (mesh as unknown as { material?: THREE.Material | THREE.Material[] }).material
        const disposeMat = (m: THREE.Material) => {
          const map = (m as unknown as { map?: THREE.Texture | null }).map
          if (map) map.dispose()
          m.dispose()
        }
        if (Array.isArray(mat)) mat.forEach(disposeMat)
        else if (mat) disposeMat(mat)
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rosterKey])

  return <canvas className="scene" ref={canvasRef} />
}
