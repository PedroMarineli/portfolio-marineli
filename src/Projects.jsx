import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS_DATA } from "./data/projects";
import { useLanguage } from "./context/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
    const containerRef = useRef();
    const sliderRef = useRef();
    const subRef = useRef();
    const { t, language } = useLanguage();

    const handleCardMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
        e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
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

        // 3. Carrossel Infinito Suave
        const loop = gsap.to(sliderRef.current, {
            xPercent: -50,
            repeat: -1,
            duration: 28,
            ease: "linear",
        });

        const slider = sliderRef.current;
        if (slider) {
            const onEnter = () => loop.pause();
            const onLeave = () => loop.play();

            slider.addEventListener("mouseenter", onEnter);
            slider.addEventListener("mouseleave", onLeave);

            return () => {
                slider.removeEventListener("mouseenter", onEnter);
                slider.removeEventListener("mouseleave", onLeave);
            };
        }

    }, { scope: containerRef, dependencies: [language] });

    return (
        <section ref={containerRef} className="min-h-screen flex flex-col items-center py-24 px-4 sm:px-8 gap-8 justify-center overflow-hidden max-w-7xl mx-auto w-full" id="projects">

            {/* Cabeçalho com Traço Verde e Terminal Scramble */}
            <div className="projects-header flex flex-col gap-2 self-start mb-4">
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
                    {language === 'pt' ? "// 04 PROJETOS & REPOSITÓRIOS EM DESTAQUE" : "// 04 FEATURED PROJECTS & REPOSITORIES"}
                </p>
            </div>

            {/* Carrossel de Projetos Garantido 100% Visível */}
            <div className="w-full overflow-hidden mask-image-gradient py-4">

                <div ref={sliderRef} className="flex w-max gap-8 px-4">

                    {[...PROJECTS_DATA, ...PROJECTS_DATA].map((project, index) => (
                        <div
                            key={`${project.id}-${index}`}
                            onMouseMove={handleCardMouseMove}
                            className="spotlight-card bg-[#0e1117] border border-white/10 hover:border-[#d2ff00]/60 rounded-2xl w-80 sm:w-96 shrink-0 transition-all duration-300 shadow-xl hover:shadow-[0_20px_40px_-15px_rgba(210,255,0,0.22)] hover:-translate-y-1.5 flex flex-col overflow-hidden group will-change-transform"
                        >
                            <div className="w-full h-48 overflow-hidden bg-black/40 relative">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none"
                                    loading="lazy"
                                />
                                {project.badge && (
                                    <span className="absolute top-3 right-3 bg-[#d2ff00] text-[#08090b] font-mono text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full shadow-md">
                                        {project.badge}
                                    </span>
                                )}
                            </div>

                            <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                                <div className="space-y-2">
                                    <h3 className="text-xl font-bold font-display text-white group-hover:text-[#d2ff00] transition-colors">
                                        {project.title}
                                    </h3>
                                    <p className="text-slate-300 text-sm font-body leading-relaxed line-clamp-3">
                                        {project.desc[language]}
                                    </p>
                                </div>

                                <div className="space-y-4 mt-auto pt-2">
                                    <div className="flex flex-wrap gap-1.5">
                                        {project.tags.map(tag => (
                                            <span 
                                                key={tag} 
                                                className="cursor-target font-mono text-[11px] bg-white/5 border border-white/10 text-slate-300 px-2.5 py-0.5 rounded-md hover:scale-110 hover:bg-[#d2ff00] hover:text-[#08090b] hover:font-bold hover:shadow-[0_0_10px_rgba(210,255,0,0.5)] transition-all duration-200"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex justify-end pt-2 border-t border-white/5">
                                        <a
                                            href={project.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`btn btn-sm bg-[#d2ff00] hover:bg-[#e0ff33] text-[#08090b] border-none font-display font-black text-xs uppercase tracking-wider rounded-xl cursor-target flex items-center gap-1.5 shadow-[0_0_15px_rgba(210,255,0,0.25)] hover:scale-105 transition-all duration-200 ${!project.link ? 'opacity-40 pointer-events-none' : ''}`}
                                        >
                                            <span>{t.projects.viewCode}</span>
                                            <span>↗</span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
};

export default Projects;
