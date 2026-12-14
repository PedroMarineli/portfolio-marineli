import React, { useRef, useState, useEffect } from 'react';
import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const RAW_BASE = import.meta.env.BASE_URL || '/';
const BASE_URL = RAW_BASE.endsWith('/') ? RAW_BASE : `${RAW_BASE}/`;
const MODEL_PATH = `${BASE_URL}penguin_avatar.glb`;

export function Avatar(props) {
  const { nodes, materials } = useGLTF(MODEL_PATH);

  const headRef = useRef();
  const leftEyeRef = useRef();
  const rightEyeRef = useRef();
  const [blink, setBlink] = useState(false);

  const mouseRef = useRef({ x: 0, y: 0 });
  const prefersReducedRef = useRef(false);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    prefersReducedRef.current = motionQuery.matches;

    const handleMotionChange = (e) => {
      prefersReducedRef.current = e.matches;
    };

    const handlePointerMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      mouseRef.current.x = x;
      mouseRef.current.y = y;
    };

    motionQuery.addEventListener('change', handleMotionChange);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  useEffect(() => {
    let outerTimeoutId;
    let innerTimeoutId;
    let isCancelled = false;

    const triggerBlink = () => {
      const nextBlinkTime = Math.random() * 4000 + 2200;

      outerTimeoutId = setTimeout(() => {
        if (isCancelled) return;
        setBlink(true);
        innerTimeoutId = setTimeout(() => {
          if (isCancelled) return;
          setBlink(false);
          triggerBlink();
        }, 140);
      }, nextBlinkTime);
    };

    triggerBlink();
    return () => {
      isCancelled = true;
      clearTimeout(outerTimeoutId);
      clearTimeout(innerTimeoutId);
    };
  }, []);

  useFrame((state, delta) => {
    if (!headRef.current || !leftEyeRef.current || !rightEyeRef.current) return;

    const dt = Math.min(delta, 0.05);
    const headDamp = 1 - Math.exp(-7 * dt);
    const eyeDamp = 1 - Math.exp(-24 * dt);
    const motionScale = prefersReducedRef.current ? 0.3 : 1;

    const mouseX = mouseRef.current.x;
    const mouseY = mouseRef.current.y - 0.2;

    const targetRotationY = mouseX * 0.65 * motionScale;
    const targetRotationX = -mouseY * 0.45 * motionScale;
    const targetRotationZ = mouseX * -0.05 * motionScale;

    headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetRotationY, headDamp);
    headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetRotationX, headDamp);
    headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, targetRotationZ, headDamp);

    if (!prefersReducedRef.current) {
      headRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.4) * 0.03;
    } else {
      headRef.current.position.y = 0;
    }

    const targetScaleY = blink ? 0.02 : 0.124;

    leftEyeRef.current.scale.y = THREE.MathUtils.lerp(leftEyeRef.current.scale.y, targetScaleY, eyeDamp);
    rightEyeRef.current.scale.y = THREE.MathUtils.lerp(rightEyeRef.current.scale.y, targetScaleY, eyeDamp);

    leftEyeRef.current.scale.x = leftEyeRef.current.scale.z = 0.124;
    rightEyeRef.current.scale.x = rightEyeRef.current.scale.z = 0.124;
  });

  return (
    <group {...props} dispose={null}>
      <group ref={headRef}>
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
  );
}

useGLTF.preload(MODEL_PATH);
