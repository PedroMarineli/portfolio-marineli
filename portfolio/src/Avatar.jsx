import React, { useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber' 
import * as THREE from 'three' 

export function Avatar(props) {
  const { nodes, materials } = useGLTF('/avatar.glb')
  const headRef = useRef()

  useFrame((state) => {
    if (!headRef.current) return

    const mouseX = state.mouse.x
    const mouseY = state.mouse.y

    const targetRotationY = (mouseX * 0.5) + Math.PI
    const targetRotationX = -mouseY * 0.5

    headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetRotationY, 0.1)
    headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetRotationX, 0.1)
  })

  return (
    <group {...props} dispose={null} ref={headRef}>
      <group rotation={[-1.571, 0, 0]} scale={0.208}>
        <mesh geometry={nodes.Plano_1.geometry} material={materials.Materiais} />
        <mesh geometry={nodes.Plano_2.geometry} material={materials.Material} />
        <mesh geometry={nodes.Plano_3.geometry} material={nodes.Plano_3.material} />
        <mesh geometry={nodes.Plano_4.geometry} material={materials['Material.002']} />
        <mesh geometry={nodes.Plano_5.geometry} material={materials['Materiais.005']} />
        <mesh geometry={nodes.Plano_6.geometry} material={materials['Material.001']} />
        <mesh geometry={nodes.Plano_7.geometry} material={materials['Materiais.001']} />
      </group>
    </group>
  )
}

useGLTF.preload('/avatar.glb')