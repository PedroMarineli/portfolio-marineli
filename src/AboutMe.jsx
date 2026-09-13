import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import introImage from './assets/intro.png';
import { useLanguage } from "./context/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const AboutMe = () => {
    const containerRef = useRef(null);
    const roleRef = useRef(null);
    const { t } = useLanguage();

    const fullName = "Pedro Henrique Marineli de Oliveira";
    const nameWords = fullName.split(" ");

    useGSAP(() => {
        // ==========================================
        // 1. ENTRADA ESCALONADA (ScrollTrigger)
        // ==========================================
        const masterTl = gsap.timeline({
            scrollTrigger: {
                trigger: ".about-content-wrapper",
                start: "top 80%",
                toggleActions: "play none none none",
            }
        });

        // 1.1 Traço verde vertical surge crescendo (scaleY: 0 para 1)
        masterTl.fromTo(".about-title-bar", 
            { scaleY: 0, transformOrigin: "top" },
            { scaleY: 1, duration: 0.6, ease: "power3.out" }
        )
        // 1.2 Título da Seção
        .fromTo(".about-title-text",
            { x: -20, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.5, ease: "power3.out" },
            "-=0.4"
        )
        // 1.3 Split de texto nas letras do nome (yPercent: 100, opacity: 0, stagger: 0.025)
        .fromTo(".name-char",
            { yPercent: 100, opacity: 0 },
            { yPercent: 0, opacity: 1, stagger: 0.025, duration: 0.5, ease: "power3.out" },
            "-=0.3"
        )
        // 1.4 Badges em cascata com overshoot elástico (back.out)
        .fromTo(".about-badge",
            { scale: 0.4, opacity: 0, y: 15 },
            { scale: 1, opacity: 1, y: 0, stagger: 0.04, duration: 0.45, ease: "back.out(1.8)" },
            "-=0.2"
        )
        // 1.5 Parágrafos com fade-in suave subindo 20px
        .fromTo(".about-paragraph",
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.15, duration: 0.7, ease: "power3.out" },
            "-=0.3"
        );

        // ==========================================
        // 2. EFEITO "SCRAMBLE / TERMINAL" NO SUBTÍTULO
        // ==========================================
        const targetRole = (t.about.role || "DevOps & Platform Engineer").toUpperCase();
        const scrambleChars = "$#!<>_/*[]012XABCDEF-";
        const scrambleObj = { progress: 0 };

        ScrollTrigger.create({
            trigger: ".about-role-wrapper",
            start: "top 85%",
            onEnter: () => {
                gsap.fromTo(scrambleObj, 
                    { progress: 0 },
                    {
                        progress: 1,
                        duration: 1.2,
                        ease: "power2.out",
                        onUpdate: () => {
                            const total = targetRole.length;
                            const resolved = Math.floor(scrambleObj.progress * total);
                            let output = "";
                            for (let i = 0; i < total; i++) {
                                if (i < resolved) {
                                    output += targetRole[i];
                                } else if (targetRole[i] === " ") {
                                    output += " ";
                                } else {
                                    output += scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
                                }
                            }
                            if (roleRef.current) roleRef.current.textContent = output;
                        }
                    }
                );
            }
        });

        // ==========================================
        // 3. ACTIVE STATUS PULSANTE
        // ==========================================
        gsap.to(".about-status-dot", {
            scale: 1.3,
            boxShadow: "0 0 16px rgba(210, 255, 0, 0.9)",
            repeat: -1,
            yoyo: true,
            duration: 1.1,
            ease: "sine.inOut"
        });

    }, { scope: containerRef, dependencies: [t.about.role] });

    return (
        <section ref={containerRef} className="min-h-screen flex flex-col items-center justify-center py-24 px-4 sm:px-8 max-w-7xl mx-auto w-full overflow-hidden" id="about">
            
            {/* Título com Traço Verde Animado */}
            <div className="flex items-center gap-4 self-start mb-12">
                <div 
                    className="about-title-bar w-1.5 h-10 sm:h-12 bg-[#d2ff00] rounded-full origin-top" 
                    aria-hidden="true"
                />
                <h2 className="about-title-text text-3xl sm:text-4xl md:text-5xl font-black font-display text-white uppercase tracking-tight">
                    {t.about.title}
                </h2>
            </div>
            
            <div className="about-content-wrapper flex flex-col lg:flex-row items-center lg:items-start gap-12 lg:gap-16 w-full">
                
                {/* Foto (Estática, sem tilt de mouse) */}
                <div className="shrink-0 relative">
                    <img 
                        src={introImage} 
                        alt="Pedro Henrique Marineli" 
                        className="mask mask-squircle w-52 sm:w-64 lg:w-72 aspect-square object-cover border border-white/15 shadow-[0_0_35px_rgba(210,255,0,0.18)] cursor-target" 
                    />
                </div>
                
                {/* Conteúdo Textual */}
                <div className="flex flex-col gap-5 text-center lg:text-left flex-1 max-w-3xl">
                    
                    {/* Nome com Split de Texto */}
                    <div className="about-name-container space-y-2">
                        <h3 className="text-2xl sm:text-4xl lg:text-5xl font-black font-display text-white tracking-tight leading-tight flex flex-wrap justify-center lg:justify-start gap-x-3 gap-y-1">
                            {nameWords.map((word, wIdx) => (
                                <span key={wIdx} className="inline-block whitespace-nowrap overflow-hidden py-1">
                                    {word.split("").map((char, cIdx) => (
                                        <span key={cIdx} className="name-char inline-block will-change-transform">
                                            {char}
                                        </span>
                                    ))}
                                </span>
                            ))}
                        </h3>

                        {/* Subtítulo com Status e Scramble */}
                        <div className="about-role-wrapper flex items-center gap-2.5 justify-center lg:justify-start pt-1">
                            <div className="relative flex h-3 w-3 items-center justify-center">
                                <span className="absolute inline-flex h-full w-full rounded-full bg-[#d2ff00] opacity-75 animate-ping" />
                                <span className="about-status-dot relative inline-flex rounded-full h-2.5 w-2.5 bg-[#d2ff00] shadow-[0_0_10px_#d2ff00]" />
                            </div>
                            <p 
                                ref={roleRef}
                                className="text-xs sm:text-sm font-mono text-[#d2ff00] font-bold uppercase tracking-widest"
                            >
                                {t.about.role}
                            </p>
                        </div>
                    </div>
                    
                    {/* Badges de Tecnologia em Cascata */}
                    <div className="flex flex-wrap gap-2 justify-center lg:justify-start pt-1">
                        <span className="about-badge cursor-target font-mono text-xs bg-[#d2ff00] text-[#08090b] font-bold px-3 py-1.5 rounded-md shadow-sm hover:scale-110 transition-transform">
                            Platform &amp; DevOps
                        </span>
                        <span className="about-badge cursor-target font-mono text-xs bg-white/5 border border-white/10 text-slate-300 px-3 py-1.5 rounded-md hover:scale-110 hover:border-[#d2ff00]/60 hover:text-white transition-all">
                            AWS
                        </span>
                        <span className="about-badge cursor-target font-mono text-xs bg-white/5 border border-white/10 text-slate-300 px-3 py-1.5 rounded-md hover:scale-110 hover:border-[#d2ff00]/60 hover:text-white transition-all">
                            Kubernetes
                        </span>
                        <span className="about-badge cursor-target font-mono text-xs bg-white/5 border border-white/10 text-slate-300 px-3 py-1.5 rounded-md hover:scale-110 hover:border-[#d2ff00]/60 hover:text-white transition-all">
                            Terraform
                        </span>
                        <span className="about-badge cursor-target font-mono text-xs bg-white/5 border border-white/10 text-slate-300 px-3 py-1.5 rounded-md hover:scale-110 hover:border-[#d2ff00]/60 hover:text-white transition-all">
                            Docker
                        </span>
                        <span className="about-badge cursor-target font-mono text-xs bg-white/5 border border-white/10 text-slate-300 px-3 py-1.5 rounded-md hover:scale-110 hover:border-[#d2ff00]/60 hover:text-white transition-all">
                            CI/CD &amp; Jenkins
                        </span>
                        <span className="about-badge cursor-target font-mono text-xs bg-white/5 border border-white/10 text-slate-300 px-3 py-1.5 rounded-md hover:scale-110 hover:border-[#d2ff00]/60 hover:text-white transition-all">
                            Python
                        </span>
                        <span className="about-badge cursor-target font-mono text-xs bg-white/5 border border-white/10 text-slate-300 px-3 py-1.5 rounded-md hover:scale-110 hover:border-[#d2ff00]/60 hover:text-white transition-all">
                            Linux
                        </span>
                    </div>

                    {/* Parágrafos */}
                    <div className="space-y-4 mt-3 text-slate-300 text-base sm:text-lg leading-relaxed font-body">
                        <p className="about-paragraph" dangerouslySetInnerHTML={{ __html: t.about.desc1 }} />
                        <p className="about-paragraph" dangerouslySetInnerHTML={{ __html: t.about.desc2 }} />
                        <p className="about-paragraph" dangerouslySetInnerHTML={{ __html: t.about.desc3 }} />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutMe;
