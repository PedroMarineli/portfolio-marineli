import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import introImage from './assets/intro.png';
import { useLanguage } from "./context/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const ABOUT_STACK_BADGES = [
    { label: "Platform & DevOps", primary: true },
    { label: "AWS" },
    { label: "Kubernetes" },
    { label: "Terraform" },
    { label: "Docker" },
    { label: "CI/CD & Jenkins" },
    { label: "Python" },
    { label: "Linux" },
];

const AboutMe = () => {
    const containerRef = useRef(null);
    const roleRef = useRef(null);
    const { t } = useLanguage();

    const fullName = "Pedro Henrique Marineli de Oliveira";
    const nameWords = fullName.split(" ");

    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add("(prefers-reduced-motion: no-preference)", () => {
            const masterTl = gsap.timeline({
                scrollTrigger: {
                    trigger: ".about-content-wrapper",
                    start: "top 82%",
                    toggleActions: "play none none none",
                }
            });

            masterTl
                .fromTo(".about-title-bar",
                    { scaleY: 0, transformOrigin: "top" },
                    { scaleY: 1, duration: 0.5, ease: "power3.out" }
                )
                .fromTo(".about-title-text",
                    { x: -18, opacity: 0 },
                    { x: 0, opacity: 1, duration: 0.45, ease: "power3.out" },
                    "-=0.35"
                )
                .fromTo(".name-char",
                    { yPercent: 100, opacity: 0 },
                    { yPercent: 0, opacity: 1, stagger: 0.02, duration: 0.45, ease: "power3.out" },
                    "-=0.25"
                )
                .fromTo(".about-badge",
                    { scale: 0.92, opacity: 0, y: 10 },
                    { scale: 1, opacity: 1, y: 0, stagger: 0.035, duration: 0.35, ease: "power3.out" },
                    "-=0.2"
                )
                .fromTo(".about-paragraph",
                    { y: 16, opacity: 0 },
                    { y: 0, opacity: 1, stagger: 0.12, duration: 0.55, ease: "power3.out" },
                    "-=0.22"
                );

            const targetRole = (t.about.role || "DevOps & Platform Engineer").toUpperCase();
            const scrambleChars = "$#!<>_/*[]012XABCDEF-";
            const scrambleObj = { progress: 0 };

            ScrollTrigger.create({
                trigger: ".about-role-wrapper",
                start: "top 85%",
                once: true,
                onEnter: () => {
                    gsap.fromTo(scrambleObj,
                        { progress: 0 },
                        {
                            progress: 1,
                            duration: 1.0,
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

            gsap.to(".about-status-dot", {
                opacity: 0.45,
                repeat: -1,
                yoyo: true,
                duration: 1.4,
                ease: "sine.inOut"
            });
        });

        return () => mm.revert();
    }, { scope: containerRef, dependencies: [t.about.role] });

    return (
        <section ref={containerRef} className="min-h-screen flex flex-col items-center justify-center py-24 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full overflow-hidden" id="about">

            {/* Section Header */}
            <div className="flex items-center gap-4 self-start mb-12 sm:mb-14">
                <div
                    className="about-title-bar w-1 h-10 sm:h-12 bg-[#d2ff00] rounded-full origin-top"
                    aria-hidden="true"
                />
                <h2 className="about-title-text text-3xl sm:text-4xl md:text-5xl font-extrabold font-display text-white uppercase tracking-[-0.025em]">
                    {t.about.title}
                </h2>
            </div>

            <div className="about-content-wrapper flex flex-col lg:flex-row items-center lg:items-start gap-12 lg:gap-16 w-full">

                {/* Portrait */}
                <div className="shrink-0 relative p-1.5 rounded-[2.25rem] ring-1 ring-white/15 bg-white/[0.02]">
                    <img
                        src={introImage}
                        alt="Pedro Henrique Marineli"
                        className="mask mask-squircle w-52 sm:w-64 lg:w-72 aspect-square object-cover cursor-target"
                    />
                </div>

                {/* Editorial Bio */}
                <div className="flex flex-col gap-5 text-center lg:text-left flex-1 max-w-3xl">

                    <div className="about-name-container space-y-2.5">
                        <h3 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-display text-white tracking-[-0.025em] leading-[1.12] flex flex-wrap justify-center lg:justify-start gap-x-3 gap-y-1">
                            {nameWords.map((word, wIdx) => (
                                <span key={wIdx} className="inline-block whitespace-nowrap overflow-hidden py-0.5">
                                    {word.split("").map((char, cIdx) => (
                                        <span key={cIdx} className="name-char inline-block will-change-transform">
                                            {char}
                                        </span>
                                    ))}
                                </span>
                            ))}
                        </h3>

                        {/* Status & Role */}
                        <div className="about-role-wrapper flex items-center gap-2.5 justify-center lg:justify-start pt-1">
                            <span className="about-status-dot inline-flex rounded-full h-2 w-2 bg-[#d2ff00]" aria-hidden="true" />
                            <p
                                ref={roleRef}
                                className="text-xs sm:text-sm font-mono text-[#d2ff00] font-semibold uppercase tracking-[0.14em]"
                            >
                                {t.about.role}
                            </p>
                        </div>
                    </div>

                    {/* Stack Badges */}
                    <div className="flex flex-wrap gap-2 justify-center lg:justify-start pt-1">
                        {ABOUT_STACK_BADGES.map((badge) => (
                            <span
                                key={badge.label}
                                className={`about-badge cursor-target font-mono text-xs px-3 py-1.5 rounded-lg border transition-[color,border-color,background-color] duration-150 ${
                                    badge.primary
                                        ? "bg-[#d2ff00] border-[#d2ff00] text-[#08090b] font-bold"
                                        : "bg-white/[0.03] border-white/[0.08] text-slate-300 hover:border-[#d2ff00]/50 hover:text-[#d2ff00] hover:bg-[#d2ff00]/[0.06]"
                                }`}
                            >
                                {badge.label}
                            </span>
                        ))}
                    </div>

                    {/* Paragraphs (65ch reading measure) */}
                    <div className="space-y-4 mt-2 text-slate-300 text-base sm:text-[1.0625rem] leading-relaxed font-body max-w-[65ch] mx-auto lg:mx-0">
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
