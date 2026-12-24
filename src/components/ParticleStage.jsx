import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { DEFAULT_PARTICLE_COUNT, generateOrganParticleBuffers } from '../three/organGeometries'
import { particleFragmentShader, particleVertexShader } from '../three/particleShaders'

/**
 * High-Performance WebGL 3D Anatomical Particle Morphing Stage
 * 2-organ crimson showcase:
 *   0.0 = 3D Breathing Lungs & Trachea (Chest & Pulmonology)
 *   1.0 = 3D Vascular Heart (Skin, Allergy & Cardio-Respiratory Care)
 */
export default function ParticleStage({ progressRef }) {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let disposed = false
    let rafId = 0
    let isVisible = true

    const scene = new THREE.Scene()
    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || window.innerHeight

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100)
    camera.position.set(0, 0, 7.5)

    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: true,
      powerPreference: 'high-performance',
    })
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5)
    renderer.setPixelRatio(pixelRatio)
    renderer.setSize(width, height)
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    const reducedMotionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    let prefersReducedMotion = Boolean(reducedMotionQuery?.matches)

    const uniforms = {
      uTime: { value: 0 },
      uProgress: { value: progressRef.current || 0 },
      uEntrance: { value: prefersReducedMotion ? 1 : 0 },
      uPixelRatio: { value: pixelRatio },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uOffsetScale: { value: 1 },
      uOffsetY: { value: 0 },
      uReducedMotion: { value: prefersReducedMotion ? 1 : 0 },
    }

    const material = new THREE.ShaderMaterial({
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
      uniforms,
      transparent: true,
      depthWrite: true,
      depthTest: true,
      blending: THREE.NormalBlending,
    })

    let geometry = null
    let points = null
    let startTime = performance.now()
    let prevTime = startTime
    let smoothedProgress = progressRef.current || 0

    const targetMouse = new THREE.Vector2(0, 0)
    const handlePointerMove = (e) => {
      if (!isVisible) return
      const rect = container.getBoundingClientRect()
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1)
      targetMouse.set(Math.max(-1, Math.min(1, nx)), Math.max(-1, Math.min(1, ny)))
    }
    const handlePointerLeave = () => targetMouse.set(0, 0)

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerleave', handlePointerLeave)

    const handleResize = () => {
      if (!container || disposed) return
      const w = container.clientWidth || window.innerWidth
      const h = container.clientHeight || window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      const aspect = w / Math.max(1, h)
      camera.aspect = aspect

      if (aspect >= 1.25) {
        camera.position.z = 7.5
        uniforms.uOffsetScale.value = 1
        uniforms.uOffsetY.value = 0
      } else {
        // Center organs horizontally & zoom camera out enough to avoid clipping on portrait phones
        const wideFactor = Math.max(0, Math.min(1, (aspect - 0.72) / (1.25 - 0.72)))
        uniforms.uOffsetScale.value = wideFactor
        uniforms.uOffsetY.value = (1 - wideFactor) * 0.34
        const zForWidth = 5.08 / Math.max(0.42, aspect)
        camera.position.z = Math.max(8.5, Math.min(12.2, zForWidth))
      }

      camera.updateProjectionMatrix()
      renderer.setPixelRatio(dpr)
      renderer.setSize(w, h)
      uniforms.uPixelRatio.value = dpr

      if (points && prefersReducedMotion) {
        renderer.render(scene, camera)
      }
    }
    handleResize()
    const resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(container)

    const animate = (now) => {
      if (disposed || !isVisible) {
        rafId = 0
        return
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - prevTime) * 0.001))
      prevTime = now
      const elapsed = (now - startTime) * 0.001

      if (!prefersReducedMotion) {
        uniforms.uTime.value = elapsed
        uniforms.uEntrance.value = Math.min(1.0, elapsed / 1.15)
      } else {
        uniforms.uEntrance.value = 1.0
      }

      const targetProgress = progressRef.current ?? 0
      const diff = targetProgress - smoothedProgress
      if (prefersReducedMotion || Math.abs(diff) < 0.002) {
        smoothedProgress = targetProgress
      } else {
        smoothedProgress += diff * (1 - Math.exp(-9.5 * dt))
      }
      uniforms.uProgress.value = smoothedProgress

      if (!prefersReducedMotion) {
        const mouseLerp = 1 - Math.exp(-5.5 * dt)
        uniforms.uMouse.value.x += (targetMouse.x - uniforms.uMouse.value.x) * mouseLerp
        uniforms.uMouse.value.y += (targetMouse.y - uniforms.uMouse.value.y) * mouseLerp
      } else {
        uniforms.uMouse.value.set(0, 0)
      }

      renderer.render(scene, camera)

      // When reduced-motion is enabled and scroll target is settled, stop continuous rAF loop
      if (prefersReducedMotion && Math.abs(targetProgress - smoothedProgress) < 0.001) {
        rafId = 0
        return
      }
      rafId = requestAnimationFrame(animate)
    }

    const startLoop = () => {
      if (!rafId && !disposed && isVisible && points) {
        prevTime = performance.now()
        rafId = requestAnimationFrame(animate)
      }
    }

    const handleScrollWake = () => {
      if (prefersReducedMotion && isVisible && points) {
        startLoop()
      }
    }
    window.addEventListener('scroll', handleScrollWake, { passive: true })

    const handleMotionPrefChange = (e) => {
      prefersReducedMotion = e.matches
      uniforms.uReducedMotion.value = prefersReducedMotion ? 1 : 0
      if (points && isVisible) startLoop()
    }
    reducedMotionQuery?.addEventListener?.('change', handleMotionPrefChange)

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
        if (isVisible) startLoop()
      },
      { threshold: 0.01 }
    )
    visibilityObserver.observe(container)

    const attachBuffers = (data) => {
      if (disposed) return
      geometry = new THREE.BufferGeometry()
      geometry.setAttribute('position', new THREE.BufferAttribute(data.scene0.positions, 3))
      geometry.setAttribute('aPos1', new THREE.BufferAttribute(data.scene1.positions, 3))
      geometry.setAttribute('aNormal0', new THREE.BufferAttribute(data.scene0.normals, 3))
      geometry.setAttribute('aNormal1', new THREE.BufferAttribute(data.scene1.normals, 3))
      geometry.setAttribute('aAO0', new THREE.BufferAttribute(data.scene0.aos, 1))
      geometry.setAttribute('aAO1', new THREE.BufferAttribute(data.scene1.aos, 1))
      geometry.setAttribute('aSeed', new THREE.BufferAttribute(data.seeds, 3))

      points = new THREE.Points(geometry, material)
      points.frustumCulled = false
      scene.add(points)

      startTime = performance.now()
      prevTime = startTime
      startLoop()
    }

    const isCompact = window.innerWidth < 768 || (navigator.hardwareConcurrency || 4) <= 4
    const targetCount = isCompact ? 24000 : DEFAULT_PARTICLE_COUNT

    let worker = null
    try {
      worker = new Worker(new URL('../three/organWorker.js', import.meta.url), {
        type: 'module',
      })
      worker.onmessage = (e) => {
        attachBuffers(e.data)
        worker?.terminate()
        worker = null
      }
      worker.onerror = () => {
        worker?.terminate()
        worker = null
        attachBuffers(generateOrganParticleBuffers(targetCount))
      }
      worker.postMessage({ count: targetCount })
    } catch {
      attachBuffers(generateOrganParticleBuffers(targetCount))
    }

    return () => {
      disposed = true
      worker?.terminate()
      if (rafId) cancelAnimationFrame(rafId)
      visibilityObserver.disconnect()
      resizeObserver.disconnect()
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerleave', handlePointerLeave)
      window.removeEventListener('scroll', handleScrollWake)
      reducedMotionQuery?.removeEventListener?.('change', handleMotionPrefChange)
      geometry?.dispose()
      material.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [progressRef])

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      aria-hidden="true"
    />
  )
}
