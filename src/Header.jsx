import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { gsap } from "gsap"; 
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "./context/LanguageContext";

const Header = () => {
    const header = useRef(null);
    const { t, language, toggleLanguage } = useLanguage();

    useGSAP(() => {
        // Smooth transition to floating compact navbar on scroll (subtle geometric rounding)
        gsap.to(".header-navbar", {
            height: "4rem",
            borderRadius: "12px",
            backgroundColor: "rgba(14, 17, 23, 0.92)",
            boxShadow: "0 10px 30px -5px rgba(0, 0, 0, 0.6)",
            borderColor: "rgba(255, 255, 255, 0.16)",
            scrollTrigger: {
                start: "top -20",
                end: "top -80",
                scrub: 0.3,
            }
        });

        gsap.to(header.current, {
            paddingTop: "12px",
            paddingBottom: "12px",
            scrollTrigger: {
                start: "top -20",
                end: "top -80",
                scrub: 0.3,
            }
        });

        // Highlight active navigation section
        const links = header.current.querySelectorAll("a[href^='#']");
        links.forEach(link => {
            const targetId = link.getAttribute("href");
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                ScrollTrigger.create({
                    trigger: targetSection,
                    start: "top center",
                    end: "bottom center",
                    toggleClass: { targets: link, className: "text-[#d2ff00]" }
                });
            }
        });
    }, { scope: header });

    return (
        <header ref={header} className="fixed top-0 left-0 w-full z-50 pt-5 pb-5 px-4 sm:px-8 transition-[padding] duration-200 pointer-events-none">
            <div className="header-navbar navbar max-w-7xl mx-auto bg-[#0e1117]/80 backdrop-blur-md border border-white/10 shadow-lg px-6 sm:px-8 h-20 rounded-xl pointer-events-auto transition-colors duration-300">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden text-white mr-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> 
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> 
                            </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-[#0e1117] border border-white/10 rounded-xl mt-3 w-52 p-3 shadow-2xl space-y-1">
                            <li><a href="#home" className="hover:text-[#d2ff00] text-sm">{t.header.home}</a></li>
                            <li><a href="#projects" className="hover:text-[#d2ff00] text-sm">{t.header.projects}</a></li>
                            <li><a href="#work" className="hover:text-[#d2ff00] text-sm">{t.header.experience}</a></li>
                            <li><a href="#about" className="hover:text-[#d2ff00] text-sm">{t.header.about}</a></li>
                        </ul>
                    </div>
                    <a href="#home" className="text-2xl sm:text-3xl font-display font-black tracking-tight text-white cursor-target flex items-center">
                        marineli<span className="text-[#d2ff00]">.</span>tech
                    </a>
                </div>

                <div className="navbar-center hidden lg:flex">
                    <ul className="flex items-center gap-8 text-sm uppercase tracking-wider font-medium text-slate-300">
                        <li className="cursor-target hover:text-[#d2ff00] transition-colors"><a href="#home">{t.header.home}</a></li>
                        <li className="cursor-target hover:text-[#d2ff00] transition-colors"><a href="#projects">{t.header.projects}</a></li>
                        <li className="cursor-target hover:text-[#d2ff00] transition-colors"><a href="#work">{t.header.experience}</a></li>
                        <li className="cursor-target hover:text-[#d2ff00] transition-colors"><a href="#about">{t.header.about}</a></li>
                    </ul>
                </div>

                <div className="navbar-end">
                    <button 
                        onClick={toggleLanguage} 
                        className="btn btn-ghost btn-sm text-xs font-mono font-bold uppercase tracking-wider text-slate-300 hover:text-[#d2ff00] hover:bg-white/5 border border-white/10 rounded-lg px-3 cursor-target flex items-center gap-2"
                        title={language === 'pt' ? "Switch to English" : "Mudar para Português"}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-translate text-[#d2ff00]" viewBox="0 0 16 16">
                            <path d="M4.545 6.714 4.11 8H3l1.862-5h1.284L8 8H6.833l-.435-1.286zm1.634-.736L5.5 3.956h-.049l-.679 2.022z"/>
                            <path d="M0 2a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v3h3a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-3H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1zm7.138 9.995q.289.451.63.846c-.748.575-1.673 1.001-2.768 1.292.178.217.451.635.555.867 1.125-.359 2.08-.844 2.886-1.494.777.665 1.739 1.165 2.93 1.472.133-.254.414-.673.629-.89-1.125-.253-2.057-.694-2.82-1.284.681-.747 1.222-1.651 1.621-2.757H14V8h-3v1.047h.765c-.318.844-.74 1.546-1.272 2.13a6 6 0 0 1-.415-.492 2 2 0 0 1-.94.31"/>
                        </svg>
                        <span>{language.toUpperCase()}</span>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
