import * as THREE from 'three'
import { GLSL_SNOISE3 } from './noise'

export interface FilamentStrand {
  points: THREE.Vector3[]
  color: THREE.Color
  alpha?: number
  phase?: number
  speed?: number
  freeTip?: boolean
}

export interface FlowingFilamentsHandle {
  lines: THREE.LineSegments
  material: THREE.ShaderMaterial
  setHighlight: (level: number) => void
  tick: (time: number) => void
}

interface Options {
  noiseAmp?: number
  noiseFreq?: number
  opacity?: number
}

const VERT = /* glsl */ `
attribute vec3 aColor;
attribute float aT;
attribute float aPhase;
attribute float aSpeed;
attribute float aAlpha;
attribute float aMotion;

uniform float uTime;
uniform float uNoiseAmp;
uniform float uNoiseFreq;

varying vec3 vColor;
varying float vT;
varying float vPhase;
varying float vSpeed;
varying float vAlpha;

${GLSL_SNOISE3}

void main() {
  float t = uTime * (0.075 + aSpeed * 0.025);
  vec3 sampleP = position * uNoiseFreq + vec3(aPhase * 1.71, aPhase * 0.93, aPhase * 0.37);
  vec3 drift = vec3(
    snoise(sampleP + vec3(0.0, t, 0.0)),
    snoise(sampleP + vec3(17.3, 5.1, t + 9.2)),
    snoise(sampleP + vec3(3.7, t + 21.9, 11.4))
  );

  vec3 pos = position + drift * uNoiseAmp * aMotion;
  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  float depth = clamp(900.0 / max(500.0, -mv.z), 0.72, 1.08);

  vColor = aColor;
  vT = aT;
  vPhase = aPhase;
  vSpeed = aSpeed;
  vAlpha = aAlpha * depth;
  gl_Position = projectionMatrix * mv;
}
`

const FRAG = /* glsl */ `
uniform float uTime;
uniform float uOpacity;

varying vec3 vColor;
varying float vT;
varying float vPhase;
varying float vSpeed;
varying float vAlpha;

void main() {
  float head = fract(uTime * (0.042 + vSpeed * 0.018) + vPhase);
  float d = vT - head;
  float pulse = exp(-d * d * 105.0);
  float wake = exp(-(d + 0.075) * (d + 0.075) * 70.0) * 0.24;
  float endFade = smoothstep(0.0, 0.09, vT) * (1.0 - smoothstep(0.88, 1.0, vT));
  float alpha = vAlpha * uOpacity * endFade * (0.34 + pulse * 0.66 + wake);
  vec3 color = vColor * (0.68 + pulse * 1.85 + wake * 0.45);
  gl_FragColor = vec4(color, alpha);
}
`

/** Persistent curved strands: the geometry never regenerates; only a continuous
 * noise field bends it, while a small highlight travels along the same curve. */
export function createFlowingFilaments(strands: FilamentStrand[], options: Options = {}): FlowingFilamentsHandle {
  const positions: number[] = []
  const colors: number[] = []
  const ts: number[] = []
  const phases: number[] = []
  const speeds: number[] = []
  const alphas: number[] = []
  const motions: number[] = []

  strands.forEach((strand, strandIndex) => {
    if (strand.points.length < 2) return
    const phase = strand.phase ?? ((strandIndex * 0.61803398875) % 1)
    const speed = strand.speed ?? 1
    const alpha = strand.alpha ?? 0.4

    for (let i = 0; i < strand.points.length - 1; i++) {
      const tA = i / (strand.points.length - 1)
      const tB = (i + 1) / (strand.points.length - 1)
      const a = strand.points[i]!
      const b = strand.points[i + 1]!
      const motionA = strand.freeTip ? Math.pow(tA, 1.35) : Math.pow(Math.sin(Math.PI * tA), 0.72)
      const motionB = strand.freeTip ? Math.pow(tB, 1.35) : Math.pow(Math.sin(Math.PI * tB), 0.72)

      positions.push(a.x, a.y, a.z, b.x, b.y, b.z)
      colors.push(strand.color.r, strand.color.g, strand.color.b, strand.color.r, strand.color.g, strand.color.b)
      ts.push(tA, tB)
      phases.push(phase, phase)
      speeds.push(speed, speed)
      alphas.push(alpha, alpha)
      motions.push(motionA, motionB)
    }
  })

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('aColor', new THREE.Float32BufferAttribute(colors, 3))
  geometry.setAttribute('aT', new THREE.Float32BufferAttribute(ts, 1))
  geometry.setAttribute('aPhase', new THREE.Float32BufferAttribute(phases, 1))
  geometry.setAttribute('aSpeed', new THREE.Float32BufferAttribute(speeds, 1))
  geometry.setAttribute('aAlpha', new THREE.Float32BufferAttribute(alphas, 1))
  geometry.setAttribute('aMotion', new THREE.Float32BufferAttribute(motions, 1))

  const baseOpacity = options.opacity ?? 1
  const material = new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    uniforms: {
      uTime: { value: 0 },
      uNoiseAmp: { value: options.noiseAmp ?? 0.06 },
      uNoiseFreq: { value: options.noiseFreq ?? 1.5 },
      uOpacity: { value: baseOpacity },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })

  const lines = new THREE.LineSegments(geometry, material)
  lines.frustumCulled = false
  let targetHighlight = 1
  let highlight = 1

  return {
    lines,
    material,
    setHighlight(level: number) {
      targetHighlight = THREE.MathUtils.clamp(level, 0.05, 1.5)
    },
    tick(time: number) {
      highlight += (targetHighlight - highlight) * 0.09
      material.uniforms.uTime!.value = time
      material.uniforms.uOpacity!.value = baseOpacity * highlight
    },
  }
}
