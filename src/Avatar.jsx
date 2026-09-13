import React, { useRef, useState, useEffect } from 'react'
import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function Avatar(props) {
  const { nodes, materials } = useGLTF('/penguin_avatar.glb')
  
  const headRef = useRef()
  const leftEyeRef = useRef()
  const rightEyeRef = useRef()
  const [blink, setBlink] = useState(false)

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

  useFrame((state) => {
    if (!headRef.current || !leftEyeRef.current || !rightEyeRef.current) return

    const mouseX = state.mouse.x
    const mouseY = state.mouse.y

    // In the GLTF model, the penguin's beak points along +X.
    // A base rotation of -Math.PI / 2 aligns +X with +Z (facing the camera directly).
    const targetRotationY = (mouseX * 0.6) - (Math.PI / 2) 
    const targetRotationX = -mouseY * 0.5

    headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetRotationY, 0.08)
    headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetRotationX, 0.08)

    const targetScaleY = blink ? 0.02 : 0.124; 

    leftEyeRef.current.scale.y = THREE.MathUtils.lerp(leftEyeRef.current.scale.y, targetScaleY, 0.4)
    rightEyeRef.current.scale.y = THREE.MathUtils.lerp(rightEyeRef.current.scale.y, targetScaleY, 0.4)

    leftEyeRef.current.scale.x = leftEyeRef.current.scale.z = 0.124
    rightEyeRef.current.scale.x = rightEyeRef.current.scale.z = 0.124
  })

  return (
    <group {...props} dispose={null} ref={headRef}>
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
  )
}

useGLTF.preload('/penguin_avatar.glb')
