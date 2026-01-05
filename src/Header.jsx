import { useGSAP } from "@gsap/react";
import { isValidElement, useRef } from "react";
import { gsap } from "gsap"; 
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "./context/LanguageContext";

const Header = () => {
        const header = useRef(null);
        const { t, language, toggleLanguage } = useLanguage();

        useGSAP(() => {
            gsap.to(header.current, {
                padding: 25, 
                scrollTrigger: {
                    trigger: header.current, 
                    pin: true,
                    pinSpacing: false,
                    start: 'top top',
                    end: "max",
                    toggleActions: "play none none reverse",
                    onLeave: () => {
                        gsap.to(header.current, { autoAlpha: 0, duration: 0.3, ease: 'power1.in', padding: 25 });
                    },
                    onEnterBack: () => {
                        gsap.to(header.current, { autoAlpha: 1, duration: 0.3, ease: 'power1.out', padding: 25});
                    }
                },
                ease: 'sine.inOut',
            });

            gsap.to(".navbar", {
                borderRadius: 20, 
                height: "5rem",
                scrollTrigger: {
                    trigger: header.current, 
                    start: 'top top',
                    end: "max",
                    toggleActions: "play none none reverse"
                },
                ease: 'sine.inOut',
            });

            const links = header.current.querySelectorAll("a[href^='#']");
            links.forEach(link => {
                const targetId = link.getAttribute("href");
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    ScrollTrigger.create({
                        trigger: targetSection,
                        start: "top center",
                        end: "bottom center",
                        toggleClass: { targets: link, className: "text-primary" }
                    });
                }
            });
        }, { scope: header });

        return (
            <div ref={header} className="z-50 ">
                <div className="navbar top-0 bg-base-300 shadow-sm px-8 h-30">
                    <div className="navbar-start">
                        <div className="dropdown">
                            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                            </div>
                            <ul
                                tabIndex={0}
                                className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-52 p-2 shadow">
                                <li><a href="#home">{t.header.home}</a></li>
                                <li><a href="#projects">{t.header.projects}</a></li>
                                <li><a href="#work">{t.header.experience}</a></li>
                                <li><a href="#about">{t.header.about}</a></li>
                            </ul>
                        </div>
                        <a className="text-3xl font-cal-sans font-bold">marineli.tech</a>
                    </div>

                    <div className="navbar-center hidden lg:flex">
                        <ul className="menu-horizontal px-1 gap-6 text-lg">
                            <li className="cursor-target"><a href="#home">{t.header.home}</a></li>
                            <li className="cursor-target "><a href="#projects">{t.header.projects}</a></li>
                            <li className="cursor-target "><a href="#work">{t.header.experience}</a></li>
                            <li className="cursor-target "><a href="#about">{t.header.about}</a></li>
                        </ul>
                    </div>

                    <div className="navbar-end">
                        <button 
                            onClick={toggleLanguage} 
                            className="btn btn-ghost btn-sm font-bold cursor-target"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" class="bi bi-translate" viewBox="0 0 16 16">
                                <path d="M4.545 6.714 4.11 8H3l1.862-5h1.284L8 8H6.833l-.435-1.286zm1.634-.736L5.5 3.956h-.049l-.679 2.022z"/>
                                <path d="M0 2a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v3h3a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-3H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1zm7.138 9.995q.289.451.63.846c-.748.575-1.673 1.001-2.768 1.292.178.217.451.635.555.867 1.125-.359 2.08-.844 2.886-1.494.777.665 1.739 1.165 2.93 1.472.133-.254.414-.673.629-.89-1.125-.253-2.057-.694-2.82-1.284.681-.747 1.222-1.651 1.621-2.757H14V8h-3v1.047h.765c-.318.844-.74 1.546-1.272 2.13a6 6 0 0 1-.415-.492 2 2 0 0 1-.94.31"/>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
            
        );
    };

    export default Header;  