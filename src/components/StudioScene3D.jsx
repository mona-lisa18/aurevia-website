import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

export function StudioScene3D({ className = '' }) {
  const containerRef = useRef(null)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      setFallback(true)
      return
    }

    const width = container.clientWidth || 640
    const height = container.clientHeight || 560

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100)
    camera.position.set(0, 0, 8.2)

    // Studio three-point lighting with warm champagne-gold key
    const ambient = new THREE.AmbientLight(0xffffff, 0.65)
    scene.add(ambient)

    const keyLight = new THREE.DirectionalLight(0xffdfb0, 2.8)
    keyLight.position.set(6, 5, 6)
    scene.add(keyLight)

    const rimLight = new THREE.PointLight(0xd4a04a, 24, 24)
    rimLight.position.set(-5, 2.5, 4)
    scene.add(rimLight)

    const fillLight = new THREE.PointLight(0x88a8ff, 8, 22)
    fillLight.position.set(4, -4, -2)
    scene.add(fillLight)

    // Root sculpture group
    const sculpture = new THREE.Group()
    scene.add(sculpture)

    // 1. Primary sculpted metallic gold Torus Knot centerpiece
    const knotGeo = new THREE.TorusKnotGeometry(1.38, 0.42, 180, 32, 2, 3)
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: 0xd9a44c,
      metalness: 0.9,
      roughness: 0.22,
      clearcoat: 0.7,
      clearcoatRoughness: 0.18,
    })
    const knotMesh = new THREE.Mesh(knotGeo, knotMat)
    sculpture.add(knotMesh)

    // 2. Subtle obsidian wireframe shell around knot
    const wireGeo = new THREE.IcosahedronGeometry(2.35, 1)
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xf0c97d,
      wireframe: true,
      transparent: true,
      opacity: 0.13,
    })
    const wireShell = new THREE.Mesh(wireGeo, wireMat)
    sculpture.add(wireShell)

    // 3. Orbiting precision rings (architectural design motif)
    const ring1Geo = new THREE.TorusGeometry(2.75, 0.025, 16, 128)
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0xf5d896,
      metalness: 0.95,
      roughness: 0.2,
      transparent: true,
      opacity: 0.75,
    })
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat)
    ring1.rotation.x = Math.PI * 0.36
    ring1.rotation.y = Math.PI * 0.15
    sculpture.add(ring1)

    const ring2Geo = new THREE.TorusGeometry(3.25, 0.015, 12, 128)
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.8,
      roughness: 0.3,
      transparent: true,
      opacity: 0.22,
    })
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat)
    ring2.rotation.x = -Math.PI * 0.28
    ring2.rotation.y = Math.PI * 0.4
    sculpture.add(ring2)

    // 4. Orbiting faceted obsidian & gold satellite cubes/diamonds
    const satGroup = new THREE.Group()
    sculpture.add(satGroup)

    const satGeo = new THREE.OctahedronGeometry(0.24, 0)
    const satObsidianMat = new THREE.MeshPhysicalMaterial({
      color: 0x16161d,
      metalness: 0.85,
      roughness: 0.18,
      clearcoat: 1,
    })
    const satGoldMat = new THREE.MeshStandardMaterial({
      color: 0xf0c97d,
      metalness: 0.95,
      roughness: 0.15,
    })

    const satellites = []
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2
      const radius = 2.85 + (i % 2) * 0.45
      const mesh = new THREE.Mesh(satGeo, i % 2 === 0 ? satGoldMat : satObsidianMat)
      mesh.position.set(
        Math.cos(angle) * radius,
        Math.sin(angle * 2) * 0.85,
        Math.sin(angle) * radius * 0.65,
      )
      mesh.scale.setScalar(i % 2 === 0 ? 0.95 : 1.35)
      satGroup.add(mesh)
      satellites.push({ mesh, baseAngle: angle, radius, speed: 0.5 + i * 0.08 })
    }

    // 5. Ambient floating gold stardust particles
    const particleCount = 140
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 12
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1.2
    }
    const particlesGeo = new THREE.BufferGeometry()
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const particlesMat = new THREE.PointsMaterial({
      color: 0xf0c97d,
      size: 0.05,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
    })
    const particles = new THREE.Points(particlesGeo, particlesMat)
    scene.add(particles)

    // Interactive pointer & scroll targets
    const target = { x: 0, y: 0, scrollY: 0 }
    const onPointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1
      const ny = -(e.clientY / window.innerHeight) * 2 + 1
      target.x = nx
      target.y = ny
    }
    const onScroll = () => {
      target.scrollY = window.scrollY || 0
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })

    // Resize observer
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 1)
        const h = Math.max(entry.contentRect.height, 1)
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        renderer.setSize(w, h)
      }
    })
    resizeObserver.observe(container)

    let frameId = 0
    const clock = new THREE.Clock()

    const animate = () => {
      const t = clock.getElapsedTime()
      const scrollOffset = Math.min(target.scrollY / 900, 1.5)

      if (!prefersReduced) {
        knotMesh.rotation.x = t * 0.22 + scrollOffset * 0.6
        knotMesh.rotation.y = t * 0.32
        wireShell.rotation.y = -t * 0.1
        wireShell.rotation.z = t * 0.07
        ring1.rotation.z = t * 0.18
        ring2.rotation.z = -t * 0.12
        particles.rotation.y = t * 0.025
        particles.rotation.x = Math.sin(t * 0.08) * 0.06

        satellites.forEach(({ mesh, baseAngle, radius, speed }, idx) => {
          const a = baseAngle + t * speed * 0.35
          mesh.position.set(
            Math.cos(a) * radius,
            Math.sin(a * 1.6 + idx) * 0.95,
            Math.sin(a) * radius * 0.6,
          )
          mesh.rotation.x = t * 0.8 + idx
          mesh.rotation.y = t * 0.6
        })
      }

      // Smooth pointer parallax easing
      sculpture.rotation.y += (target.x * 0.38 - sculpture.rotation.y) * 0.045
      sculpture.rotation.x += (-target.y * 0.26 - sculpture.rotation.x) * 0.045
      sculpture.position.y +=
        (Math.sin(t * 0.9) * 0.14 - scrollOffset * 0.45 - sculpture.position.y) * 0.06

      renderer.render(scene, camera)
      frameId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(frameId)
      resizeObserver.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('scroll', onScroll)

      knotGeo.dispose()
      knotMat.dispose()
      wireGeo.dispose()
      wireMat.dispose()
      ring1Geo.dispose()
      ring1Mat.dispose()
      ring2Geo.dispose()
      ring2Mat.dispose()
      satGeo.dispose()
      satObsidianMat.dispose()
      satGoldMat.dispose()
      particlesGeo.dispose()
      particlesMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  if (fallback) {
    return (
      <div
        className={`flex items-center justify-center rounded-full bg-gradient-to-br from-[#F0C97D]/30 via-[#D4A04A]/15 to-transparent blur-xl ${className}`}
        aria-hidden="true"
      />
    )
  }

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  )
}
