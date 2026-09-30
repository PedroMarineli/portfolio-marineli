import React, { useRef, useState, useEffect, useCallback, useMemo } from 'react'
import { useGLTF, useAnimations } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

export function Avatar({
  onHeadPositionUpdate,
  onPenguinClick,
  onSectionChange,
  registerTriggerWave,
  ...props
}) {
  const group = useRef()
  const { scene, nodes, animations } = useGLTF('/penguin_avatar.glb')
  const { actions } = useAnimations(animations, group)
  const { width, height } = useThree((state) => state.viewport)

  const [blink, setBlink] = useState(false)
  const [currentSection, setCurrentSection] = useState('intro')
  const jumpOffset = useRef(0)

  // Scroll velocity tracking via vanilla JS
  const scrollVelocityRef = useRef(0)
  const lastScrollYRef = useRef(0)
  const lastTimeRef = useRef(typeof performance !== 'undefined' ? performance.now() : Date.now())

  // Projected head position cache
  const headVector = useMemo(() => new THREE.Vector3(), [])

  // Detect mobile viewport
  const isMobile = useMemo(() => {
    if (typeof window === 'undefined') return false
    return window.innerWidth <= 768
  }, [width])

  // Start Idle breathing animation on mount
  useEffect(() => {
    if (actions?.Idle) {
      actions.Idle.reset().fadeIn(0.5).play()
    }
  }, [actions])

  // Wave crossfade back to Idle
  useEffect(() => {
    const waveAction = actions?.Wave
    if (!waveAction) return

    const mixer = waveAction.getMixer()
    const handleFinished = (e) => {
      if (e.action === waveAction) {
        actions.Idle?.reset().fadeIn(0.3).play()
      }
    }

    mixer.addEventListener('finished', handleFinished)
    return () => mixer.removeEventListener('finished', handleFinished)
  }, [actions])

  // Organic blinking interval
  useEffect(() => {
    let timeoutId
    const triggerBlink = () => {
      const nextBlinkTime = Math.random() * 4000 + 2000
      timeoutId = setTimeout(() => {
        setBlink(true)
        setTimeout(() => {
          setBlink(false)
          triggerBlink()
        }, 150)
      }, nextBlinkTime)
    }

    triggerBlink()
    return () => clearTimeout(timeoutId)
  }, [])

  // Trigger Wave animation and joyful reaction
  const triggerWave = useCallback(() => {
    if (actions?.Wave) {
      actions.Wave.reset().setLoop(THREE.LoopOnce, 1)
      actions.Wave.clampWhenFinished = false
      actions.Wave.fadeIn(0.15).play()
    }
    jumpOffset.current = 0.22
  }, [actions])

  // Register triggerWave to parent
  useEffect(() => {
    if (registerTriggerWave) {
      registerTriggerWave(triggerWave)
    }
  }, [registerTriggerWave, triggerWave])

  // Scroll listener for section detection and scroll velocity calculation
  useEffect(() => {
    let lastSection = 'intro'

    const handleScroll = () => {
      const now = typeof performance !== 'undefined' ? performance.now() : Date.now()
      const scrollY = window.scrollY || document.documentElement.scrollTop
      const dt = Math.max(now - lastTimeRef.current, 1)
      const dy = scrollY - lastScrollYRef.current

      scrollVelocityRef.current = (dy / dt) * 1000
      lastScrollYRef.current = scrollY
      lastTimeRef.current = now

      // Section midpoint calculation
      const mid = scrollY + window.innerHeight * 0.45

      const contact = document.getElementById('contact')
      const about = document.getElementById('about')
      const work = document.getElementById('work')
      const projects = document.getElementById('projects')
      const home = document.getElementById('home')

      let section = 'intro'
      if (contact && mid >= contact.offsetTop) {
        section = 'contact'
      } else if (about && mid >= about.offsetTop) {
        section = 'about'
      } else if (work && mid >= work.offsetTop) {
        section = 'work'
      } else if (projects && mid >= projects.offsetTop) {
        section = 'projects'
      } else if (home && mid >= home.offsetTop) {
        section = 'home'
      } else {
        section = 'intro'
      }

      if (section !== lastSection) {
        lastSection = section
        setCurrentSection(section)

        if (section === 'contact') {
          triggerWave()
        }

        if (onSectionChange) {
          onSectionChange(section)
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [triggerWave, onSectionChange])

  // Frame loop: fluid interpolation, velocity banking, mouse tracking, 2D screen projection
  useFrame((state) => {
    if (!group.current) return

    // Calculate section targets
    let targetX = 0
    let targetY = 0.55
    let targetZ = 0
    let targetScale = 0.36
    let targetRotX = 0
    let targetRotY = 0
    let targetRotZ = 0

    const sideOffsetDesktop = Math.min(width * 0.42, 2.35)
    const sideOffsetMobile = width * 0.38

    switch (currentSection) {
      case 'intro':
        // Beside the Intro card on the right
        targetX = isMobile ? sideOffsetMobile : sideOffsetDesktop
        targetY = isMobile ? 0.8 : 0.35
        targetZ = 0.1
        targetScale = isMobile ? 0.26 : 0.32
        targetRotY = -0.4
        break

      case 'home':
        // Perfectly nested inside the Hero slot above texts
        targetX = 0
        targetY = isMobile ? 0.52 : 0.46
        targetZ = 0
        targetScale = isMobile ? 0.30 : 0.36
        targetRotY = 0
        break

      case 'projects':
        // Right margin beside project cards
        targetX = isMobile ? sideOffsetMobile : sideOffsetDesktop
        targetY = isMobile ? -height * 0.32 : 0.05
        targetZ = 0.15
        targetScale = isMobile ? 0.24 : 0.30
        targetRotY = -0.45
        break

      case 'work':
        // Left margin beside experience timeline
        targetX = isMobile ? -sideOffsetMobile : -sideOffsetDesktop
        targetY = isMobile ? -height * 0.32 : 0.05
        targetZ = 0.15
        targetScale = isMobile ? 0.24 : 0.30
        targetRotY = 0.45
        break

      case 'about':
        // Right margin beside about details
        targetX = isMobile ? sideOffsetMobile : sideOffsetDesktop
        targetY = isMobile ? -height * 0.32 : -0.05
        targetZ = 0.15
        targetScale = isMobile ? 0.24 : 0.30
        targetRotY = -0.4
        break

      case 'contact':
        // Floating beside the contact section
        targetX = isMobile ? sideOffsetMobile : sideOffsetDesktop
        targetY = isMobile ? -0.7 : -0.55
        targetZ = 0.2
        targetScale = isMobile ? 0.28 : 0.34
        targetRotY = -0.25
        break

      default:
        break
    }

    // Decay velocity smoothly
    scrollVelocityRef.current = THREE.MathUtils.lerp(scrollVelocityRef.current, 0, 0.08)
    const vel = scrollVelocityRef.current
    const diveTiltX = THREE.MathUtils.clamp(vel * -0.00018, -0.3, 0.3)
    const diveBankZ = THREE.MathUtils.clamp(vel * -0.00006, -0.12, 0.12)

    // Gentle jump decay
    jumpOffset.current = THREE.MathUtils.lerp(jumpOffset.current, 0, 0.08)

    // Subtle idle breathing bob
    const time = state.clock.getElapsedTime()
    const idleBobY = Math.sin(time * 2.2) * 0.02

    // Final positions
    const finalY = targetY + jumpOffset.current + idleBobY + diveTiltX * 0.12
    group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, targetX, 0.07)
    group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, finalY, 0.07)
    group.current.position.z = THREE.MathUtils.lerp(group.current.position.z, targetZ, 0.07)

    // Mouse tracking blend
    const mouseX = state.mouse.x
    const mouseY = state.mouse.y
    const finalRotX = targetRotX - mouseY * 0.35 + diveTiltX
    const finalRotY = targetRotY + mouseX * 0.45
    const finalRotZ = targetRotZ + diveBankZ

    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, finalRotX, 0.07)
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, finalRotY, 0.07)
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, finalRotZ, 0.07)

    // Smooth scale interpolation (always positive, never 0)
    const currentScale = group.current.scale.x
    const newScale = THREE.MathUtils.lerp(currentScale, targetScale, 0.08)
    group.current.scale.set(newScale, newScale, newScale)

    // Organic eye blinking
    const targetScaleY = blink ? 0.05 : 1.0
    if (nodes?.Eye_L) {
      nodes.Eye_L.scale.y = THREE.MathUtils.lerp(nodes.Eye_L.scale.y, targetScaleY, 0.4)
    }
    if (nodes?.Eye_R) {
      nodes.Eye_R.scale.y = THREE.MathUtils.lerp(nodes.Eye_R.scale.y, targetScaleY, 0.4)
    }

    // Project 3D head position to 2D screen coordinates for speech bubble and hotspot
    if (onHeadPositionUpdate) {
      headVector.set(0, 1.25, 0)
      headVector.applyMatrix4(group.current.matrixWorld)
      headVector.project(state.camera)
      const screenX = ((headVector.x + 1) * window.innerWidth) / 2
      const screenY = ((-headVector.y + 1) * window.innerHeight) / 2
      onHeadPositionUpdate(screenX, screenY, true)
    }
  })

  return (
    <group 
      ref={group} 
      {...props} 
      dispose={null}
      onClick={(e) => {
        e.stopPropagation()
        if (onPenguinClick) onPenguinClick()
      }}
    >
      <primitive object={scene} />
    </group>
  )
}

useGLTF.preload('/penguin_avatar.glb')
