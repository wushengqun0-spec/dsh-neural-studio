/**
 * Soft glowing radial point-cloud helper using custom ShaderMaterial.
 * Supports per-particle alpha, phase, GPU 3D simplex noise motion,
 * depth attenuation, and optical DOF bokeh expansion.
 */

import * as THREE from 'three'
import { GLSL_SNOISE3 } from './noise'

const VERT = /* glsl */ `
attribute float aSize;
attribute vec3 aColor;
attribute float aAlpha;
attribute float aPhase;
attribute vec3 aFlowDir;
attribute float aFlowRange;
attribute float aFlowRate;
attribute float aFlowOffset;

varying vec3 vColor;
varying float vAlpha;
varying float vCoc;
varying float vFlowFade;

uniform float uPixelRatio;
uniform float uTime;
uniform float uNoiseAmp;
uniform float uNoiseFreq;
uniform float uFocusDist;
uniform float uDofStrength;
uniform float uDepthFade;
uniform vec3 uFlowAxis;
uniform float uFlowSpeed;

${GLSL_SNOISE3}

void main() {
  vColor = aColor;

  vec3 pos = position;
  if (uNoiseAmp > 0.0001) {
    vec3 sampleP = pos * uNoiseFreq + vec3(aPhase * 1.7, aPhase * 0.9, uTime * 0.22);
    vec3 disp = vec3(
      snoise(sampleP),
      snoise(sampleP + vec3(19.3, 7.1, 13.7)),
      snoise(sampleP + vec3(37.9, 23.4, 5.3))
    );
    pos += disp * uNoiseAmp;
  }

  // Directional advection: each particle rides its own current tangent, wrapping
  // softly at the ends of its travel segment instead of standing still.
  if (uFlowSpeed > 0.00001 && aFlowRange > 0.001) {
    float cyc = fract(uTime * uFlowSpeed * aFlowRate + aFlowOffset);
    pos += aFlowDir * ((cyc - 0.5) * aFlowRange);
    float endFade = smoothstep(0.0, 0.14, cyc) * (1.0 - smoothstep(0.86, 1.0, cyc));
    vFlowFade = endFade;
  } else {
    vFlowFade = 1.0;
  }

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  float dist = max(1.0, -mv.z);

  float depthFactor = 1.0;
  float depthScale = 1.0;
  if (uDepthFade > 0.5) {
    depthFactor = exp(-max(0.0, dist - 780.0) * 0.0018);
    depthScale = clamp(900.0 / dist, 0.55, 1.25);
  }

  float coc = 0.0;
  if (uDofStrength > 0.001) {
    coc = clamp((abs(dist - uFocusDist) - 70.0) / 320.0, 0.0, 1.0) * uDofStrength;
  }
  vCoc = coc;
  vAlpha = aAlpha * depthFactor * vFlowFade / (1.0 + coc * 1.85);

  float ptSize = aSize * depthScale * (1.0 + coc * 1.35);
  gl_PointSize = ptSize * uPixelRatio * (900.0 / dist);
  gl_Position = projectionMatrix * mv;
}
`

const FRAG = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;
varying float vCoc;

uniform float uOpacity;
uniform float uCoreBoost;

void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float core = smoothstep(0.5, 0.0, d);
  float expPow = mix(1.9, 1.15, vCoc);
  float a = pow(core, expPow) * vAlpha * uOpacity;
  gl_FragColor = vec4(vColor * (0.55 + core * uCoreBoost), a);
}
`

export interface SoftPointsHandle {
  points: THREE.Points
  positions: Float32Array
  colors: Float32Array
  sizes: Float32Array
  alphas: Float32Array
  phases: Float32Array
  flowDirs: Float32Array
  flowRanges: Float32Array
  flowRates: Float32Array
  flowOffsets: Float32Array
  material: THREE.ShaderMaterial
}

export function createSoftPoints(
  count: number,
  pixelRatio = Math.min(window.devicePixelRatio || 1, 1.75),
  blending: THREE.Blending = THREE.AdditiveBlending,
): SoftPointsHandle {
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const sizes = new Float32Array(count)
  const alphas = new Float32Array(count)
  const phases = new Float32Array(count)
  const flowDirs = new Float32Array(count * 3)
  const flowRanges = new Float32Array(count)
  const flowRates = new Float32Array(count)
  const flowOffsets = new Float32Array(count)

  alphas.fill(1.0)
  for (let i = 0; i < count; i++) {
    phases[i] = ((i * 2654435761) >>> 0) / 4294967296 * Math.PI * 2
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3))
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1))
  geometry.setAttribute('aAlpha', new THREE.BufferAttribute(alphas, 1))
  geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1))
  geometry.setAttribute('aFlowDir', new THREE.BufferAttribute(flowDirs, 3))
  geometry.setAttribute('aFlowRange', new THREE.BufferAttribute(flowRanges, 1))
  geometry.setAttribute('aFlowRate', new THREE.BufferAttribute(flowRates, 1))
  geometry.setAttribute('aFlowOffset', new THREE.BufferAttribute(flowOffsets, 1))

  const material = new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    uniforms: {
      uOpacity: { value: 1.0 },
      uPixelRatio: { value: pixelRatio },
      uTime: { value: 0.0 },
      uNoiseAmp: { value: 0.0 },
      uNoiseFreq: { value: 0.015 },
      uFocusDist: { value: 900.0 },
      uDofStrength: { value: 1.0 },
      uDepthFade: { value: 1.0 },
      uCoreBoost: { value: 1.35 },
      uFlowAxis: { value: new THREE.Vector3() },
      uFlowSpeed: { value: 0.0 },
    },
    transparent: true,
    depthWrite: false,
    blending,
  })

  const points = new THREE.Points(geometry, material)
  return { points, positions, colors, sizes, alphas, phases, flowDirs, flowRanges, flowRates, flowOffsets, material }
}
