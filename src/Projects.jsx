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

const Projects = () => {
    const containerRef = useRef();
    const subRef = useRef();
    const { t, language } = useLanguage();

    // Estado da aba ativa por projeto ('ui', 'architecture', 'code')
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

    const scrollToProject = (slug) => {
        const el = document.getElementById(`project-${slug}`);
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
            setActiveProjectSlug(slug);
        }
    };

    useGSAP(() => {
        // 1. Título e Traço Verde Vertical (Inicia quando a seção entra)
        const titleTl = gsap.timeline({
            scrollTrigger: {
                trigger: ".projects-header",
                start: "top 85%",
                toggleActions: "play none none none",
            }
        });

        titleTl.fromTo(".projects-title-bar",
            { scaleY: 0, transformOrigin: "top" },
            { scaleY: 1, duration: 0.6, ease: "power3.out" }
        )
        .fromTo(".projects-title-text",
            { x: -25, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.5, ease: "power3.out" },
            "-=0.4"
        );

        // 2. Terminal Scramble Text no Subtítulo
        const targetSub = language === 'pt' ? "// 04 PROJETOS & REPOSITÓRIOS EM DESTAQUE" : "// 04 FEATURED PROJECTS & REPOSITORIES";
        const scrambleChars = "$#!<>_/*[]012XABCDEF-";
        const scrambleObj = { p: 0 };

        ScrollTrigger.create({
            trigger: ".projects-header",
            start: "top 85%",
            onEnter: () => {
                gsap.fromTo(scrambleObj,
                    { p: 0 },
                    {
                        p: 1,
                        duration: 1.2,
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

        // 3. ScrollTrigger para destacar o projeto ativo na barra sticky e animar a entrada
        PROJECTS_DATA.forEach(project => {
            const projectEl = document.getElementById(`project-${project.slug}`);
            if (projectEl) {
                // ScrollSpy
                ScrollTrigger.create({
                    trigger: projectEl,
                    start: "top 45%",
                    end: "bottom 45%",
                    onEnter: () => setActiveProjectSlug(project.slug),
                    onEnterBack: () => setActiveProjectSlug(project.slug),
                });

                // Entrada animada do card de tela cheia
                gsap.fromTo(projectEl.querySelector(".project-showcase-inner"),
                    { y: 60, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.9,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: projectEl,
                            start: "top 80%",
                            toggleActions: "play none none none"
                        }
                    }
                );
            }
        });

    }, { scope: containerRef, dependencies: [language] });

    return (
        <section ref={containerRef} className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full relative" id="projects">

            {/* Cabeçalho com Traço Verde e Terminal Scramble */}
            <div className="projects-header flex flex-col gap-2 self-start mb-8">
                <div className="flex items-center gap-4">
                    <div 
                        className="projects-title-bar w-1.5 h-10 sm:h-12 bg-[#d2ff00] rounded-full origin-top"
                        aria-hidden="true" 
                    />
                    <h2 className="projects-title-text text-3xl sm:text-4xl md:text-5xl font-black font-display text-white uppercase tracking-tight">
                        {t.projects.title}
                    </h2>
                </div>
                <p ref={subRef} className="font-mono text-xs text-[#d2ff00] font-bold tracking-widest pl-5 uppercase">
                    {t.projects.sectionSubtitle}
                </p>
            </div>

            {/* Barra Sticky de Navegação Rápida entre Projetos */}
            <div className="sticky top-20 z-30 mb-12 py-2 px-3 rounded-2xl bg-[#08090b]/80 backdrop-blur-xl border border-white/10 shadow-xl flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
                <div className="flex items-center gap-1.5 sm:gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#d2ff00] font-bold pl-2 hidden md:inline-block">
                        SHOWCASE:
                    </span>
                    {PROJECTS_DATA.map((p) => {
                        const isActive = activeProjectSlug === p.slug;
                        return (
                            <button
                                key={p.slug}
                                onClick={() => scrollToProject(p.slug)}
                                className={`cursor-target px-3 py-1.5 rounded-xl font-mono text-xs font-semibold whitespace-nowrap transition-all duration-300 flex items-center gap-2 ${
                                    isActive
                                        ? "bg-[#d2ff00] text-[#08090b] shadow-[0_0_15px_rgba(210,255,0,0.4)] scale-102"
                                        : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white border border-white/5"
                                }`}
                            >
                                <span className={isActive ? "text-[#08090b] font-black" : "text-[#d2ff00]"}>
                                    {p.number}
                                </span>
                                <span>{p.title}</span>
                            </button>
                        );
                    })}
                </div>

                <div className="text-[11px] font-mono text-slate-400 pr-2 hidden lg:flex items-center gap-1">
                    <span>4 CASES COMPLETOS</span>
                    <span className="text-[#d2ff00] animate-pulse">●</span>
                </div>
            </div>

            {/* Lista Sequencial de Cases em Tela Cheia (Showcase Awwwards) */}
            <div className="flex flex-col gap-20 sm:gap-28 w-full">
                {PROJECTS_DATA.map((project) => {
                    const currentTab = activeTabs[project.id] || "ui";
                    const isCopied = copiedId === project.id;

                    return (
                        <div
                            key={project.slug}
                            id={`project-${project.slug}`}
                            className="min-h-[85vh] lg:min-h-[80vh] flex flex-col justify-center scroll-mt-28"
                        >
                            <div className="project-showcase-inner relative rounded-3xl bg-[#0e1117]/85 border border-white/10 hover:border-white/20 p-6 sm:p-8 lg:p-10 backdrop-blur-2xl shadow-2xl transition-all duration-500 overflow-hidden group">

                                {/* Glow ambiente decorativo no canto superior */}
                                <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#d2ff00]/5 rounded-full blur-3xl pointer-events-none" />

                                {/* Topo do Card: Identificador, Título e Ação Externa */}
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10 relative z-10">
                                    <div className="space-y-1.5">
                                        <div className="flex items-center gap-3">
                                            <span className="font-mono text-xs font-bold text-[#d2ff00] tracking-widest uppercase">
                                                // {project.number} CASE STUDY
                                            </span>
                                            <span className="text-[10px] font-mono uppercase bg-white/5 border border-white/10 text-slate-300 px-2.5 py-0.5 rounded-full">
                                                {project.badge[language]}
                                            </span>
                                        </div>
                                        <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black font-display text-white tracking-tight">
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
                                            className="btn btn-sm bg-[#d2ff00] hover:bg-[#e0ff33] text-[#08090b] border-none font-display font-black text-xs uppercase tracking-wider rounded-xl cursor-target flex items-center gap-2 shadow-[0_0_15px_rgba(210,255,0,0.25)] hover:scale-105 transition-all"
                                        >
                                            <span>{t.projects.visitRepo}</span>
                                            <span>↗</span>
                                        </a>
                                    </div>
                                </div>

                                {/* Seletor de Abas Interativas: UI / Arquitetura / Código */}
                                <div className="flex items-center gap-2 pt-6 pb-2 relative z-10 flex-wrap">
                                    <button
                                        onClick={() => handleTabChange(project.id, "ui")}
                                        className={`cursor-target px-4 py-2 rounded-xl font-mono text-xs uppercase tracking-wider font-semibold transition-all duration-300 flex items-center gap-2 ${
                                            currentTab === "ui"
                                                ? "bg-[#d2ff00] text-[#08090b] font-bold shadow-[0_0_15px_rgba(210,255,0,0.3)]"
                                                : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white border border-white/10"
                                        }`}
                                    >
                                        <span>🖥️</span>
                                        <span>{t.projects.tabs.ui}</span>
                                    </button>

                                    <button
                                        onClick={() => handleTabChange(project.id, "architecture")}
                                        className={`cursor-target px-4 py-2 rounded-xl font-mono text-xs uppercase tracking-wider font-semibold transition-all duration-300 flex items-center gap-2 ${
                                            currentTab === "architecture"
                                                ? "bg-[#d2ff00] text-[#08090b] font-bold shadow-[0_0_15px_rgba(210,255,0,0.3)]"
                                                : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white border border-white/10"
                                        }`}
                                    >
                                        <span>🏗️</span>
                                        <span>{t.projects.tabs.architecture}</span>
                                    </button>

                                    <button
                                        onClick={() => handleTabChange(project.id, "code")}
                                        className={`cursor-target px-4 py-2 rounded-xl font-mono text-xs uppercase tracking-wider font-semibold transition-all duration-300 flex items-center gap-2 ${
                                            currentTab === "code"
                                                ? "bg-[#d2ff00] text-[#08090b] font-bold shadow-[0_0_15px_rgba(210,255,0,0.3)]"
                                                : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white border border-white/10"
                                        }`}
                                    >
                                        <span>⚡</span>
                                        <span>{t.projects.tabs.code}</span>
                                    </button>
                                </div>

                                {/* Conteúdo do Showcase: Grid de 2 Colunas */}
                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-6 relative z-10">

                                    {/* Coluna Esquerda: Detalhes Técnicos Dinâmicos por Aba */}
                                    <div className="lg:col-span-6 flex flex-col justify-between space-y-6">

                                        {/* ABA 1: UI & VISÃO GERAL */}
                                        {currentTab === "ui" && (
                                            <div className="space-y-6 animate-fadeIn">
                                                <p className="text-slate-200 text-sm sm:text-base font-body leading-relaxed">
                                                    {project.desc[language]}
                                                </p>

                                                {/* Diferenciais de Interface */}
                                                <div className="space-y-2.5">
                                                    <h4 className="text-xs font-mono font-bold uppercase text-white tracking-wider flex items-center gap-2">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-[#d2ff00]" />
                                                        {t.projects.highlightsTitle}
                                                    </h4>
                                                    <ul className="space-y-2">
                                                        {project.uiHighlights.bullets[language].map((bullet, idx) => (
                                                            <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                                                                <span className="text-[#d2ff00] mt-0.5 font-mono">▸</span>
                                                                <span>{bullet}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>

                                                {/* Métricas e Capacidades */}
                                                <div className="grid grid-cols-3 gap-3 pt-2">
                                                    {project.metrics.map((m, idx) => (
                                                        <div key={idx} className="bg-black/40 border border-white/5 rounded-xl p-3 text-center">
                                                            <div className="text-lg sm:text-xl font-display font-black text-[#d2ff00]">
                                                                {m.value}
                                                            </div>
                                                            <div className="text-[10px] sm:text-xs font-mono text-slate-400 uppercase mt-0.5">
                                                                {m.label[language]}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* ABA 2: ARQUITETURA & INFRA */}
                                        {currentTab === "architecture" && (
                                            <div className="space-y-6 animate-fadeIn">
                                                {/* Visualizador de Fluxo de Arquitetura */}
                                                <div className="space-y-2">
                                                    <h4 className="text-xs font-mono font-bold uppercase text-[#d2ff00] tracking-wider flex items-center gap-2">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-[#d2ff00]" />
                                                        {t.projects.flowTitle}
                                                    </h4>
                                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                                                        {project.architecture.flow.map((step, idx) => (
                                                            <div
                                                                key={idx}
                                                                className="bg-black/50 border border-white/10 rounded-xl p-3 flex flex-col justify-between relative overflow-hidden"
                                                            >
                                                                <div className="flex items-center justify-between pb-1">
                                                                    <span className="text-[10px] font-mono text-[#d2ff00] font-bold">
                                                                        ETAPA {step.step}
                                                                    </span>
                                                                    {idx < 2 && (
                                                                        <span className="text-slate-500 text-xs hidden sm:inline">→</span>
                                                                    )}
                                                                </div>
                                                                <div className="text-xs font-bold text-white font-display">
                                                                    {step.name}
                                                                </div>
                                                                <p className="text-[11px] text-slate-400 mt-1 leading-tight">
                                                                    {step.detail}
                                                                </p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                {/* Decisões de Nuvem e Engenharia */}
                                                <div className="space-y-2.5 pt-2">
                                                    <h4 className="text-xs font-mono font-bold uppercase text-white tracking-wider flex items-center gap-2">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-[#d2ff00]" />
                                                        {t.projects.decisionsTitle}
                                                    </h4>
                                                    <ul className="space-y-2">
                                                        {project.architecture.bullets[language].map((bullet, idx) => (
                                                            <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                                                                <span className="text-[#d2ff00] mt-0.5 font-mono">✓</span>
                                                                <span>{bullet}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </div>
                                        )}

                                        {/* ABA 3: CÓDIGO & IAC */}
                                        {currentTab === "code" && (
                                            <div className="space-y-4 animate-fadeIn">
                                                {/* Janela de Código Estilo Terminal / IDE */}
                                                <div className="rounded-2xl bg-[#060709] border border-white/10 overflow-hidden shadow-2xl">
                                                    <div className="flex items-center justify-between px-4 py-2.5 bg-white/[0.02] border-b border-white/10">
                                                        <div className="flex items-center gap-2">
                                                            <div className="flex gap-1.5">
                                                                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                                                                <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                                                                <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                                                            </div>
                                                            <span className="text-xs font-mono text-slate-300 pl-2">
                                                                {project.code.filename}
                                                            </span>
                                                        </div>

                                                        <button
                                                            onClick={() => handleCopyCode(project.id, project.code.raw)}
                                                            className="cursor-target text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/5 hover:bg-[#d2ff00] hover:text-[#08090b] text-slate-300 border border-white/10 transition-all flex items-center gap-1"
                                                        >
                                                            {isCopied ? (
                                                                <>
                                                                    <span>✓</span>
                                                                    <span>{t.projects.copied}</span>
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <span>📋</span>
                                                                    <span>{t.projects.copyCode}</span>
                                                                </>
                                                            )}
                                                        </button>
                                                    </div>

                                                    <div className="p-4 overflow-x-auto code-scrollbar max-h-72 sm:max-h-80 font-mono text-xs">
                                                        {project.code.raw.trim().split("\n").map((line, idx) => (
                                                            <div key={idx} className="flex leading-relaxed hover:bg-white/[0.03] px-1 rounded">
                                                                <span className="w-7 shrink-0 text-slate-600 select-none text-right pr-3 text-[11px]">
                                                                    {idx + 1}
                                                                </span>
                                                                <span className="text-[11px] whitespace-pre">
                                                                    {highlightSyntax(line, project.code.language)}
                                                                </span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                <p className="text-[11px] font-mono text-slate-400 italic">
                                                    // Trecho real implementado na infraestrutura/código do repositório.
                                                </p>
                                            </div>
                                        )}

                                        {/* Stack Tecnológica Chips */}
                                        <div className="space-y-2 pt-2 border-t border-white/5">
                                            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                                                {t.projects.techStack}
                                            </div>
                                            <div className="flex flex-wrap gap-1.5">
                                                {project.tags.map(tag => (
                                                    <span 
                                                        key={tag} 
                                                        className="cursor-target font-mono text-[11px] bg-white/5 border border-white/10 text-slate-300 px-2.5 py-1 rounded-md hover:scale-105 hover:bg-[#d2ff00] hover:text-[#08090b] hover:font-bold hover:shadow-[0_0_10px_rgba(210,255,0,0.5)] transition-all duration-200"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                    </div>

                                    {/* Coluna Direita: Mockup de Navegador Premium / Showcase de UI */}
                                    <div className="lg:col-span-6 flex flex-col justify-center">
                                        <div className="rounded-2xl bg-[#060709] border border-white/10 overflow-hidden shadow-2xl hover:border-[#d2ff00]/40 transition-colors duration-500">

                                            {/* Barra Superior do Navegador */}
                                            <div className="flex items-center gap-3 px-4 py-3 bg-[#0e1117] border-b border-white/10">
                                                <div className="flex gap-1.5">
                                                    <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                                                    <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                                                    <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                                                </div>

                                                <div className="flex-1 bg-black/50 border border-white/5 rounded-lg px-3 py-1 flex items-center justify-between text-[11px] font-mono text-slate-400 truncate">
                                                    <div className="flex items-center gap-1.5 truncate">
                                                        <span className="text-emerald-400 text-xs">🔒</span>
                                                        <span className="truncate">{project.browserUrl}</span>
                                                    </div>
                                                    <span className="text-slate-600 hidden sm:inline">200 OK</span>
                                                </div>

                                                <a
                                                    href={project.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="cursor-target text-slate-400 hover:text-[#d2ff00] transition-colors"
                                                    title={t.projects.visitRepo}
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
                                                        <path fillRule="evenodd" d="M8.636 3.5a.5.5 0 0 0-.5-.5H1.5A1.5 1.5 0 0 0 0 4.5v10A1.5 1.5 0 0 0 1.5 16h10a1.5 1.5 0 0 0 1.5-1.5V7.864a.5.5 0 0 0-1 0V14.5a.5.5 0 0 1-.5.5h-10a.5.5 0 0 1-.5-.5v-10a.5.5 0 0 1 .5-.5h6.636a.5.5 0 0 0 .5-.5z"/>
                                                        <path fillRule="evenodd" d="M16 .5a.5.5 0 0 0-.5-.5h-5a.5.5 0 0 0 0 1h3.793L6.146 9.146a.5.5 0 1 0 .708.708L15 1.707V5.5a.5.5 0 0 0 1 0v-5z"/>
                                                    </svg>
                                                </a>
                                            </div>

                                            {/* Viewport da Imagem do Projeto */}
                                            <div className="relative overflow-hidden bg-black aspect-video flex items-center justify-center group/img">
                                                <img
                                                    src={getAssetUrl(project.image)}
                                                    alt={project.title}
                                                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover/img:scale-105"
                                                    loading="lazy"
                                                />

                                                {/* Gradiente sutil inferior */}
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                                                {/* Chip Flutuante de Status / Arquitetura */}
                                                <div className="absolute bottom-3 left-3 bg-[#08090b]/90 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full flex items-center gap-2 shadow-lg">
                                                    <span className="w-2 h-2 rounded-full bg-[#d2ff00] animate-ping" />
                                                    <span className="font-mono text-[11px] text-white font-bold">
                                                        {project.tags[0]} • {project.tags[1]}
                                                    </span>
                                                </div>

                                                {/* Botão rápido sobreposto */}
                                                <a
                                                    href={project.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="absolute bottom-3 right-3 btn btn-xs bg-[#d2ff00] hover:bg-[#e0ff33] text-[#08090b] font-display font-black text-[10px] uppercase tracking-wider rounded-lg cursor-target shadow-md"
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

