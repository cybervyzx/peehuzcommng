// components/GalaxyBackground.tsx
'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function GalaxyBackground() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ alpha: true })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 0)
    containerRef.current.appendChild(renderer.domElement)

    // Starfield
    const starGeometry = new THREE.BufferGeometry()
    const starCount = 2000
    const starPositions = new Float32Array(starCount * 3)
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 2000
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 1000
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 500 - 200
    }
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3))
    const starMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 0.5, transparent: true, opacity: 0.8 })
    const stars = new THREE.Points(starGeometry, starMaterial)
    scene.add(stars)

    // Nebula particles
    const nebulaCount = 500
    const nebulaGeometry = new THREE.BufferGeometry()
    const nebulaPositions = new Float32Array(nebulaCount * 3)
    const nebulaColors = new Float32Array(nebulaCount * 3)
    for (let i = 0; i < nebulaCount; i++) {
      nebulaPositions[i * 3] = (Math.random() - 0.5) * 800
      nebulaPositions[i * 3 + 1] = (Math.random() - 0.5) * 600
      nebulaPositions[i * 3 + 2] = (Math.random() - 0.5) * 300 - 100
      const color = new THREE.Color().setHSL(0.6 + Math.random() * 0.3, 0.8, 0.5)
      nebulaColors[i * 3] = color.r
      nebulaColors[i * 3 + 1] = color.g
      nebulaColors[i * 3 + 2] = color.b
    }
    nebulaGeometry.setAttribute('position', new THREE.BufferAttribute(nebulaPositions, 3))
    nebulaGeometry.setAttribute('color', new THREE.BufferAttribute(nebulaColors, 3))
    const nebulaMaterial = new THREE.PointsMaterial({ size: 0.3, vertexColors: true, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending })
    const nebula = new THREE.Points(nebulaGeometry, nebulaMaterial)
    scene.add(nebula)

    camera.position.z = 300

    let mouseX = 0
    let mouseY = 0

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 2
      mouseY = (event.clientY / window.innerHeight - 0.5) * 2
    }

    window.addEventListener('mousemove', handleMouseMove)

    const animate = () => {
      requestAnimationFrame(animate)
      stars.rotation.y += 0.0005
      stars.rotation.x += 0.0003
      nebula.rotation.y += 0.0002
      nebula.rotation.x += 0.0001
      // Parallax effect
      stars.position.x = mouseX * 20
      stars.position.y = mouseY * 20
      nebula.position.x = mouseX * 30
      nebula.position.y = mouseY * 30
      renderer.render(scene, camera)
    }

    animate()

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      if (containerRef.current) {
        containerRef.current.removeChild(renderer.domElement)
      }
      renderer.dispose()
    }
  }, [])

  return (
    <>
      <div ref={containerRef} className="fixed inset-0 z-0" />
      <div className="fixed inset-0 z-0 pointer-events-none bg-gradient-to-b from-transparent via-purple-900/20 to-black/40" />
    </>
  )
}