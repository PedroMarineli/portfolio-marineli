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
                            {language === 'pt' ? 'EN' : 'PT'}
                        </button>
                    </div>
                </div>
            </div>
            
        );
    };

    export default Header;  