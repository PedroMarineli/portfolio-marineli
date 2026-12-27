import { useGSAP } from "@gsap/react";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "./context/LanguageContext";

const NAV_ITEMS = [
    { id: "home", key: "home" },
    { id: "projects", key: "projects" },
    { id: "work", key: "experience" },
    { id: "about", key: "about" },
];

const Header = () => {
    const header = useRef(null);
    const menuRef = useRef(null);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");
    const { t, language, toggleLanguage } = useLanguage();

    useEffect(() => {
        if (!isMenuOpen) return;

        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                setIsMenuOpen(false);
            }
        };

        const handleClickOutside = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setIsMenuOpen(false);
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isMenuOpen]);

    useGSAP(() => {
        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        gsap.set(header.current, { yPercent: -110, opacity: 0 });

        let isVisible = false;

        const updateVisibility = () => {
            if (!header.current) return;
            const scrollY = window.scrollY || document.documentElement.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight;
            const clientHeight = window.innerHeight;
            const distFromBottom = scrollHeight - (scrollY + clientHeight);

            const shouldBeVisible = scrollY >= 120 && distFromBottom >= 220;

            if (shouldBeVisible !== isVisible) {
                isVisible = shouldBeVisible;
                if (!shouldBeVisible) {
                    setIsMenuOpen(false);
                }
                if (shouldBeVisible) {
                    gsap.to(header.current, {
                        yPercent: 0,
                        opacity: 1,
                        duration: prefersReduced ? 0.15 : 0.28,
                        ease: "power3.out",
                        overwrite: "auto",
                    });
                } else {
                    gsap.to(header.current, {
                        yPercent: -110,
                        opacity: 0,
                        duration: prefersReduced ? 0.12 : 0.22,
                        ease: "power2.out",
                        overwrite: "auto",
                    });
                }
            }
        };

        window.addEventListener("scroll", updateVisibility, { passive: true });
        window.addEventListener("resize", updateVisibility, { passive: true });
        updateVisibility();

        NAV_ITEMS.forEach(({ id }) => {
            const targetSection = document.getElementById(id);
            if (targetSection) {
                ScrollTrigger.create({
                    trigger: targetSection,
                    start: "top center",
                    end: "bottom center",
                    onEnter: () => setActiveSection(id),
                    onEnterBack: () => setActiveSection(id),
                });
            }
        });

        return () => {
            window.removeEventListener("scroll", updateVisibility);
            window.removeEventListener("resize", updateVisibility);
        };
    }, []);

    const handleNavClick = () => {
        setIsMenuOpen(false);
    };

    return (
        <header ref={header} className="fixed top-0 left-0 w-full z-50 pt-3 pb-3 px-3 sm:px-8 pointer-events-none">
            <nav
                aria-label="Primary"
                className="header-navbar max-w-7xl mx-auto bg-[#0d1016]/90 backdrop-blur-md border border-white/[0.08] shadow-[0_12px_32px_rgba(0,0,0,0.45)] px-3 sm:px-6 md:px-8 h-16 rounded-2xl pointer-events-auto flex items-center justify-between"
            >
                <div className="flex-1 min-w-0 flex items-center gap-2">
                    <div ref={menuRef} className="relative lg:hidden">
                        <button
                            type="button"
                            onClick={() => setIsMenuOpen((prev) => !prev)}
                            aria-expanded={isMenuOpen}
                            aria-controls="mobile-nav"
                            aria-label={isMenuOpen ? t.header.closeMenu : t.header.openMenu}
                            className="btn-tactile min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-slate-200 hover:text-[#d2ff00] hover:bg-white/[0.05] cursor-target"
                        >
                            <span className="w-5 h-4 flex flex-col justify-between py-0.5" aria-hidden="true">
                                <span
                                    className={`block h-[1.5px] w-5 bg-current rounded-full transition-transform duration-200 ease-[var(--ease-out)] ${
                                        isMenuOpen ? "translate-y-[5.5px] rotate-45" : ""
                                    }`}
                                />
                                <span
                                    className={`block h-[1.5px] w-3.5 bg-current rounded-full transition-opacity duration-150 ${
                                        isMenuOpen ? "opacity-0" : "opacity-100"
                                    }`}
                                />
                                <span
                                    className={`block h-[1.5px] w-5 bg-current rounded-full transition-transform duration-200 ease-[var(--ease-out)] ${
                                        isMenuOpen ? "-translate-y-[5.5px] -rotate-45" : ""
                                    }`}
                                />
                            </span>
                        </button>

                        <ul
                            id="mobile-nav"
                            className={`absolute left-0 top-full mt-2.5 w-56 bg-[#0d1016]/95 backdrop-blur-xl border border-white/[0.1] rounded-2xl p-2 shadow-2xl space-y-1 z-50 origin-top-left transition-[opacity,transform] duration-180 ease-[var(--ease-out)] ${
                                isMenuOpen
                                    ? "opacity-100 scale-100 pointer-events-auto"
                                    : "opacity-0 scale-95 pointer-events-none"
                            }`}
                        >
                            {NAV_ITEMS.map(({ id, key }) => {
                                const isActive = activeSection === id;
                                return (
                                    <li key={id}>
                                        <a
                                            href={`#${id}`}
                                            onClick={handleNavClick}
                                            className={`min-h-[44px] px-3.5 rounded-xl flex items-center justify-between text-sm font-mono uppercase tracking-wider transition-colors duration-150 ${
                                                isActive
                                                    ? "bg-[#d2ff00]/10 text-[#d2ff00] font-semibold"
                                                    : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
                                            }`}
                                        >
                                            <span>{t.header[key]}</span>
                                            {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#d2ff00]" aria-hidden="true" />}
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    <a
                        href="#home"
                        className="text-xl sm:text-2xl md:text-[1.65rem] font-display font-extrabold tracking-tight text-white cursor-target flex items-center whitespace-nowrap py-1"
                    >
                        marineli<span className="text-[#d2ff00]">.</span>tech
                    </a>
                </div>

                <div className="hidden lg:flex items-center">
                    <ul className="flex items-center gap-8 text-xs font-mono uppercase tracking-[0.14em] font-medium">
                        {NAV_ITEMS.map(({ id, key }) => {
                            const isActive = activeSection === id;
                            return (
                                <li key={id}>
                                    <a
                                        href={`#${id}`}
                                        className={`cursor-target relative py-2 inline-flex items-center transition-colors duration-180 ${
                                            isActive
                                                ? "text-[#d2ff00] font-semibold"
                                                : "text-slate-300 hover:text-white"
                                        }`}
                                    >
                                        <span>{t.header[key]}</span>
                                        <span
                                            aria-hidden="true"
                                            className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#d2ff00] rounded-full origin-left transition-transform duration-200 ease-[var(--ease-out)] ${
                                                isActive ? "scale-x-100" : "scale-x-0"
                                            }`}
                                        />
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                <div className="w-auto lg:flex-1 shrink-0 flex items-center justify-end">
                    <button
                        type="button"
                        onClick={toggleLanguage}
                        className="btn-tactile min-h-[38px] text-xs font-mono font-semibold uppercase tracking-wider text-slate-300 hover:text-white bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.1] hover:border-[#d2ff00]/40 rounded-xl px-2.5 sm:px-3 gap-2 cursor-target inline-flex items-center lg:ml-6"
                        title={language === 'pt' ? "Switch to English" : "Mudar para Português"}
                        aria-label={language === 'pt' ? "Switch language to English" : "Mudar idioma para Português"}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" className="text-[#d2ff00] shrink-0" viewBox="0 0 16 16" aria-hidden="true">
                            <path d="M4.545 6.714 4.11 8H3l1.862-5h1.284L8 8H6.833l-.435-1.286zm1.634-.736L5.5 3.956h-.049l-.679 2.022z"/>
                            <path d="M0 2a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v3h3a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-3H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1zm7.138 9.995q.289.451.63.846c-.748.575-1.673 1.001-2.768 1.292.178.217.451.635.555.867 1.125-.359 2.08-.844 2.886-1.494.777.665 1.739 1.165 2.93 1.472.133-.254.414-.673.629-.89-1.125-.253-2.057-.694-2.82-1.284.681-.747 1.222-1.651 1.621-2.757H14V8h-3v1.047h.765c-.318.844-.74 1.546-1.272 2.13a6 6 0 0 1-.415-.492 2 2 0 0 1-.94.31"/>
                        </svg>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                            <span className={language === "pt" ? "text-[#d2ff00] font-bold" : "text-slate-500"}>PT</span>
                            <span className="text-slate-600">/</span>
                            <span className={language === "en" ? "text-[#d2ff00] font-bold" : "text-slate-500"}>EN</span>
                        </span>
                    </button>
                </div>
            </nav>
        </header>
    );
};

export default Header;
