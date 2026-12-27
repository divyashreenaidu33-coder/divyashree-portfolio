/**
 * Shared point shader for the neural scenes.
 *
 * The cursor "gravity well" is evaluated per-vertex on the GPU: bending
 * positions and brightening nodes near the pointer costs nothing on the CPU,
 * which is what lets the field stay at a few thousand nodes.
 */
export const pointVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uPointer;
  uniform float uPointerStrength;
  uniform float uRadius;
  uniform float uSizeScale;

  attribute float aScale;
  attribute float aPhase;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 pos = position;

    vec2 toPointer = uPointer - pos.xy;
    float dist = length(toPointer);
    float pull = smoothstep(uRadius, 0.0, dist) * uPointerStrength;

    // Guard against normalising a zero-length vector when the pointer sits
    // exactly on a node.
    vec2 dir = dist > 0.0001 ? toPointer / dist : vec2(0.0);
    pos.xy += dir * pull * 0.9;
    pos.z += pull * 0.6;

    // Gentle breathing so nothing ever looks frozen.
    pos.y += sin(uTime * 0.55 + aPhase) * 0.08;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float depth = -mvPosition.z;

    // 110 keeps a mid-field node around 8 CSS pixels at the default camera
    // distance; anything smaller disappears against the background entirely.
    gl_PointSize = aScale * uSizeScale * uPixelRatio * (110.0 / max(depth, 1.0));
    gl_PointSize *= 1.0 + pull * 2.4;

    // Fade nodes as they recede so the field has real depth.
    float twinkle = 0.78 + 0.22 * sin(uTime * 0.8 + aPhase);
    vAlpha = smoothstep(52.0, 6.0, depth) * twinkle * (0.72 + 0.28 * pull);
    vColor = mix(aColor, vec3(1.0), pull * 0.65);

    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const pointFragmentShader = /* glsl */ `
  precision mediump float;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;

    // A tight core plus a wide, shallow halo reads as a real point light
    // rather than a flat disc.
    float falloff = 1.0 - d * 2.0;
    float core = pow(falloff, 2.6);
    float halo = pow(falloff, 0.85) * 0.28;

    gl_FragColor = vec4(vColor, clamp((core + halo) * vAlpha, 0.0, 1.0));
  }
`;
