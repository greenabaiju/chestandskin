/**
 * Ultra-Fast Procedural 3D Anatomical Point-Cloud Generator
 *
 * Generates matched particle buffers (position, surface normal, crevice AO)
 * for Dr. Babu's Chest & Skin Allergy Speciality Clinic:
 *   scene0 — 3D Breathing Lungs & Trachea (Chest & Pulmonology)
 *   scene1 — 3D Vascular Heart (Cardio-Respiratory & Skin/Allergy Care)
 */

export const DEFAULT_PARTICLE_COUNT = 36000

function mulberry32(seed) {
  let a = seed >>> 0
  return function rand() {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function hash3(ix, iy, iz) {
  let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(iz, 2147483647)
  n = (n ^ (n >>> 13)) | 0
  n = Math.imul(n, 1274126177)
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295
}

function noise3(x, y, z) {
  const ix = Math.floor(x)
  const iy = Math.floor(y)
  const iz = Math.floor(z)
  const fx = x - ix
  const fy = y - iy
  const fz = z - iz
  const ux = fx * fx * (3 - 2 * fx)
  const uy = fy * fy * (3 - 2 * fy)
  const uz = fz * fz * (3 - 2 * fz)

  const n000 = hash3(ix, iy, iz)
  const n100 = hash3(ix + 1, iy, iz)
  const n010 = hash3(ix, iy + 1, iz)
  const n110 = hash3(ix + 1, iy + 1, iz)
  const n001 = hash3(ix, iy, iz + 1)
  const n101 = hash3(ix + 1, iy, iz + 1)
  const n011 = hash3(ix, iy + 1, iz + 1)
  const n111 = hash3(ix + 1, iy + 1, iz + 1)

  const nx00 = n000 + (n100 - n000) * ux
  const nx10 = n010 + (n110 - n010) * ux
  const nx01 = n001 + (n101 - n001) * ux
  const nx11 = n011 + (n111 - n011) * ux

  const nxy0 = nx00 + (nx10 - nx00) * uy
  const nxy1 = nx01 + (nx11 - nx01) * uy
  return (nxy0 + (nxy1 - nxy0) * uz) * 2 - 1
}

function fbm2(x, y, z) {
  return 0.65 * noise3(x, y, z) + 0.35 * noise3(x * 2.05 + 1.7, y * 2.05, z * 2.05)
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v
}

function smoothstep(e0, e1, x) {
  const t = clamp((x - e0) / (e1 - e0), 0, 1)
  return t * t * (3 - 2 * t)
}

function smin(a, b, k) {
  const h = Math.max(k - Math.abs(a - b), 0.0) / k
  return Math.min(a, b) - h * h * k * 0.25
}

function smax(a, b, k) {
  return -smin(-a, -b, k)
}

function sdEllipsoid(px, py, pz, cx, cy, cz, rx, ry, rz) {
  const dx = px - cx
  const dy = py - cy
  const dz = pz - cz
  const k0 = Math.hypot(dx / rx, dy / ry, dz / rz)
  if (k0 < 1e-6) return -Math.min(rx, ry, rz)
  const k1 = Math.hypot(dx / (rx * rx), dy / (ry * ry), dz / (rz * rz))
  return (k0 * (k0 - 1.0)) / k1
}

function sdTaperedCapsule(px, py, pz, ax, ay, az, bx, by, bz, ra, rb) {
  const pax = px - ax
  const pay = py - ay
  const paz = pz - az
  const bax = bx - ax
  const bay = by - ay
  const baz = bz - az
  const lenSq = bax * bax + bay * bay + baz * baz
  const h = clamp((pax * bax + pay * bay + paz * baz) / (lenSq + 1e-8), 0, 1)
  const dx = pax - bax * h
  const dy = pay - bay * h
  const dz = paz - baz * h
  const r = ra + (rb - ra) * h
  return Math.hypot(dx, dy, dz) - r
}

function sdCurveTube(px, py, pz, pts, rStart, rEnd) {
  let d = 1e9
  const segs = pts.length - 1
  for (let i = 0; i < segs; i++) {
    const a = pts[i]
    const b = pts[i + 1]
    const t0 = i / segs
    const t1 = (i + 1) / segs
    const ra = rStart + (rEnd - rStart) * t0
    const rb = rStart + (rEnd - rStart) * t1
    const dc = sdTaperedCapsule(px, py, pz, a[0], a[1], a[2], b[0], b[1], b[2], ra, rb)
    d = smin(d, dc, 0.12)
  }
  return d
}

function randomUnitSphere(rand) {
  const u = rand() * 2 - 1
  const theta = rand() * Math.PI * 2
  const s = Math.sqrt(Math.max(0, 1 - u * u))
  return [s * Math.cos(theta), u, s * Math.sin(theta)]
}

function seedOnCurve(rand, pts, rStart, rEnd) {
  const segs = pts.length - 1
  const t = rand()
  const sf = t * segs
  const idx = Math.min(segs - 1, Math.floor(sf))
  const lt = sf - idx
  const a = pts[idx]
  const b = pts[idx + 1]
  const cx = a[0] + (b[0] - a[0]) * lt
  const cy = a[1] + (b[1] - a[1]) * lt
  const cz = a[2] + (b[2] - a[2]) * lt
  const r = rStart + (rEnd - rStart) * t
  const [nx, ny, nz] = randomUnitSphere(rand)
  return [cx + nx * r * 1.02, cy + ny * r * 1.02, cz + nz * r * 1.02]
}

// Fast 2-iteration forward-difference projection onto smooth analytic base SDF (4 evals/iter instead of 7)
function projectFast(sdfFn, x, y, z) {
  const eps = 0.01
  let px = x
  let py = y
  let pz = z
  let gx = 0
  let gy = 1
  let gz = 0

  for (let i = 0; i < 2; i++) {
    const d = sdfFn(px, py, pz)
    const dx = sdfFn(px + eps, py, pz) - d
    const dy = sdfFn(px, py + eps, pz) - d
    const dz = sdfFn(px, py, pz + eps) - d
    const len = Math.hypot(dx, dy, dz) + 1e-8
    gx = dx / len
    gy = dy / len
    gz = dz / len
    const step = clamp(d, -0.5, 0.5)
    px -= gx * step
    py -= gy * step
    pz -= gz * step
    if (Math.abs(d) < 0.005) break
  }

  return [px, py, pz, gx, gy, gz]
}

// Bucket/radix-like O(N) spatial sort (much faster than JS Array.sort on typed indices)
function sortOrganFast(positions, normals, aos, count, rand) {
  const BUCKETS = 256
  const counts = new Uint32Array(BUCKETS)
  const bucketOf = new Uint8Array(count)

  // Key spans roughly [-6, +7]
  for (let i = 0; i < count; i++) {
    const x = positions[i * 3]
    const y = positions[i * 3 + 1]
    const z = positions[i * 3 + 2]
    const key = y * 2.1 + x * 0.5 + z * 0.2 + (rand() - 0.5) * 0.4
    const b = clamp(Math.floor(((key + 6.0) / 13.0) * (BUCKETS - 1)), 0, BUCKETS - 1)
    bucketOf[i] = b
    counts[b]++
  }

  const offsets = new Uint32Array(BUCKETS)
  let sum = 0
  for (let b = 0; b < BUCKETS; b++) {
    offsets[b] = sum
    sum += counts[b]
  }

  const sPos = new Float32Array(count * 3)
  const sNorm = new Float32Array(count * 3)
  const sAO = new Float32Array(count)

  for (let i = 0; i < count; i++) {
    const dst = offsets[bucketOf[i]]++
    sPos[dst * 3] = positions[i * 3]
    sPos[dst * 3 + 1] = positions[i * 3 + 1]
    sPos[dst * 3 + 2] = positions[i * 3 + 2]
    sNorm[dst * 3] = normals[i * 3]
    sNorm[dst * 3 + 1] = normals[i * 3 + 1]
    sNorm[dst * 3 + 2] = normals[i * 3 + 2]
    sAO[dst] = aos[i]
  }

  return { positions: sPos, normals: sNorm, aos: sAO }
}

/* ============================================================================
 * ORGAN 0 — ANATOMICAL HEART + 4 CURVED ASCENDING GREAT VESSELS (Cardiology)
 * ========================================================================== */
function buildHeartOrgan(count, rand) {
  const vesselFarLeft = [
    [-0.34, 0.44, -0.02],
    [-0.68, 1.18, 0.04],
    [-1.12, 1.98, 0.02],
    [-1.65, 2.86, -0.04],
  ]
  const vesselMidLeft = [
    [-0.12, 0.62, 0.14],
    [-0.26, 1.32, 0.12],
    [-0.22, 2.08, 0.05],
    [-0.08, 2.92, -0.02],
  ]
  const vesselMidRight = [
    [0.24, 0.58, -0.08],
    [0.42, 1.34, -0.1],
    [0.36, 2.1, -0.12],
    [0.22, 2.92, -0.14],
  ]
  const vesselSweepRight = [
    [0.12, 0.34, 0.26],
    [0.72, 1.02, 0.2],
    [1.48, 1.78, 0.08],
    [2.32, 2.66, -0.04],
  ]

  // Pure analytic base SDF (zero noise inside projection loop -> blazing fast!)
  function heartBaseSDF(x, y, z) {
    const c = 0.951
    const s = -0.309
    const rx = x * c - (y + 0.52) * s
    const ry = x * s + (y + 0.52) * c

    const taper = clamp(1.0 + ry * 0.28, 0.38, 1.2)
    const mainVent = sdEllipsoid(rx, ry, z, 0.04, -0.14, 0.02, 0.8 * taper, 1.22, 0.74 * taper)
    const leftBulge = sdEllipsoid(x, y, z, -0.4, -0.26, 0.2, 0.58, 0.78, 0.58)
    const rightBulge = sdEllipsoid(x, y, z, 0.44, -0.26, 0.26, 0.6, 0.8, 0.62)
    const crown = sdEllipsoid(x, y, z, 0.02, 0.48, 0.02, 0.58, 0.44, 0.5)
    const apex = sdEllipsoid(x, y, z, 0.34, -1.42, 0.14, 0.4, 0.46, 0.38)

    let body = smin(mainVent, leftBulge, 0.38)
    body = smin(body, rightBulge, 0.38)
    body = smin(body, crown, 0.34)
    body = smin(body, apex, 0.42)

    const v1 = sdCurveTube(x, y, z, vesselFarLeft, 0.165, 0.115)
    const v2 = sdCurveTube(x, y, z, vesselMidLeft, 0.185, 0.125)
    const v3 = sdCurveTube(x, y, z, vesselMidRight, 0.165, 0.115)
    const v4 = sdCurveTube(x, y, z, vesselSweepRight, 0.195, 0.11)

    let d = smin(body, v1, 0.2)
    d = smin(d, v2, 0.22)
    d = smin(d, v3, 0.2)
    return smin(d, v4, 0.22)
  }

  const positions = new Float32Array(count * 3)
  const normals = new Float32Array(count * 3)
  const aos = new Float32Array(count)

  // Scene 1 (Pulmonology/Cardio-Respiratory): Heart positioned center-left to balance right notch
  const offsetX = -0.78
  const offsetY = 0.05
  const scale = 0.94

  for (let i = 0; i < count; i++) {
    const r = rand()
    let sx, sy, sz

    if (r < 0.66) {
      const [ux, uy, uz] = randomUnitSphere(rand)
      sx = ux * 0.92 + 0.05
      sy = uy * 1.38 - 0.34
      sz = uz * 0.78 + 0.04
    } else if (r < 0.74) {
      ;[sx, sy, sz] = seedOnCurve(rand, vesselFarLeft, 0.165, 0.115)
    } else if (r < 0.83) {
      ;[sx, sy, sz] = seedOnCurve(rand, vesselMidLeft, 0.185, 0.125)
    } else if (r < 0.905) {
      ;[sx, sy, sz] = seedOnCurve(rand, vesselMidRight, 0.165, 0.115)
    } else {
      ;[sx, sy, sz] = seedOnCurve(rand, vesselSweepRight, 0.195, 0.11)
    }

    let [px, py, pz, nx, ny, nz] = projectFast(heartBaseSDF, sx, sy, sz)

    // Single-pass post-projection surface sculpting + anterior sulcus
    const sulcus =
      smoothstep(0.26, 0.0, Math.abs((px + 0.1) * 0.86 - (py + 0.48) * 0.51)) *
      smoothstep(-1.45, -0.35, py) *
      smoothstep(0.55, 0.08, py)
    const micro = fbm2(px * 3.4, py * 3.4, pz * 3.4)

    const isHalo = rand() < 0.055
    let disp = -sulcus * 0.055 + micro * 0.04 + (rand() - 0.5) * 0.035
    if (isHalo) {
      const leftBias = nx < 0.05 ? 1.55 : 0.65
      disp += (0.04 + Math.pow(rand(), 1.8) * 0.24) * leftBias
    }
    px += nx * disp
    py += ny * disp
    pz += nz * disp

    const upperCrownGlow = smoothstep(-0.1, 1.2, py) * 0.44
    const leftSunlit = smoothstep(0.25, -0.78, px) * 0.42
    const deepVentricleShadow =
      smoothstep(-0.28, 0.58, px) * smoothstep(0.32, -0.95, py) * smoothstep(-0.4, 0.4, pz)

    let ao = 0.54 + upperCrownGlow + leftSunlit - deepVentricleShadow * 0.88 - sulcus * 0.3 + micro * 0.16
    if (isHalo) ao = Math.min(1.0, ao + 0.35)
    ao = clamp(ao, 0.01, 1.0)

    positions[i * 3] = px * scale + offsetX
    positions[i * 3 + 1] = py * scale + offsetY
    positions[i * 3 + 2] = pz * scale
    normals[i * 3] = nx
    normals[i * 3 + 1] = ny
    normals[i * 3 + 2] = nz
    aos[i] = ao
  }

  return sortOrganFast(positions, normals, aos, count, rand)
}

/* ============================================================================
 * ORGAN 1 — ANATOMICAL LUNGS + SLEEK TRACHEA + BRONCHIAL CREVICES (Pulmonology)
 * ========================================================================== */
function buildLungsOrgan(count, rand) {
  const tracheaPts = [
    [0.0, 0.58, -0.02],
    [0.0, 1.38, -0.02],
    [0.0, 2.18, -0.02],
    [0.0, 2.95, -0.02],
  ]
  const leftBronchusPts = [
    [0.0, 0.62, -0.02],
    [-0.24, 0.38, 0.0],
    [-0.5, 0.12, 0.02],
  ]
  const rightBronchusPts = [
    [0.0, 0.62, -0.02],
    [0.24, 0.38, 0.0],
    [0.5, 0.12, 0.02],
  ]

  function sdLungLobe(x, y, z, side) {
    const lx = x * side
    const isAnatLeft = side > 0 ? 1.0 : 0.0

    const normY = clamp((y + 1.48) / 2.6, 0, 1)
    const widthProfile = 0.52 + 0.22 * Math.sin(normY * Math.PI * 0.82) - normY * 0.28
    const cx = 0.78 + (1.0 - normY) * 0.12 - isAnatLeft * 0.02
    const baseDist = sdEllipsoid(lx, y, z, cx, -0.2, 0.0, widthProfile, 1.32, 0.58)
    const apex = sdEllipsoid(lx, y, z, 0.6, 0.72, -0.04, 0.38, 0.48, 0.44)
    const lowerOuter = sdEllipsoid(lx, y, z, 0.98 - isAnatLeft * 0.03, -0.94, 0.04, 0.46, 0.58, 0.5)

    let lobe = smin(baseDist, apex, 0.3)
    lobe = smin(lobe, lowerOuter, 0.32)

    const diaphragmCut = sdEllipsoid(lx, y, z, 0.68, -2.0, 0.0, 0.74, 0.68, 0.72)
    lobe = smax(lobe, -diaphragmCut, 0.2)

    const medialCut = -(lx - (0.23 + isAnatLeft * 0.06 * smoothstep(-0.15, -1.25, y)))
    lobe = smax(lobe, medialCut, 0.14)

    if (side > 0) {
      const cardiacNotch = sdEllipsoid(lx, y, z, 0.22, -0.92, 0.18, 0.32, 0.46, 0.52)
      lobe = smax(lobe, -cardiacNotch, 0.16)
    }

    return lobe
  }

  function lungsBaseSDF(x, y, z) {
    const lobes = Math.min(sdLungLobe(x, y, z, -1), sdLungLobe(x, y, z, 1))
    const trachea = sdCurveTube(x, y, z, tracheaPts, 0.13, 0.14)
    const brL = sdCurveTube(x, y, z, leftBronchusPts, 0.11, 0.09)
    const brR = sdCurveTube(x, y, z, rightBronchusPts, 0.11, 0.09)
    const airway = smin(trachea, Math.min(brL, brR), 0.08)
    return smin(lobes, airway, 0.1)
  }

  function bronchialCrevice(x, y, z) {
    const warp = fbm2(x * 2.1 + 3.1, y * 2.1, z * 2.1) * 0.35
    const n1 = Math.abs(noise3((x + warp) * 3.4, (y - warp) * 3.0, (z + warp) * 3.4))
    const n2 = Math.abs(noise3((x - warp) * 6.5 + 4.1, (y + warp) * 6.1, (z + warp) * 6.5))
    const ridge = n1 * 0.68 + n2 * 0.32

    const lx = Math.abs(x)
    const obliqueFissure = smoothstep(0.16, 0.0, Math.abs(y + 0.16 - (lx - 0.84) * 0.78)) * 0.65
    return clamp(smoothstep(0.46, 0.04, ridge) * 0.94 + obliqueFissure, 0.0, 1.0)
  }

  const positions = new Float32Array(count * 3)
  const normals = new Float32Array(count * 3)
  const aos = new Float32Array(count)

  // Scene 0 (Hero Landing): Lungs & Trachea positioned center-right to balance left notch
  const offsetX = 0.84
  const offsetY = 0.04
  const scale = 0.98

  for (let i = 0; i < count; i++) {
    const r = rand()
    let sx, sy, sz
    let isAirway = false

    if (r < 0.11) {
      ;[sx, sy, sz] = seedOnCurve(rand, tracheaPts, 0.135, 0.145)
      isAirway = true
    } else if (r < 0.145) {
      ;[sx, sy, sz] = seedOnCurve(rand, leftBronchusPts, 0.115, 0.095)
      isAirway = true
    } else if (r < 0.18) {
      ;[sx, sy, sz] = seedOnCurve(rand, rightBronchusPts, 0.115, 0.095)
      isAirway = true
    } else if (r < 0.60) {
      const [ux, uy, uz] = randomUnitSphere(rand)
      sx = -0.84 + ux * 0.68
      sy = -0.22 + uy * 1.4
      sz = uz * 0.62
    } else {
      const [ux, uy, uz] = randomUnitSphere(rand)
      sx = 0.84 + ux * 0.66
      sy = -0.22 + uy * 1.4
      sz = uz * 0.62
    }

    let [px, py, pz, nx, ny, nz] = projectFast(lungsBaseSDF, sx, sy, sz)

    const isHalo = rand() < 0.048
    let disp = (rand() - 0.5) * 0.034
    let ao

    if (isAirway && py > 0.5 && Math.abs(px) < 0.22) {
      const ringLight = 0.5 + 0.5 * Math.sin(py * 36.0)
      disp += ringLight * 0.012
      ao = 0.45 + ringLight * 0.3 + smoothstep(0.02, 0.13, Math.abs(px)) * 0.24
    } else {
      const crev = bronchialCrevice(px, py, pz)
      disp -= crev * 0.09
      const outerHalo = smoothstep(0.85, 1.42, Math.abs(px)) * 0.34 + smoothstep(0.45, 1.05, py) * 0.24
      const coreDark = smoothstep(0.45, -1.05, py) * 0.22
      ao = 0.94 - crev * 0.95 + outerHalo - coreDark
    }

    if (isHalo) {
      disp += 0.04 + Math.pow(rand(), 1.8) * 0.2
      ao = Math.min(1.0, ao + 0.35)
    }

    px += nx * disp
    py += ny * disp
    pz += nz * disp

    positions[i * 3] = px * scale + offsetX
    positions[i * 3 + 1] = py * scale + offsetY
    positions[i * 3 + 2] = pz * scale
    normals[i * 3] = nx
    normals[i * 3 + 1] = ny
    normals[i * 3 + 2] = nz
    aos[i] = clamp(ao, 0.01, 1.0)
  }

  return sortOrganFast(positions, normals, aos, count, rand)
}

export function generateOrganParticleBuffers(count = DEFAULT_PARTICLE_COUNT) {
  const rand = mulberry32(20260412)

  const lungs = buildLungsOrgan(count, rand)
  const heart = buildHeartOrgan(count, rand)

  const seeds = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    seeds[i * 3] = rand()
    seeds[i * 3 + 1] = rand()
    seeds[i * 3 + 2] = rand() < 0.055 ? 1.0 : 0.0
  }

  return {
    count,
    scene0: lungs,
    scene1: heart,
    seeds,
  }
}
