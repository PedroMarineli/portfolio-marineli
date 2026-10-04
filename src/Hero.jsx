"use client"; 

import { Component, Suspense, useRef, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Avatar } from './Avatar'; 
import Loader from './Loader';
import { useLanguage } from './context/LanguageContext';

class CanvasErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }
    static getDerivedStateFromError() {
        return { hasError: true };
    }
    componentDidCatch(error, info) {
        console.error("3D Canvas Error:", error, info);
    }
    render() {
        if (this.state.hasError) {
            return null;
        }
        return this.props.children;
    }
}

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
    const heroRef = useRef(null);
    const { t } = useLanguage();
    const [currentSkillIndex, setCurrentSkillIndex] = useState(0);
    const rotatingTextRef = useRef(null);
    const isFirstRender = useRef(true);

    // Anima a entrada da próxima habilidade após a atualização do estado
    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }
        if (rotatingTextRef.current) {
            gsap.killTweensOf(rotatingTextRef.current);
            gsap.fromTo(
                rotatingTextRef.current,
                { y: 24, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" }
            );
        }
    }, [currentSkillIndex]);

    // Intervalo para alternar suavemente entre as habilidades da lista
    useEffect(() => {
        const skills = t.hero.skills;
        if (!skills || skills.length <= 1) return;

        const interval = setInterval(() => {
            if (!rotatingTextRef.current) return;

            gsap.killTweensOf(rotatingTextRef.current);
            gsap.to(rotatingTextRef.current, {
                y: -24,
                opacity: 0,
                duration: 0.35,
                ease: "power2.in",
                onComplete: () => {
                    setCurrentSkillIndex((prev) => (prev + 1) % skills.length);
                }
            });
        }, 2800);

        return () => clearInterval(interval);
    }, [t.hero.skills]);

    const currentSkill = (t.hero.skills && t.hero.skills.length > 0)
        ? t.hero.skills[currentSkillIndex % t.hero.skills.length]
        : "";
    
    useGSAP(() => {
        // Animação de entrada disparada no momento exato em que o Hero entra na tela
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: heroRef.current,
                start: "top 65%",
                toggleActions: "play none none none",
            }
        });

        tl.fromTo(".hero-intro-text",
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" }
        )
        .fromTo(".hero-skills-rotator",
            { scale: 0.9, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(1.7)" },
            "-=0.25"
        )
        .fromTo(".hero-desc-text",
            { y: 15, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" },
            "-=0.25"
        )
        .fromTo(".hero-cta-btn",
            { scale: 0.8, opacity: 0 },
            { scale: 1, opacity: 1, stagger: 0.1, duration: 0.45, ease: "back.out(2)" },
            "-=0.2"
        );

    }, { scope: heroRef });

    return (
        <section ref={heroRef} className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center pt-12 sm:pt-16 pb-10 sm:pb-14 px-4" id="home">
            {/* 3D Interactive Penguin Avatar Canvas (Segue o mouse em toda a tela) */}
            <div className="w-full h-[260px] sm:h-[300px] md:h-[340px] relative z-0 flex items-center justify-center pointer-events-none">
                <CanvasErrorBoundary>
                    <Canvas 
                        camera={{ position: [0, 0, 4.2], fov: 35 }} 
                        dpr={[1, 2]}
                    >
                        <ambientLight intensity={1.8} />
                        <spotLight position={[10, 10, 10]} angle={0.2} penumbra={1} intensity={2} color="#ffffff" />
                        <pointLight position={[-10, 5, -5]} intensity={1.2} color="#d2ff00" />
                        <pointLight position={[5, -5, 5]} intensity={0.8} color="#00e5ff" />
                        <Suspense fallback={<Loader />}>
                            <Avatar 
                                position={[0, -0.05, 0]} 
                                scale={0.85} 
                            />
                            <Environment preset="night" />
                        </Suspense>
                    </Canvas>
                </CanvasErrorBoundary>
            </div>

            {/* Conteúdo Narrativo Central */}
            <div className="text-center z-10 relative pointer-events-auto w-full max-w-5xl px-4 sm:px-6 mt-1 sm:mt-2"> 
                <div className="flex flex-col items-center space-y-2 sm:space-y-3"> 
                    <p className="hero-intro-text font-questrial text-base sm:text-xl md:text-2xl text-slate-200 drop-shadow-md tracking-wide">
                        {t.hero.specialize}
                    </p>

                    <div className="hero-skills-rotator h-14 sm:h-16 md:h-18 flex items-center justify-center overflow-hidden w-full px-4">
                        <span
                            ref={rotatingTextRef}
                            className="font-display font-black text-lg sm:text-xl md:text-2xl lg:text-[1.85rem] xl:text-[2.15rem] text-transparent bg-clip-text bg-gradient-to-r from-[#d2ff00] via-white to-slate-200 uppercase tracking-tight inline-block will-change-transform text-center px-4 whitespace-nowrap"
                        >
                            {currentSkill}
                        </span>
                    </div>

                    <p className="hero-desc-text font-questrial text-sm sm:text-base md:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
                        {t.hero.nextLevel}
                    </p>

                    {/* Botões de Ação */}
                    <div className="flex flex-wrap items-center justify-center gap-4 pt-2 sm:pt-4">
                        <a 
                            href="#projects" 
                            className="hero-cta-btn px-7 py-3.5 bg-[#d2ff00] hover:bg-[#e0ff33] text-[#08090b] font-display font-black text-xs uppercase tracking-wider rounded-full transition-all shadow-[0_0_20px_rgba(210,255,0,0.3)] hover:shadow-[0_0_30px_rgba(210,255,0,0.5)] hover:scale-105 active:scale-95 cursor-target flex items-center gap-2"
                        >
                            <span>{t.hero.ctaProjects}</span>
                            <span>→</span>
                        </a>
                        <a 
                            href="#about" 
                            className="hero-cta-btn px-7 py-3.5 border border-white/20 hover:border-[#d2ff00]/60 text-white hover:text-[#d2ff00] font-display font-black text-xs uppercase tracking-wider rounded-full transition-all bg-white/[0.03] hover:bg-[#d2ff00]/5 hover:scale-105 active:scale-95 cursor-target flex items-center"
                        >
                            <span>{t.hero.ctaContact}</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
