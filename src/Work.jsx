import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "./context/LanguageContext";
import compasslogo from "./assets/compassLogo.jpg";
import ibiraremaLogo from "./assets/ibiraremaLogo.svg";
import invilliaLogo from "./assets/invilliaLogo.svg";

gsap.registerPlugin(ScrollTrigger);

const Work = () => {
    const containerRef = useRef();
    const { t } = useLanguage();

    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add("(prefers-reduced-motion: reduce)", () => {
            gsap.set(".timeline-line-fill", { scaleY: 1 });
            gsap.set(".node-disc", { borderColor: "#d2ff00" });
            gsap.set(".node-icon", { backgroundColor: "#d2ff00", color: "#08090b" });
            gsap.set(".node-core", { backgroundColor: "#d2ff00" });
        });

        mm.add(
            {
                isDesktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
                isMobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
            },
            (context) => {
                const { isMobile } = context.conditions;

                const headerTl = gsap.timeline({
                    scrollTrigger: {
                        trigger: ".work-header",
                        start: "top 85%",
                        toggleActions: "play none none none",
                    },
                });

                headerTl
                    .fromTo(
                        ".work-title-bar",
                        { scaleY: 0, transformOrigin: "top" },
                        { scaleY: 1, duration: 0.5, ease: "power3.out" }
                    )
                    .fromTo(
                        ".work-section-title",
                        { x: -18, opacity: 0 },
                        { x: 0, opacity: 1, duration: 0.45, ease: "power3.out" },
                        "-=0.35"
                    );

                gsap.to(".timeline-line-fill", {
                    scaleY: 1,
                    ease: "none",
                    scrollTrigger: {
                        trigger: ".timeline-track",
                        start: "top 68%",
                        end: "bottom 72%",
                        scrub: 0.3,
                    },
                });

                const entries = gsap.utils.toArray(".timeline-entry");
                entries.forEach((entry, index) => {
                    const isLeft = index % 2 === 0;
                    const card = entry.querySelector(".timeline-card");
                    const nodeDisc = entry.querySelector(".node-disc");
                    const nodeIcon = entry.querySelector(".node-icon");
                    const nodeCore = entry.querySelector(".node-core");
                    const tags = entry.querySelectorAll(".tech-tag");

                    const xInitial = isMobile ? 24 : isLeft ? -36 : 36;

                    const tl = gsap.timeline({
                        scrollTrigger: {
                            trigger: entry,
                            start: "top 74%",
                            toggleActions: "play none none none",
                        },
                    });

                    tl.fromTo(
                        nodeDisc,
                        {
                            borderColor: "rgba(255, 255, 255, 0.14)",
                            boxShadow: "0 0 0px rgba(210, 255, 0, 0)",
                            scale: 0.9,
                        },
                        {
                            borderColor: "#d2ff00",
                            boxShadow: "0 0 14px rgba(210, 255, 0, 0.35)",
                            scale: 1,
                            duration: 0.35,
                            ease: "power3.out",
                        }
                    );

                    if (nodeIcon) {
                        tl.fromTo(
                            nodeIcon,
                            {
                                backgroundColor: "rgba(255, 255, 255, 0.08)",
                                color: "#64748b",
                                scale: 0.9,
                            },
                            {
                                backgroundColor: "#d2ff00",
                                color: "#08090b",
                                scale: 1,
                                duration: 0.3,
                                ease: "power2.out",
                            },
                            "<"
                        );
                    }

                    if (nodeCore) {
                        tl.fromTo(
                            nodeCore,
                            {
                                backgroundColor: "rgba(255, 255, 255, 0.2)",
                                scale: 0.9,
                            },
                            {
                                backgroundColor: "#d2ff00",
                                scale: 1,
                                duration: 0.3,
                                ease: "power2.out",
                            },
                            "<"
                        );
                    }

                    tl.fromTo(
                        card,
                        { x: xInitial, opacity: 0 },
                        { x: 0, opacity: 1, duration: 0.5, ease: "power3.out" },
                        "-=0.18"
                    ).fromTo(
                        tags,
                        { opacity: 0, y: 6 },
                        { opacity: 1, y: 0, stagger: 0.035, duration: 0.28, ease: "power2.out" },
                        "-=0.24"
                    );
                });
            }
        );

        return () => mm.revert();
    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="min-h-screen flex flex-col items-center justify-center py-24 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full overflow-hidden" id="work">

            {/* Section Header (unified with Projects and AboutMe) */}
            <div className="work-header flex flex-col gap-2 self-start mb-16 sm:mb-20">
                <div className="flex items-center gap-4">
                    <div
                        className="work-title-bar w-1 h-10 sm:h-12 bg-[#d2ff00] rounded-full origin-top"
                        aria-hidden="true"
                    />
                    <h2 className="work-section-title text-3xl sm:text-4xl md:text-5xl font-extrabold font-display text-white uppercase tracking-[-0.025em]">
                        {t.work.title}
                    </h2>
                </div>
                <p className="font-mono text-xs text-[#d2ff00] font-semibold tracking-[0.14em] pl-5 uppercase">
                    {t.work.sectionSubtitle}
                </p>
            </div>

            {/* Timeline Container */}
            <div className="relative w-full max-w-5xl timeline-track my-4">

                {/* Background Track */}
                <div
                    className="absolute left-6 md:left-1/2 top-4 bottom-8 w-[2px] -translate-x-1/2 bg-white/[0.08] rounded-full pointer-events-none"
                    aria-hidden="true"
                />

                {/* Animated Progress Line */}
                <div
                    className="absolute left-6 md:left-1/2 top-4 bottom-8 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#d2ff00] via-[#d2ff00]/80 to-[#d2ff00]/30 rounded-full origin-top scale-y-0 timeline-line-fill z-0 pointer-events-none"
                    aria-hidden="true"
                />

                <div className="flex flex-col gap-14 md:gap-20 relative z-10">

                    {/* 1. PREFEITURA DE IBIRAREMA (2023 — 2025) */}
                    <div className="timeline-entry relative grid grid-cols-1 md:grid-cols-2 items-center w-full">
                        <div className="timeline-node absolute left-6 md:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
                            <div className="node-disc w-9 h-9 rounded-full bg-[#08090b] border-2 border-white/15 flex items-center justify-center p-1.5">
                                <div className="node-icon w-4 h-4 rounded-full bg-white/10 flex items-center justify-center text-slate-500">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3" aria-hidden="true">
                                        <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        <div className="col-span-1 md:col-start-1 pl-16 md:pl-0 md:pr-12 md:text-right">
                            <div className="timeline-card group bg-[#0d1016]/90 border border-white/[0.08] hover:border-white/[0.16] rounded-2xl p-6 sm:p-8 shadow-[0_16px_44px_rgba(0,0,0,0.4)] transition-[border-color] duration-250">
                                <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:justify-end mb-4">
                                    <div className="shrink-0 md:order-2">
                                        <div className="company-logo w-12 h-12 rounded-xl bg-white/[0.04] border border-white/[0.08] p-1 overflow-hidden flex items-center justify-center transition-transform duration-250 ease-[var(--ease-out)] group-hover:scale-105">
                                            <img src={ibiraremaLogo} alt={t.work.ibirarema.company} className="w-full h-full object-contain rounded-lg" />
                                        </div>
                                    </div>
                                    <div className="flex-1 md:order-1">
                                        <div className="flex items-center gap-2 md:justify-end">
                                            <time className="font-mono text-xs uppercase tracking-[0.14em] text-[#d2ff00] font-semibold tabular-nums">{t.work.ibirarema.period}</time>
                                        </div>
                                        <h3 className="text-xl font-bold font-display text-white mt-1 group-hover:text-[#d2ff00] transition-colors duration-200">{t.work.ibirarema.role}</h3>
                                        <p className="font-mono text-[11px] text-slate-400 uppercase tracking-wider mt-0.5">{t.work.ibirarema.company}</p>
                                    </div>
                                </div>
                                <p className="text-slate-300 text-sm md:text-[15px] leading-relaxed font-body" dangerouslySetInnerHTML={{ __html: t.work.ibirarema.desc }}></p>
                                <div className="flex flex-wrap gap-1.5 mt-5 md:justify-end">
                                    {t.work.ibirarema.tags.map((tag, idx) => (
                                        <span
                                            key={idx}
                                            className="tech-tag cursor-target font-mono text-[11px] bg-white/[0.03] border border-white/[0.08] text-slate-300 px-2.5 py-1 rounded-md hover:border-[#d2ff00]/50 hover:text-[#d2ff00] hover:bg-[#d2ff00]/[0.06] transition-[color,border-color,background-color] duration-150"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="hidden md:block col-span-1 md:col-start-2"></div>
                    </div>

                    {/* 2. COMPASS UOL (2025) */}
                    <div className="timeline-entry relative grid grid-cols-1 md:grid-cols-2 items-center w-full">
                        <div className="timeline-node absolute left-6 md:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
                            <div className="node-disc w-9 h-9 rounded-full bg-[#08090b] border-2 border-white/15 flex items-center justify-center p-1.5">
                                <div className="node-icon w-4 h-4 rounded-full bg-white/10 flex items-center justify-center text-slate-500">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3" aria-hidden="true">
                                        <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        <div className="hidden md:block col-span-1 md:col-start-1"></div>

                        <div className="col-span-1 md:col-start-2 pl-16 md:pl-12 md:pr-0 md:text-left">
                            <div className="timeline-card group bg-[#0d1016]/90 border border-white/[0.08] hover:border-white/[0.16] rounded-2xl p-6 sm:p-8 shadow-[0_16px_44px_rgba(0,0,0,0.4)] transition-[border-color] duration-250">
                                <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-4">
                                    <div className="shrink-0">
                                        <div className="company-logo w-12 h-12 rounded-xl bg-white/[0.04] border border-white/[0.08] p-1 overflow-hidden flex items-center justify-center transition-transform duration-250 ease-[var(--ease-out)] group-hover:scale-105">
                                            <img src={compasslogo} alt={t.work.compass.company} className="w-full h-full object-cover rounded-lg" />
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                            <time className="font-mono text-xs uppercase tracking-[0.14em] text-[#d2ff00] font-semibold tabular-nums">{t.work.compass.period}</time>
                                        </div>
                                        <h3 className="text-xl font-bold font-display text-white mt-1 group-hover:text-[#d2ff00] transition-colors duration-200">{t.work.compass.role}</h3>
                                        <p className="font-mono text-[11px] text-slate-400 uppercase tracking-wider mt-0.5">{t.work.compass.company}</p>
                                    </div>
                                </div>
                                <p className="text-slate-300 text-sm md:text-[15px] leading-relaxed font-body" dangerouslySetInnerHTML={{ __html: t.work.compass.desc }}></p>
                                <div className="flex flex-wrap gap-1.5 mt-5">
                                    {t.work.compass.tags.map((tag, idx) => (
                                        <span
                                            key={idx}
                                            className="tech-tag cursor-target font-mono text-[11px] bg-white/[0.03] border border-white/[0.08] text-slate-300 px-2.5 py-1 rounded-md hover:border-[#d2ff00]/50 hover:text-[#d2ff00] hover:bg-[#d2ff00]/[0.06] transition-[color,border-color,background-color] duration-150"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 3. INVILLIA (2026 — Presente) */}
                    <div className="timeline-entry relative grid grid-cols-1 md:grid-cols-2 items-center w-full">
                        <div className="timeline-node absolute left-6 md:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
                            <div className="node-disc w-9 h-9 rounded-full bg-[#08090b] border-2 border-white/15 flex items-center justify-center p-1.5">
                                <span className="relative flex h-3 w-3 items-center justify-center">
                                    <span className="node-core relative inline-flex rounded-full h-2.5 w-2.5 bg-white/20" />
                                </span>
                            </div>
                        </div>

                        <div className="col-span-1 md:col-start-1 pl-16 md:pl-0 md:pr-12 md:text-right">
                            <div className="timeline-card group bg-[#0d1016]/90 border border-white/[0.08] hover:border-white/[0.16] rounded-2xl p-6 sm:p-8 shadow-[0_16px_44px_rgba(0,0,0,0.4)] transition-[border-color] duration-250">
                                <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:justify-end mb-4">
                                    <div className="shrink-0 md:order-2">
                                        <div className="company-logo w-12 h-12 rounded-xl bg-white/[0.04] border border-white/[0.08] p-1 overflow-hidden flex items-center justify-center transition-transform duration-250 ease-[var(--ease-out)] group-hover:scale-105">
                                            <img src={invilliaLogo} alt={t.work.invillia.company} className="w-full h-full object-contain rounded-lg" />
                                        </div>
                                    </div>
                                    <div className="flex-1 md:order-1">
                                        <div className="flex items-center gap-2 md:justify-end">
                                            <time className="font-mono text-xs uppercase tracking-[0.14em] text-[#d2ff00] font-semibold tabular-nums">{t.work.invillia.period}</time>
                                        </div>
                                        <h3 className="text-xl font-bold font-display text-white mt-1 group-hover:text-[#d2ff00] transition-colors duration-200">{t.work.invillia.role}</h3>
                                        <p className="font-mono text-[11px] text-slate-400 uppercase tracking-wider mt-0.5">{t.work.invillia.company}</p>
                                    </div>
                                </div>
                                <p className="text-slate-300 text-sm md:text-[15px] leading-relaxed font-body" dangerouslySetInnerHTML={{ __html: t.work.invillia.desc }}></p>
                                <div className="flex flex-wrap gap-1.5 mt-5 md:justify-end">
                                    {t.work.invillia.tags.map((tag, idx) => (
                                        <span
                                            key={idx}
                                            className="tech-tag cursor-target font-mono text-[11px] bg-white/[0.03] border border-white/[0.08] text-slate-300 px-2.5 py-1 rounded-md hover:border-[#d2ff00]/50 hover:text-[#d2ff00] hover:bg-[#d2ff00]/[0.06] transition-[color,border-color,background-color] duration-150"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="hidden md:block col-span-1 md:col-start-2"></div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Work;
