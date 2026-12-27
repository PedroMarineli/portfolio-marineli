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

    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }
        if (rotatingTextRef.current) {
            const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            gsap.killTweensOf(rotatingTextRef.current);
            if (prefersReduced) {
                gsap.fromTo(
                    rotatingTextRef.current,
                    { opacity: 0 },
                    { opacity: 1, duration: 0.2, ease: "power2.out" }
                );
            } else {
                gsap.fromTo(
                    rotatingTextRef.current,
                    { y: 18, opacity: 0, filter: "blur(2px)" },
                    { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.36, ease: "power3.out" }
                );
            }
        }
    }, [currentSkillIndex]);

    useEffect(() => {
        const skills = t.hero.skills;
        if (!skills || skills.length <= 1) return;

        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) return;

        const interval = setInterval(() => {
            if (document.hidden || !rotatingTextRef.current) return;

            gsap.killTweensOf(rotatingTextRef.current);
            gsap.to(rotatingTextRef.current, {
                y: -14,
                opacity: 0,
                filter: "blur(2px)",
                duration: 0.24,
                ease: "power2.out",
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
        const mm = gsap.matchMedia();

        mm.add("(prefers-reduced-motion: no-preference)", () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: heroRef.current,
                    start: "top 68%",
                    toggleActions: "play none none none",
                }
            });

            tl.fromTo(".hero-intro-text",
                { y: 16, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" }
            )
            .fromTo(".hero-skills-rotator",
                { y: 14, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.48, ease: "power3.out" },
                "-=0.25"
            )
            .fromTo(".hero-desc-text",
                { y: 14, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" },
                "-=0.25"
            )
            .fromTo(".hero-cta-btn",
                { y: 12, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.08, duration: 0.4, ease: "power3.out" },
                "-=0.22"
            );
        });

        return () => mm.revert();
    }, { scope: heroRef });

    return (
        <section ref={heroRef} className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center pt-12 sm:pt-16 pb-10 sm:pb-14 px-4" id="home">
            {/* 3D Interactive Penguin Avatar Canvas */}
            <div className="w-full h-[260px] sm:h-[300px] md:h-[340px] relative z-0 flex items-center justify-center pointer-events-none">
                <CanvasErrorBoundary>
                    <Canvas
                        camera={{ position: [0, 0, 4.2], fov: 35 }}
                        dpr={[1, 2]}
                    >
                        <ambientLight intensity={1.35} />
                        <spotLight position={[10, 10, 10]} angle={0.22} penumbra={1} intensity={1.85} color="#ffffff" />
                        <pointLight position={[-10, 5, -5]} intensity={0.9} color="#d2ff00" />
                        <pointLight position={[5, -5, 5]} intensity={0.45} color="#7dd3fc" />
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

            {/* Central Narrative Content */}
            <div className="text-center z-10 relative pointer-events-auto w-full max-w-4xl px-4 sm:px-6 mt-1 sm:mt-2">
                <div className="flex flex-col items-center space-y-2.5 sm:space-y-3">
                    <p className="hero-intro-text font-body text-base sm:text-xl md:text-2xl text-slate-300 tracking-tight">
                        {t.hero.specialize}
                    </p>

                    <div className="hero-skills-rotator h-14 sm:h-16 md:h-[4.5rem] flex items-center justify-center overflow-hidden w-full px-2">
                        <span
                            ref={rotatingTextRef}
                            className="font-display font-extrabold text-xl sm:text-2xl md:text-[1.85rem] lg:text-[2.25rem] text-[#d2ff00] uppercase tracking-[-0.025em] inline-block will-change-transform text-center px-3 whitespace-nowrap"
                        >
                            {currentSkill}
                        </span>
                    </div>

                    <p className="hero-desc-text font-body text-sm sm:text-base md:text-lg text-slate-400 max-w-xl mx-auto leading-relaxed">
                        {t.hero.nextLevel}
                    </p>

                    {/* Primary & Secondary CTAs */}
                    <div className="flex flex-wrap items-center justify-center gap-3.5 pt-3 sm:pt-5">
                        <a
                            href="#projects"
                            className="hero-cta-btn btn-tactile group min-h-[44px] px-7 py-3 bg-[#d2ff00] hover:bg-[#dff94d] text-[#08090b] font-display font-extrabold text-xs uppercase tracking-[0.12em] rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.45)] cursor-target inline-flex items-center gap-2.5"
                        >
                            <span>{t.hero.ctaProjects}</span>
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.25"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                                className="transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5"
                            >
                                <path d="M5 12h14" />
                                <path d="m12 5 7 7-7 7" />
                            </svg>
                        </a>
                        <a
                            href="#contact"
                            className="hero-cta-btn btn-tactile min-h-[44px] px-7 py-3 border border-white/[0.14] hover:border-[#d2ff00]/50 text-slate-100 hover:text-[#d2ff00] font-display font-extrabold text-xs uppercase tracking-[0.12em] rounded-full bg-white/[0.03] hover:bg-[#d2ff00]/[0.06] cursor-target inline-flex items-center"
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
