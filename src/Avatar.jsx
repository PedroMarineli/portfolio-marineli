import React, { useRef, useState, useEffect } from 'react'
import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const RAW_BASE = import.meta.env.BASE_URL || '/'
const BASE_URL = RAW_BASE.endsWith('/') ? RAW_BASE : `${RAW_BASE}/`
const MODEL_PATH = `${BASE_URL}penguin_avatar.glb`

export function Avatar(props) {
  const { nodes, materials } = useGLTF(MODEL_PATH)
  
  const headRef = useRef()
  const leftEyeRef = useRef()
  const rightEyeRef = useRef()
  const [blink, setBlink] = useState(false)

  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handlePointerMove = (e) => {
      // Normaliza a posição do mouse [-1, 1] em relação à viewport da janela
      const x = (e.clientX / window.innerWidth) * 2 - 1
      const y = -(e.clientY / window.innerHeight) * 2 + 1
      mouseRef.current.x = x
      mouseRef.current.y = y
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [])

  useEffect(() => {
    let timeoutId;
    const triggerBlink = () => {
      const nextBlinkTime = Math.random() * 4000 + 2000; 

      timeoutId = setTimeout(() => {
        setBlink(true); 
        setTimeout(() => {
          setBlink(false); 
          triggerBlink(); 
        }, 150); 
      }, nextBlinkTime);
    };

    triggerBlink();
    return () => clearTimeout(timeoutId);
  }, []);

  useFrame(() => {
    if (!headRef.current || !leftEyeRef.current || !rightEyeRef.current) return

    const mouseX = mouseRef.current.x
    // Pequeno ajuste para a altura do pinguim na tela inicial
    const mouseY = mouseRef.current.y - 0.2

    // Com o modelo alinhado para +Z (virado para a câmera):
    // targetRotationY: rotação no pescoço (olhar esquerda / direita)
    // targetRotationX: rotação no bico (olhar para cima / baixo)
    const targetRotationY = mouseX * 0.65
    const targetRotationX = -mouseY * 0.45
    const targetRotationZ = mouseX * -0.05

    headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetRotationY, 0.08)
    headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetRotationX, 0.08)
    headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, targetRotationZ, 0.08)

    const targetScaleY = blink ? 0.02 : 0.124; 

    leftEyeRef.current.scale.y = THREE.MathUtils.lerp(leftEyeRef.current.scale.y, targetScaleY, 0.4)
    rightEyeRef.current.scale.y = THREE.MathUtils.lerp(rightEyeRef.current.scale.y, targetScaleY, 0.4)

    leftEyeRef.current.scale.x = leftEyeRef.current.scale.z = 0.124
    rightEyeRef.current.scale.x = rightEyeRef.current.scale.z = 0.124
  })

  return (
    <group {...props} dispose={null}>
      {/* Grupo com rotação livre para mirar no cursor */}
      <group ref={headRef}>
        {/* Alinhamento de base: gira -90° no eixo Y para o bico (+X) apontar para a câmera (+Z) */}
        <group rotation={[0, -Math.PI / 2, 0]}>
          <mesh
            castShadow
            receiveShadow
            geometry={nodes.Cubo.geometry}
            material={materials.bico} 
            position={[0.832, -0.287, 0.168]}
            scale={0.325}
          />
          <mesh
            castShadow
            receiveShadow
            geometry={nodes.Cubo001.geometry}
            material={materials.Materiais}
          />
          <mesh
            ref={leftEyeRef}
            castShadow
            receiveShadow
            geometry={nodes.Cubo002.geometry}
            material={materials.olho}
            position={[0.748, 0.106, 0.328]}
            rotation={[0, 0, 0.122]}
          />
          <mesh
            ref={rightEyeRef}
            castShadow
            receiveShadow
            geometry={nodes.Cubo003.geometry}
            material={materials.olho}
            position={[0.748, 0.106, -0.356]}
            rotation={[0, 0, 0.122]}
          />
        </group>
      </group>
    </group>
  )
}

useGLTF.preload(MODEL_PATH)
