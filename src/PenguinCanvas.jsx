import React, { Suspense, useState, useCallback, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { Avatar } from './Avatar';
import { useLanguage } from './context/LanguageContext';

const DIALOGUES = {
  pt: {
    intro: "E aí! Seja bem-vindo ao meu portfólio! 🐧",
    hero: "Especialista em Cloud, DevOps e Automação! ⚡",
    projects: "Dá uma olhada nesses projetos em destaque! 🚀",
    work: "Aqui está minha trajetória profissional! ☁️",
    about: "Bora construir soluções resilientes juntos? 💻",
    contact: "Gostou? Me manda uma mensagem ali embaixo! 📬",
    clicks: [
      "Oi! 👋",
      "Fui modelado no Blender especialmente pro site!",
      "Foco total em AWS, Kubernetes e automação! ⚡",
      "Precisa de ajuda com Cloud ou DevOps? Conta comigo!",
      "Curtiu o efeito de scroll? Deslizo suave pela tela! ❄️",
      "Docker, Terraform, CI/CD... adoro infraestrutura!"
    ]
  },
  en: {
    intro: "Hey! Welcome to my portfolio! 🐧",
    hero: "Specializing in Cloud, DevOps & Automation! ⚡",
    projects: "Check out these featured projects! 🚀",
    work: "Here is my career journey in Tech & Cloud! ☁️",
    about: "Let's build resilient solutions together! 💻",
    contact: "Liked it? Send me a message below! 📬",
    clicks: [
      "Hi there! 👋",
      "I was modeled right in Blender for this site!",
      "Laser focused on AWS, Kubernetes and automation! ⚡",
      "Need help with Cloud or DevOps? Let's connect!",
      "Enjoying the scroll physics? Smooth as ice! ❄️",
      "Docker, Terraform, CI/CD... love infrastructure!"
    ]
  }
};

export default function PenguinCanvas() {
  const { language } = useLanguage();
  const [bubbleMessage, setBubbleMessage] = useState('');
  const [bubbleVisible, setBubbleVisible] = useState(false);
  const [bubbleAlign, setBubbleAlign] = useState('center');
  const bubbleTimerRef = useRef(null);
  const clickIndexRef = useRef(0);
  const triggerWaveRef = useRef(null);
  const anchorRef = useRef(null);
  const alignRef = useRef('center');

  const showSpeechBubble = useCallback((text, duration = 3200) => {
    if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
    setBubbleMessage(text);
    setBubbleVisible(true);
    bubbleTimerRef.current = setTimeout(() => {
      setBubbleVisible(false);
    }, duration);
  }, []);

  const handlePenguinClick = useCallback(() => {
    if (triggerWaveRef.current) {
      triggerWaveRef.current();
    }
    const list = DIALOGUES[language]?.clicks || DIALOGUES.pt.clicks;
    const msg = list[clickIndexRef.current % list.length];
    clickIndexRef.current += 1;
    showSpeechBubble(msg, 3200);
  }, [language, showSpeechBubble]);

  const handleSectionChange = useCallback((section) => {
    const dict = DIALOGUES[language] || DIALOGUES.pt;
    if (dict[section]) {
      showSpeechBubble(dict[section], 2600);
    }
  }, [language, showSpeechBubble]);

  const updateHeadPosition = useCallback((x, y) => {
    if (anchorRef.current) {
      anchorRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    }
    const align = x > window.innerWidth * 0.65 ? 'right' : x < window.innerWidth * 0.35 ? 'left' : 'center';
    if (alignRef.current !== align) {
      alignRef.current = align;
      setBubbleAlign(align);
    }
  }, []);

  return (
    <>
      {/* 3D WebGL Canvas Layer */}
      <div 
        className="fixed inset-0 pointer-events-none z-20 overflow-hidden"
        aria-hidden="true"
      >
        <Canvas
          className="w-full h-full pointer-events-none"
          camera={{ position: [0, 0, 4.5], fov: 35 }}
          eventSource={typeof document !== 'undefined' ? document.body : undefined}
          dpr={[1, 2]}
          onCreated={(state) => {
            state.setEvents({
              compute: (event, state) => {
                const rect = state.gl.domElement.getBoundingClientRect();
                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;
                state.pointer.set((x / rect.width) * 2 - 1, -(y / rect.height) * 2 + 1);
                state.raycaster.setFromCamera(state.pointer, state.camera);
              }
            });
          }}
        >
          <ambientLight intensity={1.8} />
          <spotLight 
            position={[10, 10, 10]} 
            angle={0.2} 
            penumbra={1} 
            intensity={2} 
            color="#ffffff" 
          />
          <pointLight position={[-10, 5, -5]} intensity={1.2} color="#d2ff00" />
          <pointLight position={[5, -5, 5]} intensity={0.8} color="#00e5ff" />
          <Suspense fallback={null}>
            <Avatar 
              onHeadPositionUpdate={updateHeadPosition}
              onPenguinClick={handlePenguinClick}
              onSectionChange={handleSectionChange}
              registerTriggerWave={(fn) => { triggerWaveRef.current = fn; }}
            />
            <Environment preset="night" />
          </Suspense>
        </Canvas>
      </div>

      {/* Interactive Anchor Container in 2D DOM (z-40 ensures it's above main and below navbar z-50) */}
      <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
        <div 
          ref={anchorRef} 
          className="absolute top-0 left-0 pointer-events-none will-change-transform"
        >
          {/* Clickable penguin hitbox with .cursor-target for TargetCursor */}
          <div
            onClick={handlePenguinClick}
            className="w-28 h-36 -translate-x-1/2 translate-y-3 rounded-full pointer-events-auto cursor-target cursor-pointer"
            title={language === 'pt' ? 'Clique para interagir com o pinguim!' : 'Click to interact with the penguin!'}
            aria-label="Penguin Avatar"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                handlePenguinClick();
              }
            }}
          />

          {/* Floating Speech Bubble with Smart Screen Alignment */}
          <div
            className={`absolute bottom-full -mb-3 flex flex-col pointer-events-none select-none transition-all duration-300 ease-out ${
              bubbleAlign === 'right'
                ? 'right-0 items-end translate-x-6'
                : bubbleAlign === 'left'
                ? 'left-0 items-start -translate-x-6'
                : 'left-1/2 -translate-x-1/2 items-center'
            } ${
              bubbleVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75 pointer-events-none'
            }`}
          >
            <div className="bg-[#0e1117]/95 border border-[#d2ff00]/60 text-[#d2ff00] text-xs font-mono font-bold px-3.5 py-1.5 rounded-full shadow-[0_0_20px_rgba(210,255,0,0.35)] backdrop-blur-md whitespace-nowrap flex items-center gap-1.5 pointer-events-auto">
              <span>{bubbleMessage}</span>
            </div>
            <div className={`w-2.5 h-2.5 bg-[#0e1117] border-r border-b border-[#d2ff00]/60 rotate-45 -mt-1.5 ${
              bubbleAlign === 'right' ? 'mr-6' : bubbleAlign === 'left' ? 'ml-6' : ''
            }`} />
          </div>
        </div>
      </div>
    </>
  );
}
