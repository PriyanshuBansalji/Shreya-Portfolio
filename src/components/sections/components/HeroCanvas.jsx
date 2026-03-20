/* eslint-disable react/no-unknown-property */
import { Canvas } from '@react-three/fiber'
import { useRef, useEffect, useMemo } from 'react'

function FloatingTorus() {
  const meshRef = useRef(null)

  useEffect(() => {
    let frame
    const animate = () => {
      if (meshRef.current) {
        meshRef.current.rotation.x += 0.003
        meshRef.current.rotation.y += 0.005
        meshRef.current.position.y = Math.sin(Date.now() * 0.0008) * 0.5
      }
      frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <mesh ref={meshRef} scale={1.6} position={[3, 0, -2]}>
      <torusKnotGeometry args={[1, 0.3, 128, 32]} />
      <meshPhysicalMaterial
        color="#6366f1"
        emissive="#1e1b4b"
        metalness={0.95}
        roughness={0.05}
        clearcoat={1}
        clearcoatRoughness={0.1}
        wireframe={false}
        transparent
        opacity={0.85}
      />
    </mesh>
  )
}

function StarField() {
  const pointsRef = useRef(null)
  const particleCount = 800

  const particles = useMemo(() => {
    const temp = new Float32Array(particleCount * 3)
    for (let i = 0; i < temp.length; i += 3) {
      temp[i]     = (Math.random() - 0.5) * 30
      temp[i + 1] = (Math.random() - 0.5) * 30
      temp[i + 2] = (Math.random() - 0.5) * 30
    }
    return temp
  }, [])

  useEffect(() => {
    let frame
    const animate = () => {
      if (pointsRef.current) {
        pointsRef.current.rotation.y += 0.0002
        pointsRef.current.rotation.x += 0.0001
      }
      frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#8b5cf6" sizeAttenuation transparent opacity={0.7} />
    </points>
  )
}

function WireSphere() {
  return (
    <mesh position={[-4, 1, -8]} scale={4}>
      <icosahedronGeometry args={[1, 3]} />
      <meshBasicMaterial wireframe color="#6366f1" transparent opacity={0.04} />
    </mesh>
  )
}

export default function HeroCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 45 }}
      style={{ width: '100%', height: '100%' }}
      gl={{ alpha: true, antialias: true }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
      }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={2} color="#6366f1" />
      <pointLight position={[-10, -5, -10]} intensity={1} color="#8b5cf6" />
      <pointLight position={[0, 5, 5]} intensity={0.5} color="#22d3ee" />

      <FloatingTorus />
      <StarField />
      <WireSphere />
    </Canvas>
  )
}
