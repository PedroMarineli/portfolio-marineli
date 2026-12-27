import { useState, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS_DATA } from "./data/projects";
import { useLanguage } from "./context/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const highlightSyntax = (line, lang) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("#") || trimmed.startsWith("//")) {
        return <span className="text-slate-500 italic">{line}</span>;
    }
    if (trimmed.startsWith("@")) {
        return <span className="text-[#d2ff00] font-semibold">{line}</span>;
    }
    if (lang === "yaml" && line.includes(":")) {
        const colonIdx = line.indexOf(":");
        const key = line.slice(0, colonIdx);
        const val = line.slice(colonIdx + 1);
        return (
            <span>
                <span className="text-sky-300 font-semibold">{key}:</span>
                <span className="text-amber-200">{val}</span>
            </span>
        );
    }
    if ((lang === "java" || lang === "javascript" || lang === "go") && (trimmed.startsWith("public") || trimmed.startsWith("private") || trimmed.startsWith("import") || trimmed.startsWith("export") || trimmed.startsWith("const") || trimmed.startsWith("return") || trimmed.startsWith("package") || trimmed.startsWith("func") || trimmed.startsWith("type"))) {
        const words = line.split(" ");
        return (
            <span>
                {words.map((w, idx) => {
                    const isKeyword = ["public", "private", "class", "import", "from", "export", "const", "return", "new", "for", "switch", "case", "package", "func", "type", "struct"].includes(w.trim());
                    return isKeyword ? (
                        <span key={idx} className="text-[#d2ff00] font-bold">{w} </span>
                    ) : (
                        <span key={idx} className="text-slate-200">{w} </span>
                    );
                })}
            </span>
        );
    }
    return <span className="text-slate-200">{line}</span>;
};

const getAssetUrl = (path) => {
    if (!path || path.startsWith('http')) return path;
    const rawBase = import.meta.env.BASE_URL || '/';
    const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
    const cleanPath = path.startsWith('/') ? path.slice(1) : path;
    return `${base}${cleanPath}`;
};

const getLocalizedValue = (value, language) =>
    value && typeof value === "object" ? value[language] : value;

const TabIcon = ({ type }) => {
    if (type === "ui") {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="20" height="14" x="2" y="3" rx="2" />
                <line x1="8" x2="16" y1="21" y2="21" />
                <line x1="12" x2="12" y1="17" y2="21" />
            </svg>
        );
    }
    if (type === "architecture") {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="7" height="7" x="14" y="3" rx="1" />
                <path d="M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3" />
            </svg>
        );
    }
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
        </svg>
    );
};

const Projects = () => {
    const containerRef = useRef();
    const subRef = useRef();
    const { t, language } = useLanguage();

    const [activeTabs, setActiveTabs] = useState(() => {
        const initial = {};
        PROJECTS_DATA.forEach(p => {
            initial[p.id] = "ui";
        });
        return initial;
    });

    const [activeProjectSlug, setActiveProjectSlug] = useState(PROJECTS_DATA[0]?.slug || "");
    const [copiedId, setCopiedId] = useState(null);

    const handleTabChange = (projectId, tab) => {
        setActiveTabs(prev => ({ ...prev, [projectId]: tab }));
    };

    const handleCopyCode = (projectId, codeRaw) => {
        if (navigator?.clipboard) {
            navigator.clipboard.writeText(codeRaw);
            setCopiedId(projectId);
            setTimeout(() => setCopiedId(null), 2000);
        }
    };

    const handleSpotlightMove = (e) => {
        if (e.pointerType !== "mouse") return;
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    };

    const scrollToProject = (slug) => {
        const el = document.getElementById(`project-${slug}`);
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
            setActiveProjectSlug(slug);
        }
    };

    useGSAP(() => {
        const mm = gsap.matchMedia();

        // ScrollSpy works regardless of motion preference
        PROJECTS_DATA.forEach(project => {
            const projectEl = document.getElementById(`project-${project.slug}`);
            if (projectEl) {
                ScrollTrigger.create({
                    trigger: projectEl,
                    start: "top 45%",
                    end: "bottom 45%",
                    onEnter: () => setActiveProjectSlug(project.slug),
                    onEnterBack: () => setActiveProjectSlug(project.slug),
                });
            }
        });

        mm.add("(prefers-reduced-motion: no-preference)", () => {
            const titleTl = gsap.timeline({
                scrollTrigger: {
                    trigger: ".projects-header",
                    start: "top 85%",
                    toggleActions: "play none none none",
                }
            });

            titleTl.fromTo(".projects-title-bar",
                { scaleY: 0, transformOrigin: "top" },
                { scaleY: 1, duration: 0.5, ease: "power3.out" }
            )
            .fromTo(".projects-title-text",
                { x: -18, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.45, ease: "power3.out" },
                "-=0.35"
            );

            const targetSub = t.projects.sectionSubtitle;
            const scrambleChars = "$#!<>_/*[]012XABCDEF-";
            const scrambleObj = { p: 0 };

            ScrollTrigger.create({
                trigger: ".projects-header",
                start: "top 85%",
                once: true,
                onEnter: () => {
                    gsap.fromTo(scrambleObj,
                        { p: 0 },
                        {
                            p: 1,
                            duration: 1.0,
                            ease: "power2.out",
                            onUpdate: () => {
                                const total = targetSub.length;
                                const resolved = Math.floor(scrambleObj.p * total);
                                let out = "";
                                for (let i = 0; i < total; i++) {
                                    if (i < resolved) {
                                        out += targetSub[i];
                                    } else if (targetSub[i] === " ") {
                                        out += " ";
                                    } else {
                                        out += scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
                                    }
                                }
                                if (subRef.current) subRef.current.textContent = out;
                            }
                        }
                    );
                }
            });

            PROJECTS_DATA.forEach(project => {
                const projectEl = document.getElementById(`project-${project.slug}`);
                const cardInner = projectEl?.querySelector(".project-showcase-inner");
                if (projectEl && cardInner) {
                    gsap.fromTo(cardInner,
                        { y: 36, opacity: 0 },
                        {
                            y: 0,
                            opacity: 1,
                            duration: 0.65,
                            ease: "power3.out",
                            scrollTrigger: {
                                trigger: projectEl,
                                start: "top 82%",
                                toggleActions: "play none none none"
                            }
                        }
                    );
                }
            });
        });

        return () => mm.revert();
    }, { scope: containerRef, dependencies: [language] });

    return (
        <section ref={containerRef} className="py-24 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full relative" id="projects">

            {/* Section Header */}
            <div className="projects-header flex flex-col gap-2 self-start mb-10">
                <div className="flex items-center gap-4">
                    <div
                        className="projects-title-bar w-1 h-10 sm:h-12 bg-[#d2ff00] rounded-full origin-top"
                        aria-hidden="true"
                    />
                    <h2 className="projects-title-text text-3xl sm:text-4xl md:text-5xl font-extrabold font-display text-white uppercase tracking-[-0.025em]">
                        {t.projects.title}
                    </h2>
                </div>
                <p ref={subRef} className="font-mono text-xs text-[#d2ff00] font-semibold tracking-[0.14em] pl-5 uppercase">
                    {t.projects.sectionSubtitle}
                </p>
            </div>

            {/* Sticky Quick Navigation Bar */}
            <div className="sticky top-20 z-30 mb-14 py-2 px-3 rounded-2xl bg-[#08090b]/85 backdrop-blur-xl border border-white/[0.08] shadow-[0_12px_32px_rgba(0,0,0,0.45)] flex items-center justify-between gap-3 overflow-x-auto no-scrollbar">
                <div className="flex items-center gap-1.5 sm:gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#d2ff00] font-semibold pl-2 pr-1 hidden md:inline-block">
                        {t.projects.showcaseLabel}:
                    </span>
                    {PROJECTS_DATA.map((p) => {
                        const isActive = activeProjectSlug === p.slug;
                        return (
                            <button
                                key={p.slug}
                                type="button"
                                onClick={() => scrollToProject(p.slug)}
                                className={`btn-tactile cursor-target min-h-[38px] px-3 py-1.5 rounded-xl font-mono text-xs font-semibold whitespace-nowrap flex items-center gap-2 border ${
                                    isActive
                                        ? "bg-[#d2ff00] text-[#08090b] border-[#d2ff00]"
                                        : "bg-white/[0.03] text-slate-300 hover:bg-white/[0.08] hover:text-white border-white/[0.06]"
                                }`}
                            >
                                <span className={`tabular-nums ${isActive ? "text-[#08090b] font-bold" : "text-[#d2ff00]"}`}>
                                    {p.number}
                                </span>
                                <span>{p.title}</span>
                            </button>
                        );
                    })}
                </div>

                <div className="text-[11px] font-mono text-slate-400 pr-2 hidden lg:flex items-center gap-2 shrink-0 tabular-nums">
                    <span>{t.projects.casesCount}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#d2ff00]" aria-hidden="true" />
                </div>
            </div>

            {/* Sequential Showcase Cases */}
            <div className="flex flex-col gap-20 sm:gap-24 w-full">
                {PROJECTS_DATA.map((project) => {
                    const currentTab = activeTabs[project.id] || "ui";
                    const isCopied = copiedId === project.id;

                    return (
                        <div
                            key={project.slug}
                            id={`project-${project.slug}`}
                            className="flex flex-col justify-center scroll-mt-36"
                        >
                            <div
                                onPointerMove={handleSpotlightMove}
                                className="project-showcase-inner spotlight-card relative rounded-3xl bg-[#0d1016]/90 border border-white/[0.08] hover:border-white/[0.15] p-6 sm:p-8 lg:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.45)] transition-[border-color] duration-300 overflow-hidden group"
                            >

                                {/* Top Header: Identifier, Title, External Link */}
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/[0.08] relative z-10">
                                    <div className="space-y-1.5">
                                        <div className="flex flex-wrap items-center gap-2.5">
                                            <span className="font-mono text-xs font-semibold text-[#d2ff00] tracking-[0.14em] uppercase tabular-nums">
                                                // {project.number} {t.projects.caseStudyLabel}
                                            </span>
                                            <span className="text-[11px] font-mono uppercase bg-white/[0.04] border border-white/[0.08] text-slate-300 px-2.5 py-0.5 rounded-full">
                                                {project.badge[language]}
                                            </span>
                                        </div>
                                        <h3 className="text-2xl sm:text-4xl lg:text-[2.65rem] font-extrabold font-display text-white tracking-[-0.025em] leading-[1.1]">
                                            {project.title}
                                        </h3>
                                        <p className="text-xs sm:text-sm font-mono text-slate-400">
                                            {project.category[language]}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-3 shrink-0">
                                        <a
                                            href={project.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn-tactile group/repo min-h-[42px] px-4 py-2 bg-[#d2ff00] hover:bg-[#dff94d] text-[#08090b] font-display font-extrabold text-xs uppercase tracking-[0.1em] rounded-xl cursor-target inline-flex items-center gap-2"
                                        >
                                            <span>{t.projects.visitRepo}</span>
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="13"
                                                height="13"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2.25"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                aria-hidden="true"
                                                className="transition-transform duration-200 ease-[var(--ease-out)] group-hover/repo:translate-x-0.5 group-hover/repo:-translate-y-0.5"
                                            >
                                                <path d="M7 17 17 7" />
                                                <path d="M7 7h10v10" />
                                            </svg>
                                        </a>
                                    </div>
                                </div>

                                {/* Interactive Tabs: UI / Architecture / Code */}
                                <div role="tablist" aria-label={project.title} className="flex items-center gap-2 pt-6 pb-2 relative z-10 flex-wrap">
                                    {[
                                        { id: "ui", label: t.projects.tabs.ui },
                                        { id: "architecture", label: t.projects.tabs.architecture },
                                        { id: "code", label: t.projects.tabs.code },
                                    ].map((tab) => {
                                        const isSelected = currentTab === tab.id;
                                        return (
                                            <button
                                                key={tab.id}
                                                type="button"
                                                role="tab"
                                                aria-selected={isSelected}
                                                onClick={() => handleTabChange(project.id, tab.id)}
                                                className={`btn-tactile cursor-target min-h-[40px] px-4 py-2 rounded-xl font-mono text-xs uppercase tracking-wider font-semibold flex items-center gap-2 border ${
                                                    isSelected
                                                        ? "bg-[#d2ff00] text-[#08090b] border-[#d2ff00] font-bold"
                                                        : "bg-white/[0.03] text-slate-300 hover:bg-white/[0.08] hover:text-white border-white/[0.08]"
                                                }`}
                                            >
                                                <TabIcon type={tab.id} />
                                                <span>{tab.label}</span>
                                            </button>
                                        );
                                    })}
                                </div>

                                {/* Showcase Content Grid */}
                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-6 relative z-10">

                                    {/* Left Column: Tab Details */}
                                    <div className="lg:col-span-6 flex flex-col justify-between space-y-6">

                                        {/* TAB 1: UI & OVERVIEW */}
                                        {currentTab === "ui" && (
                                            <div key={`${project.id}-ui`} className="space-y-6 tab-panel-enter">
                                                <p className="text-slate-200 text-sm sm:text-base font-body leading-relaxed max-w-[65ch]">
                                                    {project.desc[language]}
                                                </p>

                                                <div className="space-y-3">
                                                    <h4 className="text-xs font-mono font-semibold uppercase text-white tracking-[0.12em] flex items-center gap-2">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-[#d2ff00]" aria-hidden="true" />
                                                        {t.projects.highlightsTitle}
                                                    </h4>
                                                    <ul className="space-y-2.5">
                                                        {project.uiHighlights.bullets[language].map((bullet, idx) => (
                                                            <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                                                                <span className="text-[#d2ff00] mt-0.5 font-mono shrink-0" aria-hidden="true">▸</span>
                                                                <span>{bullet}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>

                                                {/* Metrics */}
                                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                                                    {project.metrics.map((m, idx) => (
                                                        <div key={idx} className="bg-[#08090b]/70 border border-white/[0.07] rounded-xl p-3.5 text-center sm:text-left">
                                                            <div className="text-base sm:text-lg font-display font-extrabold text-[#d2ff00] tabular-nums">
                                                                {getLocalizedValue(m.value, language)}
                                                            </div>
                                                            <div className="text-[10px] sm:text-[11px] font-mono text-slate-400 uppercase tracking-wider mt-1">
                                                                {m.label[language]}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* TAB 2: ARCHITECTURE & INFRA */}
                                        {currentTab === "architecture" && (
                                            <div key={`${project.id}-architecture`} className="space-y-6 tab-panel-enter">
                                                <div className="space-y-2.5">
                                                    <h4 className="text-xs font-mono font-semibold uppercase text-[#d2ff00] tracking-[0.12em] flex items-center gap-2">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-[#d2ff00]" aria-hidden="true" />
                                                        {t.projects.flowTitle}
                                                    </h4>
                                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                                                        {project.architecture.flow.map((step, idx) => (
                                                            <div
                                                                key={idx}
                                                                className="bg-[#08090b]/75 border border-white/[0.08] rounded-xl p-3.5 flex flex-col justify-between relative overflow-hidden"
                                                            >
                                                                <div className="flex items-center justify-between pb-1.5">
                                                                    <span className="text-[10px] font-mono text-[#d2ff00] font-semibold tracking-wider tabular-nums">
                                                                        {t.projects.stepLabel} {step.step}
                                                                    </span>
                                                                    {idx < 2 && (
                                                                        <span className="text-slate-500 text-xs hidden sm:inline" aria-hidden="true">→</span>
                                                                    )}
                                                                </div>
                                                                <div className="text-xs font-bold text-white font-display">
                                                                    {step.name}
                                                                </div>
                                                                <p className="text-[11px] text-slate-400 mt-1.5 leading-snug">
                                                                    {getLocalizedValue(step.detail, language)}
                                                                </p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                <div className="space-y-3 pt-1">
                                                    <h4 className="text-xs font-mono font-semibold uppercase text-white tracking-[0.12em] flex items-center gap-2">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-[#d2ff00]" aria-hidden="true" />
                                                        {t.projects.decisionsTitle}
                                                    </h4>
                                                    <ul className="space-y-2.5">
                                                        {project.architecture.bullets[language].map((bullet, idx) => (
                                                            <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                                                                <span className="text-[#d2ff00] mt-0.5 font-mono shrink-0" aria-hidden="true">✓</span>
                                                                <span>{bullet}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </div>
                                        )}

                                        {/* TAB 3: CODE & IAC */}
                                        {currentTab === "code" && (
                                            <div key={`${project.id}-code`} className="space-y-4 tab-panel-enter">
                                                <div className="rounded-2xl bg-[#07080b] border border-white/[0.08] overflow-hidden shadow-xl">
                                                    <div className="flex items-center justify-between px-4 py-2.5 bg-white/[0.02] border-b border-white/[0.08]">
                                                        <div className="flex items-center gap-2.5 min-w-0">
                                                            <div className="flex gap-1.5 shrink-0" aria-hidden="true">
                                                                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]/80" />
                                                                <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]/80" />
                                                                <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]/80" />
                                                            </div>
                                                            <span className="text-xs font-mono text-slate-300 truncate">
                                                                {project.code.filename}
                                                            </span>
                                                        </div>

                                                        <button
                                                            type="button"
                                                            onClick={() => handleCopyCode(project.id, project.code.raw)}
                                                            aria-live="polite"
                                                            className={`btn-tactile cursor-target text-[11px] font-mono px-2.5 py-1.5 rounded-lg border inline-flex items-center gap-1.5 shrink-0 ${
                                                                isCopied
                                                                    ? "bg-[#d2ff00] text-[#08090b] border-[#d2ff00] font-bold"
                                                                    : "bg-white/[0.04] hover:bg-white/[0.1] text-slate-300 hover:text-white border-white/[0.08]"
                                                            }`}
                                                        >
                                                            {isCopied ? (
                                                                <>
                                                                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                                        <polyline points="20 6 9 17 4 12" />
                                                                    </svg>
                                                                    <span>{t.projects.copied}</span>
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                                        <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                                                                        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                                                                    </svg>
                                                                    <span>{t.projects.copyCode}</span>
                                                                </>
                                                            )}
                                                        </button>
                                                    </div>

                                                    <div className="p-4 overflow-x-auto code-scrollbar max-h-72 sm:max-h-80 font-mono text-xs">
                                                        {project.code.raw.trim().split("\n").map((line, idx) => (
                                                            <div key={idx} className="flex leading-relaxed hover:bg-white/[0.03] px-1 rounded">
                                                                <span className="w-7 shrink-0 text-slate-600 select-none text-right pr-3 text-[11px] tabular-nums">
                                                                    {idx + 1}
                                                                </span>
                                                                <span className="text-[11px] whitespace-pre">
                                                                    {highlightSyntax(line, project.code.language)}
                                                                </span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                <p className="text-[11px] font-mono text-slate-400">
                                                    {t.projects.codeDisclaimer}
                                                </p>
                                            </div>
                                        )}

                                        {/* Tech Stack Chips */}
                                        <div className="space-y-2.5 pt-3 border-t border-white/[0.06]">
                                            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-[0.14em]">
                                                {t.projects.techStack}
                                            </div>
                                            <div className="flex flex-wrap gap-1.5">
                                                {project.tags.map(tag => (
                                                    <span
                                                        key={tag}
                                                        className="cursor-target font-mono text-[11px] bg-white/[0.03] border border-white/[0.08] text-slate-300 px-2.5 py-1 rounded-md hover:border-[#d2ff00]/50 hover:text-[#d2ff00] hover:bg-[#d2ff00]/[0.06] transition-[color,border-color,background-color] duration-150"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                    </div>

                                    {/* Right Column: Browser Mockup */}
                                    <div className="lg:col-span-6 flex flex-col justify-center">
                                        <div className="rounded-2xl bg-[#07080b] border border-white/[0.08] overflow-hidden shadow-2xl hover:border-white/[0.16] transition-[border-color] duration-300">

                                            {/* Browser Top Chrome */}
                                            <div className="flex items-center gap-3 px-4 py-3 bg-[#0d1016] border-b border-white/[0.08]">
                                                <div className="flex gap-1.5 shrink-0" aria-hidden="true">
                                                    <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]/80" />
                                                    <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]/80" />
                                                    <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]/80" />
                                                </div>

                                                <div className="flex-1 bg-[#08090b] border border-white/[0.06] rounded-lg px-3 py-1 flex items-center justify-between text-[11px] font-mono text-slate-400 truncate">
                                                    <div className="flex items-center gap-2 truncate">
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-400 shrink-0" aria-hidden="true">
                                                            <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                                                            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                                        </svg>
                                                        <span className="truncate">{project.browserUrl}</span>
                                                    </div>
                                                    <span className="text-slate-500 hidden sm:inline tabular-nums">200 OK</span>
                                                </div>

                                                <a
                                                    href={project.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="cursor-target text-slate-400 hover:text-[#d2ff00] transition-colors duration-150 p-1"
                                                    title={t.projects.visitRepo}
                                                    aria-label={`${project.title} — ${t.projects.visitRepo}`}
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                                                        <path fillRule="evenodd" d="M8.636 3.5a.5.5 0 0 0-.5-.5H1.5A1.5 1.5 0 0 0 0 4.5v10A1.5 1.5 0 0 0 1.5 16h10a1.5 1.5 0 0 0 1.5-1.5V7.864a.5.5 0 0 0-1 0V14.5a.5.5 0 0 1-.5.5h-10a.5.5 0 0 1-.5-.5v-10a.5.5 0 0 1 .5-.5h6.636a.5.5 0 0 0 .5-.5z"/>
                                                        <path fillRule="evenodd" d="M16 .5a.5.5 0 0 0-.5-.5h-5a.5.5 0 0 0 0 1h3.793L6.146 9.146a.5.5 0 1 0 .708.708L15 1.707V5.5a.5.5 0 0 0 1 0v-5z"/>
                                                    </svg>
                                                </a>
                                            </div>

                                            {/* Project Viewport Image */}
                                            <div className="relative overflow-hidden bg-[#08090b] aspect-video flex items-center justify-center group/img">
                                                <img
                                                    src={getAssetUrl(project.image)}
                                                    alt={project.title}
                                                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-[var(--ease-out)] group-hover/img:scale-[1.03]"
                                                    loading="lazy"
                                                />

                                                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent pointer-events-none" />

                                                <div className="absolute bottom-3 left-3 bg-[#08090b]/90 backdrop-blur-md border border-white/[0.1] px-3 py-1.5 rounded-full flex items-center gap-2 shadow-lg">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-[#d2ff00]" aria-hidden="true" />
                                                    <span className="font-mono text-[11px] text-slate-100 font-semibold">
                                                        {project.tags[0]} • {project.tags[1]}
                                                    </span>
                                                </div>

                                                <a
                                                    href={project.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="btn-tactile absolute bottom-3 right-3 px-3 py-1.5 bg-[#d2ff00] hover:bg-[#dff94d] text-[#08090b] font-display font-extrabold text-[10px] uppercase tracking-wider rounded-lg cursor-target shadow-md"
                                                >
                                                    {t.projects.visitRepo} ↗
                                                </a>
                                            </div>

                                        </div>
                                    </div>

                                </div>

                            </div>
                        </div>
                    );
                })}
            </div>

        </section>
    );
};

export default Projects;
