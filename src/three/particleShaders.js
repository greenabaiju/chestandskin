/**
 * Custom GLSL Shaders for Crimson Red & White 3D Anatomical Particle Morphing
 * Clean 2-organ pipeline:
 *   0.0 = 3D Breathing Lungs & Trachea (Chest & Pulmonology)
 *   1.0 = 3D Vascular Heart (Skin, Allergy & Cardio-Respiratory Care)
 */

export const particleVertexShader = /* glsl */ `
  attribute vec3 aPos1;
  attribute vec3 aNormal0;
  attribute vec3 aNormal1;
  attribute float aAO0;
  attribute float aAO1;
  attribute vec3 aSeed; // x = size rand, y = sparkle/phase rand, z = halo flag

  uniform float uTime;
  uniform float uProgress;      // 0.0 = Lungs, 1.0 = Heart
  uniform float uEntrance;      // 0.0 -> 1.0 initial Lungs descent animation
  uniform float uPixelRatio;
  uniform vec2 uMouse;          // normalized [-1, 1] pointer parallax
  uniform float uOffsetScale;   // 1.0 on desktop (side-balanced), 0.0 on mobile portrait (centered)
  uniform float uOffsetY;       // vertical lift on narrow screens above bottom notch
  uniform float uReducedMotion; // 1.0 when OS prefers-reduced-motion is enabled

  varying vec3 vNormal;
  varying float vAO;
  varying float vMorphPeak;
  varying float vSparkle;
  varying float vHalo;
  varying float vDepth;

  vec3 swirlOffset(vec3 p, float seed, float t) {
    float a = seed * 6.28318;
    return vec3(
      sin(p.y * 2.1 + t * 1.4 + a) + cos(p.z * 2.6 - t * 1.1) * 0.65,
      cos(p.x * 2.0 - t * 1.3 + a) + sin(p.z * 2.3 + t * 0.9) * 0.65,
      sin(p.x * 2.4 + p.y * 1.8 + a) * 0.85
    );
  }

  float easeInOutCubic(float x) {
    return x < 0.5
      ? 4.0 * x * x * x
      : 1.0 - pow(-2.0 * x + 2.0, 3.0) * 0.5;
  }

  mat2 rot2(float a) {
    float s = sin(a);
    float c = cos(a);
    return mat2(c, -s, s, c);
  }

  void main() {
    float seg = clamp(uProgress, 0.0, 1.0);
    float t = easeInOutCubic(seg);

    float w0 = 1.0 - t;
    float w1 = t;

    vec3 pos = position * w0 + aPos1 * w1;
    vec3 norm = normalize(aNormal0 * w0 + aNormal1 * w1 + vec3(0.0001));
    float ao = aAO0 * w0 + aAO1 * w1;

    float morphPeak = pow(sin(seg * 3.14159265), 1.85);

    float motionScale = 1.0 - uReducedMotion;

    // 1. Organ-specific living idle motion
    // Scene 0: Lungs (calm breathing expansion; upper trachea anchored)
    if (w0 > 0.01 && motionScale > 0.01) {
      float breath = sin(uTime * 1.2) * 0.5 + 0.5;
      float lobeMask = smoothstep(0.82, -0.32, pos.y);
      vec3 lungCenter = vec3(0.84, -0.18, 0.0);
      vec3 radial = pos - lungCenter;
      pos += vec3(radial.x * 0.046, radial.y * 0.026, radial.z * 0.036) * breath * lobeMask * w0 * motionScale;
    }

    // Scene 1: Heart (lub-dub double cardiac pulse)
    if (w1 > 0.01 && motionScale > 0.01) {
      float cycle = mod(uTime * 1.12, 1.0);
      float lub = exp(-pow((cycle - 0.14) / 0.055, 2.0));
      float dub = 0.5 * exp(-pow((cycle - 0.30) / 0.065, 2.0));
      float beat = (lub + dub) * smoothstep(1.35, -0.2, pos.y);
      pos += norm * (beat * 0.048 * w1 * motionScale);
    }

    // 2. Subtle micro-drift on outer halo grains
    if (motionScale > 0.01) {
      float driftAmp = mix(0.008, 0.042, aSeed.z) * motionScale;
      pos += vec3(
        sin(uTime * 1.1 + aSeed.y * 24.0),
        cos(uTime * 0.9 + aSeed.x * 24.0),
        sin(uTime * 0.8 + (aSeed.x + aSeed.y) * 18.0)
      ) * driftAmp;
    }

    // 3. Mid-transition ethereal rose-crimson mist dispersion
    if (morphPeak > 0.001) {
      vec3 swirl = swirlOffset(pos * 0.85, aSeed.y, uTime * motionScale);
      float spread = (0.36 + aSeed.x * 0.78) * morphPeak;
      pos += swirl * spread;
    }

    // 4. Initial Scene 0 entrance: Lungs descend smoothly from top viewport edge
    float enterEase = mix(1.0 - pow(1.0 - clamp(uEntrance, 0.0, 1.0), 3.0), 1.0, uReducedMotion);
    pos.y += (1.0 - enterEase) * 2.05 * w0;

    // 5. Gentle cursor-driven 3D parallax + responsive horizontal/vertical centering
    vec3 pivot = vec3(0.84, 0.04, 0.0) * w0
               + vec3(-0.78, 0.05, 0.0) * w1;
    vec3 rel = pos - pivot;
    float rotY = (uMouse.x * 0.16 + sin(uTime * 0.42) * 0.04) * motionScale;
    float rotX = (-uMouse.y * 0.10 + cos(uTime * 0.35) * 0.022) * motionScale;
    rel.xz = rot2(rotY) * rel.xz;
    rel.yz = rot2(rotX) * rel.yz;
    norm.xz = rot2(rotY) * norm.xz;
    norm.yz = rot2(rotX) * norm.yz;
    vec3 framedPivot = vec3(pivot.x * uOffsetScale, pivot.y + uOffsetY, 0.0);
    pos = rel + framedPivot;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float baseSize = mix(3.45, 6.95, pow(aSeed.x, 1.3));
    float haloScale = mix(1.0, 0.72, aSeed.z);
    float morphScale = 1.0 + morphPeak * 1.1;
    float distAtten = 6.9 / max(1.5, -mvPosition.z);
    gl_PointSize = clamp(baseSize * haloScale * morphScale * distAtten * uPixelRatio, 1.8, 22.0);

    vNormal = normalize(normalMatrix * norm);
    vAO = ao;
    vMorphPeak = morphPeak;
    vSparkle = aSeed.y;
    vHalo = aSeed.z;
    vDepth = clamp((-mvPosition.z - 5.2) / 4.2, 0.0, 1.0);
  }
`

export const particleFragmentShader = /* glsl */ `
  precision highp float;

  varying vec3 vNormal;
  varying float vAO;
  varying float vMorphPeak;
  varying float vSparkle;
  varying float vHalo;
  varying float vDepth;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float r = length(uv);
    if (r > 0.5) discard;

    vec3 lightDir = normalize(vec3(-0.78, 0.58, 0.46));
    vec3 fillDir  = normalize(vec3(0.42, -0.3, 0.62));
    vec3 n = normalize(vNormal);

    float ndotl = max(0.0, dot(n, lightDir));
    float fill = max(0.0, dot(n, fillDir)) * 0.1;
    float frontFace = smoothstep(-0.45, 0.25, n.z);
    float fresnel = pow(1.0 - max(0.0, abs(n.z)), 2.2);

    float shade = (ndotl * 0.78 + fill + 0.11) * (0.08 + 0.92 * vAO) * (0.28 + 0.72 * frontFace);
    shade += fresnel * 0.44 * (0.15 + 0.85 * vAO) * (0.45 + 0.55 * frontFace);

    float brightFleck = smoothstep(0.80, 1.0, vSparkle) * (0.14 + 0.22 * ndotl);
    float darkGrain = smoothstep(0.22, 0.0, vSparkle) * 0.12;
    shade = clamp(shade + brightFleck - darkGrain, 0.0, 1.0);

    // 5-stop executive clinical Crimson & White anatomical palette (dignified garnet -> crisp white)
    vec3 cObsidian    = vec3(0.110, 0.014, 0.028); // #1C0407 deep oxblood crevices
    vec3 cDeepCrimson = vec3(0.390, 0.032, 0.088); // #630816 rich garnet core
    vec3 cCrimson     = vec3(0.680, 0.095, 0.185); // #AD182F restrained medical crimson
    vec3 cRoseGlow    = vec3(0.905, 0.450, 0.515); // #E77383 soft clinical rose rim
    vec3 cSnow        = vec3(0.992, 0.980, 0.982); // #FDFAFA crisp pure-white highlight

    vec3 col = mix(cObsidian, cDeepCrimson, smoothstep(0.02, 0.26, shade));
    col = mix(col, cCrimson, smoothstep(0.22, 0.54, shade));
    col = mix(col, cRoseGlow, smoothstep(0.52, 0.80, shade));
    col = mix(col, cSnow, smoothstep(0.77, 0.97, shade));

    float beadLit = 1.0 - smoothstep(0.15, 0.5, r) * 0.15;
    col *= beadLit;

    // Restrained translucent crimson-pearl mist during morph transition
    vec3 mistCol = mix(vec3(0.72, 0.14, 0.24), vec3(0.96, 0.84, 0.86), vSparkle * 0.6 + 0.25);
    col = mix(col, mistCol, vMorphPeak * 0.9);

    float settledEdge = smoothstep(0.5, 0.26, r);
    float mistyEdge = smoothstep(0.5, 0.04, r);
    float shapeAlpha = mix(settledEdge, mistyEdge, max(vMorphPeak, vHalo * 0.7));

    float baseOpacity = mix(0.97, 0.44, vHalo);
    float morphOpacity = mix(baseOpacity, 0.34, vMorphPeak);
    float depthFade = mix(1.0, 0.88, vDepth);
    float alpha = shapeAlpha * morphOpacity * depthFade;

    if (alpha < 0.02) discard;
    gl_FragColor = vec4(col, alpha);
  }
`
