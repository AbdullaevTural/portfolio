/** Shaders for the golden lightform filament and the code stream flowing along it. */

const hashGlsl = /* glsl */ `
float hash(float n) { return fract(sin(n) * 43758.5453123); }
`

const packetGlsl = /* glsl */ `
float energyPacket(float along, float time) {
  return pow(max(sin(along * 0.9 - time * 1.4), 0.0), 18.0)
    + 0.6 * pow(max(sin(along * 0.37 + time * 0.6 + 1.3), 0.0), 30.0);
}
`

/** Samples the arc-length baked spline: u in 0..1 → exact point and unit tangent. */
const pathGlsl = /* glsl */ `
uniform sampler2D uPathPos;
uniform sampler2D uPathTan;
uniform float uPathCount;
uniform float uPathWidth;

vec4 pathTexel(sampler2D tex, float index) {
  int i = int(index);
  int w = int(uPathWidth);
  return texelFetch(tex, ivec2(i - (i / w) * w, i / w), 0);
}

void samplePath(float u, out vec3 pos, out vec3 tangent) {
  float f = clamp(u, 0.0, 1.0) * (uPathCount - 1.0);
  float i0 = floor(f);
  float i1 = min(i0 + 1.0, uPathCount - 1.0);
  float w = f - i0;
  pos = mix(pathTexel(uPathPos, i0).xyz, pathTexel(uPathPos, i1).xyz, w);
  tangent = normalize(mix(pathTexel(uPathTan, i0).xyz, pathTexel(uPathTan, i1).xyz, w));
}

// Fade out at both ends of the path so wrap-around is never visible
float pathEndFade(float u) {
  return smoothstep(0.0, 0.004, u) * (1.0 - smoothstep(0.996, 1.0, u));
}
`

export const ribbonVertexShader = /* glsl */ `
varying float vAlong;
varying vec3 vNormalW;
varying vec3 vViewDir;

void main() {
  // TubeGeometry: uv.x runs along the path (0..1)
  vAlong = uv.x;

  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vNormalW = normalize(mat3(modelMatrix) * normal);
  vViewDir = normalize(cameraPosition - worldPos.xyz);

  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`

/** Hair-thin core: faint, slightly brighter at the silhouette, with slow energy packets. */
export const ribbonFragmentShader = /* glsl */ `
uniform vec3 uGold;
uniform vec3 uHighlight;
uniform float uIntensity;
uniform float uTime;
uniform float uLength;

varying float vAlong;
varying vec3 vNormalW;
varying vec3 vViewDir;

${packetGlsl}

void main() {
  float facing = max(dot(normalize(vNormalW), normalize(vViewDir)), 0.0);
  float fresnel = pow(1.0 - facing, 2.0);
  float packet = energyPacket(vAlong * uLength, uTime);

  vec3 color = mix(uGold, uHighlight, 0.25 * facing + 0.4 * packet);
  float alpha = (0.22 + 0.08 * fresnel + 0.22 * packet) * uIntensity;
  if (alpha < 0.005) discard;
  gl_FragColor = vec4(color, alpha);
}
`

export const hairlineVertexShader = /* glsl */ `
attribute float aAlong;
varying float vAlong;

void main() {
  vAlong = aAlong;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

/** One-pixel line under the core so the fiber stays continuous without MSAA. */
export const hairlineFragmentShader = /* glsl */ `
uniform vec3 uGold;
uniform float uIntensity;
uniform float uTime;
uniform float uLength;
varying float vAlong;

${packetGlsl}

void main() {
  float packet = energyPacket(vAlong * uLength, uTime);
  gl_FragColor = vec4(uGold, (0.14 + 0.16 * packet) * uIntensity);
}
`

export const glyphVertexShader = /* glsl */ `
attribute vec4 aTiming; // seed, speed (world units/s), fade cycle, phase
attribute vec4 aShape;  // glyph, mode (0 stream, 1 fragment, 2 single), css px size, depth

uniform float uFlow;
uniform float uTime;
uniform float uLength;
uniform float uPixelRatio;
uniform float uCamZ;
uniform float uIntensity;
uniform float uActivity;

varying float vAlpha;
varying float vGlyph;
varying float vTone;
varying float vRot;

${hashGlsl}
${pathGlsl}

void main() {
  float u0 = position.x;
  float behind = position.y;
  float radial = position.z;
  float seed = aTiming.x;
  float speed = aTiming.y;
  float glyph = aShape.x;
  float mode = aShape.y;
  float size = aShape.z;

  // Travel along the spline: u = fract(u0 + speed * t), each glyph trailing its group head
  float u = fract(u0 + (speed * uFlow - behind) / uLength);
  vec3 pos;
  vec3 tangent;
  samplePath(u, pos, tangent);
  vec2 t2 = normalize(tangent.xy + vec2(1e-5, 0.0));
  vec2 n2 = vec2(-t2.y, t2.x);

  float cycle = uFlow / aTiming.z + aTiming.w;
  float age = fract(cycle);
  float gen = floor(cycle);

  // Subtle orbit around the tangent plus rare, smooth detachment that returns to the fiber
  float theta = uTime * (0.5 + seed * 0.7) + seed * 6.2831;
  float orbit = 0.006 * sin(theta);
  float detach = step(0.86, hash(seed * 3.7 + gen)) * pow(sin(age * 3.14159), 2.0) * 0.035
    * (hash(seed * 9.1 + gen) < 0.5 ? -1.0 : 1.0);
  vec3 p = pos;
  p.xy += n2 * (radial + orbit + detach);
  p.z += aShape.w + 0.012 * cos(theta);

  float g = glyph;
  if (mode < 0.5) {
    float roll = hash(seed * 41.3 + gen);
    g = glyph < 1.5 ? mod(glyph + floor(roll * 2.0), 2.0) : floor(roll * 64.0);
  } else if (mode > 1.5) {
    g = floor(hash(seed * 17.9 + gen) * 64.0);
  }
  vGlyph = g;

  // Lean with the direction of travel (0 when heading down), never fully sideways
  float heading = atan(t2.x, -t2.y);
  vRot = heading * 0.55 + (hash(seed * 23.1) - 0.5) * 0.4 + 0.06 * sin(uTime * 0.7 + seed * 9.0);

  float tone = hash(seed * 61.7 + gen);
  vTone = tone;
  float fade = smoothstep(0.0, 0.14, age) * (1.0 - smoothstep(0.78, 1.0, age));
  float twinkle = 0.85 + 0.15 * sin(uTime * (1.5 + seed * 2.0) + seed * 30.0);
  float baseAlpha = mix(0.6, 1.0, tone);
  vAlpha = baseAlpha * fade * twinkle * pathEndFade(u) * (0.9 + 0.1 * uActivity) * uIntensity;

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  // 1.42 leaves room for the rotated glyph inside the point sprite
  gl_PointSize = vAlpha < 0.01 ? 0.0 : size * 1.42 * uPixelRatio * (uCamZ / max(-mv.z, 0.5));
}
`

export const glyphFragmentShader = /* glsl */ `
uniform sampler2D uAtlas;
uniform vec3 uGold;
uniform vec3 uDeep;
uniform vec3 uHighlight;

varying float vAlpha;
varying float vGlyph;
varying float vTone;
varying float vRot;

void main() {
  float c = cos(vRot);
  float s = sin(vRot);
  vec2 pc = mat2(c, s, -s, c) * (gl_PointCoord - 0.5) * 1.42 + 0.5;
  if (pc.x < 0.0 || pc.x > 1.0 || pc.y < 0.0 || pc.y > 1.0) discard;

  float g = floor(vGlyph + 0.5);
  vec2 cell = vec2(mod(g, 8.0), floor(g / 8.0));
  vec2 uv = vec2((cell.x + pc.x) / 8.0, 1.0 - (cell.y + pc.y) / 8.0);
  float a = texture2D(uAtlas, uv).a * vAlpha;
  if (a < 0.02) discard;

  vec3 color = mix(uDeep, uGold, smoothstep(0.0, 0.4, vTone));
  color = mix(color, uHighlight, smoothstep(0.85, 1.0, vTone) * 0.7);
  gl_FragColor = vec4(color, min(a * 1.25, 1.0));
}
`

export const sparksVertexShader = /* glsl */ `
attribute float aSeed;
uniform float uFlow;
uniform float uTime;
uniform float uLength;
uniform float uSize;
uniform float uPixelRatio;
uniform float uCamZ;
varying float vAlpha;

${pathGlsl}

void main() {
  float speed = 0.12 + 0.5 * fract(aSeed * 5.1);
  float u = fract(position.x + speed * uFlow / uLength);
  vec3 pos;
  vec3 tangent;
  samplePath(u, pos, tangent);
  vec2 t2 = normalize(tangent.xy + vec2(1e-5, 0.0));
  vec2 n2 = vec2(-t2.y, t2.x);

  vec3 p = pos;
  p.xy += n2 * (position.y + 0.01 * sin(uTime * 0.9 + aSeed * 40.0));
  p.z += position.z;

  vAlpha = (0.3 + 0.5 * fract(aSeed * 17.13)) * (0.6 + 0.4 * sin(uTime * 2.5 + aSeed * 50.0)) * pathEndFade(u);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * uPixelRatio * (0.6 + vAlpha) * (uCamZ / max(-mv.z, 0.5));
}
`

export const sparksFragmentShader = /* glsl */ `
uniform vec3 uColor;
varying float vAlpha;

void main() {
  float d = length(gl_PointCoord - vec2(0.5));
  if (d > 0.5) discard;
  float soft = smoothstep(0.5, 0.0, d);
  float alpha = soft * soft * vAlpha * 0.45;
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(uColor, alpha);
}
`
