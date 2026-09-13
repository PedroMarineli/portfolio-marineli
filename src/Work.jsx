import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "./context/LanguageContext";
import compasslogo from "./assets/compassLogo.jpg";
import invilliaLogo from "./assets/invilliaLogo.svg";

gsap.registerPlugin(ScrollTrigger);

const Work = () => {
    const containerRef = useRef();
    const { t } = useLanguage();

    useGSAP(() => {
        // 1. Título da Seção
        gsap.from(".work-section-title", {
            scrollTrigger: {
                trigger: ".work-section-title",
                start: "top 85%",
            },
            y: 40,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out"
        });

        // 2. Linha Central Dinâmica (cresce com o scroll)
        gsap.to(".timeline-line-fill", {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
                trigger: ".timeline-track",
                start: "top 75%",
                end: "bottom 75%",
                scrub: 0.4,
            }
        });

        // 3. Animação Individual de Cada Ponto e Card
        const entries = gsap.utils.toArray(".timeline-entry");
        entries.forEach((entry, index) => {
            const isLeft = index % 2 === 0;
            const card = entry.querySelector(".timeline-card");
            const node = entry.querySelector(".timeline-node");
            const tags = entry.querySelectorAll(".tech-tag");

            // Configuração responsiva: no mobile todos deslizam suavemente da direita
            const isMobile = window.innerWidth < 768;
            const xInitial = isMobile ? 50 : (isLeft ? -80 : 80);

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: entry,
                    start: "top 85%",
                    toggleActions: "play none none none",
                }
            });

            // Conexão: O ponto pulsa ao ser alcançado pela linha
            tl.fromTo(node,
                { scale: 0.3, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(2)" }
            )
            // Entrada do Card: Slide suave lateral + Fade + Zoom sutil
            .fromTo(card,
                { x: xInitial, opacity: 0, scale: 0.95 },
                { x: 0, opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" },
                "-=0.2"
            )
            // Tech Tags: Pequeno efeito em cascata (stagger)
            .fromTo(tags,
                { opacity: 0, y: 12, scale: 0.9 },
                { opacity: 1, y: 0, scale: 1, stagger: 0.05, duration: 0.35, ease: "power2.out" },
                "-=0.3"
            );
        });

    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="min-h-screen flex flex-col items-center justify-center py-24 px-4 sm:px-8 max-w-7xl mx-auto w-full overflow-hidden" id="work">
            
            <h2 className="work-section-title text-3xl sm:text-4xl md:text-5xl font-black font-display text-white uppercase tracking-tight self-start border-l-4 border-[#d2ff00] pl-4 mb-20">
                {t.work.title}
            </h2>

            {/* Container da Linha do Tempo */}
            <div className="relative w-full max-w-5xl timeline-track my-4">
                
                {/* Trilho de Fundo (Linha Estática Apagada) */}
                <div 
                    className="absolute left-6 md:left-1/2 top-4 bottom-8 w-[3px] -translate-x-1/2 bg-white/10 rounded-full pointer-events-none"
                    aria-hidden="true"
                />

                {/* Linha Dinâmica GSAP (Cresce com o Scroll) */}
                <div 
                    className="absolute left-6 md:left-1/2 top-4 bottom-8 w-[3px] -translate-x-1/2 bg-gradient-to-b from-[#d2ff00] via-[#d2ff00] to-[#00e5ff] rounded-full origin-top scale-y-0 timeline-line-fill shadow-[0_0_16px_rgba(210,255,0,0.6)] z-0 pointer-events-none"
                    aria-hidden="true"
                />

                <div className="flex flex-col gap-16 md:gap-24 relative z-10">

                    {/* =========================================
                        1. INVILLIA (2026 — Presente)
                       ========================================= */}
                    <div className="timeline-entry relative grid grid-cols-1 md:grid-cols-2 items-center w-full">
                        
                        {/* Ponto / Nó Central Conector */}
                        <div className="timeline-node absolute left-6 md:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center cursor-target">
                            <div className="w-10 h-10 rounded-full bg-[#08090b] border-2 border-[#d2ff00] shadow-[0_0_18px_rgba(210,255,0,0.6)] flex items-center justify-center p-1.5 transition-transform duration-300 hover:scale-125">
                                <span className="relative flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d2ff00] opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-[#d2ff00]"></span>
                                </span>
                            </div>
                        </div>

                        {/* Card no Lado Esquerdo (Desktop) */}
                        <div className="col-span-1 md:col-start-1 pl-16 md:pl-0 md:pr-12 md:text-right">
                            <div className="timeline-card group bg-[#0e1117] border border-white/10 hover:border-[#d2ff00]/60 rounded-2xl p-6 sm:p-8 shadow-xl hover:shadow-[0_20px_40px_-15px_rgba(210,255,0,0.22)] transition-all duration-300 transform will-change-transform">
                                <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:justify-end mb-4">
                                    <div className="avatar shrink-0 md:order-2">
                                        <div className="company-logo cursor-target w-14 h-14 rounded-xl bg-white/5 border border-white/10 p-1 overflow-hidden flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                                            <img src={invilliaLogo} alt="Invillia Logo" className="w-full h-full object-contain rounded-lg" />
                                        </div>
                                    </div>
                                    <div className="flex-1 md:order-1">
                                        <div className="flex items-center gap-2 md:justify-end">
                                            <time className="font-mono text-xs uppercase tracking-widest text-[#d2ff00] font-bold">{t.work.invillia.period}</time>
                                            <span className="font-mono text-[10px] bg-[#d2ff00]/10 text-[#d2ff00] border border-[#d2ff00]/30 px-2.5 py-0.5 rounded-full font-bold">{t.work.invillia.company}</span>
                                        </div>
                                        <h3 className="text-xl font-bold font-display text-white mt-1 group-hover:text-[#d2ff00] transition-colors">{t.work.invillia.role}</h3>
                                    </div>
                                </div>
                                <p className="text-slate-300 text-sm md:text-base leading-relaxed font-body" dangerouslySetInnerHTML={{ __html: t.work.invillia.desc }}></p>
                                <div className="flex flex-wrap gap-2 mt-5 md:justify-end">
                                    {t.work.invillia.tags.map((tag, idx) => (
                                        <span 
                                            key={idx} 
                                            className="tech-tag cursor-target font-mono text-xs bg-white/5 border border-white/10 text-slate-300 px-3 py-1 rounded-md hover:scale-110 hover:bg-[#d2ff00] hover:text-[#08090b] hover:font-bold hover:shadow-[0_0_12px_rgba(210,255,0,0.5)] transition-all duration-200"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Espaço Vazio Direito (Desktop) */}
                        <div className="hidden md:block col-span-1 md:col-start-2"></div>
                    </div>

                    {/* =========================================
                        2. COMPASS UOL (2025)
                       ========================================= */}
                    <div className="timeline-entry relative grid grid-cols-1 md:grid-cols-2 items-center w-full">
                        
                        {/* Ponto / Nó Central Conector */}
                        <div className="timeline-node absolute left-6 md:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center cursor-target">
                            <div className="w-10 h-10 rounded-full bg-[#08090b] border-2 border-[#d2ff00]/60 shadow-[0_0_14px_rgba(210,255,0,0.4)] flex items-center justify-center p-1.5 transition-transform duration-300 hover:scale-125">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-[#d2ff00]">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                                </svg>
                            </div>
                        </div>

                        {/* Espaço Vazio Esquerdo (Desktop) */}
                        <div className="hidden md:block col-span-1 md:col-start-1"></div>

                        {/* Card no Lado Direito (Desktop) */}
                        <div className="col-span-1 md:col-start-2 pl-16 md:pl-12 md:pr-0 md:text-left">
                            <div className="timeline-card group bg-[#0e1117] border border-white/10 hover:border-[#d2ff00]/60 rounded-2xl p-6 sm:p-8 shadow-xl hover:shadow-[0_20px_40px_-15px_rgba(210,255,0,0.22)] transition-all duration-300 transform will-change-transform">
                                <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-4">
                                    <div className="avatar shrink-0">
                                        <div className="company-logo cursor-target w-14 h-14 rounded-xl bg-white/5 border border-white/10 p-1.5 overflow-hidden flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                                            <img src={compasslogo} alt="Compass UOL Logo" className="w-full h-full object-cover rounded-lg" />
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                            <time className="font-mono text-xs uppercase tracking-widest text-[#d2ff00] font-bold">{t.work.compass.period}</time>
                                            <span className="font-mono text-[10px] bg-white/10 text-slate-300 border border-white/20 px-2.5 py-0.5 rounded-full font-bold">{t.work.compass.company}</span>
                                        </div>
                                        <h3 className="text-xl font-bold font-display text-white mt-1 group-hover:text-[#d2ff00] transition-colors">{t.work.compass.role}</h3>
                                    </div>
                                </div>
                                <p className="text-slate-300 text-sm md:text-base leading-relaxed font-body" dangerouslySetInnerHTML={{ __html: t.work.compass.desc }}></p>
                                <div className="flex flex-wrap gap-2 mt-5">
                                    {t.work.compass.tags.map((tag, idx) => (
                                        <span 
                                            key={idx} 
                                            className="tech-tag cursor-target font-mono text-xs bg-white/5 border border-white/10 text-slate-300 px-3 py-1 rounded-md hover:scale-110 hover:bg-[#d2ff00] hover:text-[#08090b] hover:font-bold hover:shadow-[0_0_12px_rgba(210,255,0,0.5)] transition-all duration-200"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* =========================================
                        3. PREFEITURA DE IBIRAREMA (2023 — 2025)
                       ========================================= */}
                    <div className="timeline-entry relative grid grid-cols-1 md:grid-cols-2 items-center w-full">
                        
                        {/* Ponto / Nó Central Conector */}
                        <div className="timeline-node absolute left-6 md:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center cursor-target">
                            <div className="w-10 h-10 rounded-full bg-[#08090b] border-2 border-[#d2ff00]/60 shadow-[0_0_14px_rgba(210,255,0,0.4)] flex items-center justify-center p-1.5 transition-transform duration-300 hover:scale-125">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-[#d2ff00]">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                                </svg>
                            </div>
                        </div>

                        {/* Card no Lado Esquerdo (Desktop) */}
                        <div className="col-span-1 md:col-start-1 pl-16 md:pl-0 md:pr-12 md:text-right">
                            <div className="timeline-card group bg-[#0e1117] border border-white/10 hover:border-[#d2ff00]/60 rounded-2xl p-6 sm:p-8 shadow-xl hover:shadow-[0_20px_40px_-15px_rgba(210,255,0,0.22)] transition-all duration-300 transform will-change-transform">
                                <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:justify-end mb-4">
                                    <div className="avatar shrink-0 md:order-2">
                                        <div className="company-logo cursor-target w-14 h-14 rounded-xl bg-white/5 border border-white/10 p-2.5 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                                            <img src="https://img.icons8.com/fluency/96/server.png" alt="Infra Logo" className="w-full h-full object-contain" />
                                        </div>
                                    </div>
                                    <div className="flex-1 md:order-1">
                                        <div className="flex items-center gap-2 md:justify-end">
                                            <time className="font-mono text-xs uppercase tracking-widest text-[#d2ff00] font-bold">{t.work.ibirarema.period}</time>
                                            <span className="font-mono text-[10px] bg-white/10 text-slate-300 border border-white/20 px-2.5 py-0.5 rounded-full font-bold">{t.work.ibirarema.company}</span>
                                        </div>
                                        <h3 className="text-xl font-bold font-display text-white mt-1 group-hover:text-[#d2ff00] transition-colors">{t.work.ibirarema.role}</h3>
                                    </div>
                                </div>
                                <p className="text-slate-300 text-sm md:text-base leading-relaxed font-body" dangerouslySetInnerHTML={{ __html: t.work.ibirarema.desc }}></p>
                                <div className="flex flex-wrap gap-2 mt-5 md:justify-end">
                                    {t.work.ibirarema.tags.map((tag, idx) => (
                                        <span 
                                            key={idx} 
                                            className="tech-tag cursor-target font-mono text-xs bg-white/5 border border-white/10 text-slate-300 px-3 py-1 rounded-md hover:scale-110 hover:bg-[#d2ff00] hover:text-[#08090b] hover:font-bold hover:shadow-[0_0_12px_rgba(210,255,0,0.5)] transition-all duration-200"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Espaço Vazio Direito (Desktop) */}
                        <div className="hidden md:block col-span-1 md:col-start-2"></div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Work;
