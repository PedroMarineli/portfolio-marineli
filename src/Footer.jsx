import { useEffect, useRef, useState } from "react";
import emailjs from '@emailjs/browser';
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "./context/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const EMAILJS_PLACEHOLDERS = new Set([
    "YOUR_SERVICE_ID",
    "YOUR_TEMPLATE_ID",
    "YOUR_PUBLIC_KEY",
]);

const isConfiguredEnvValue = (value) => {
    if (typeof value !== "string") return false;
    const trimmed = value.trim();
    return trimmed.length > 0 && !EMAILJS_PLACEHOLDERS.has(trimmed);
};

const getEmailJsConfig = () => {
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() ?? "";
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim() ?? "";
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() ?? "";

    const missingVars = [];
    if (!isConfiguredEnvValue(serviceId)) missingVars.push("VITE_EMAILJS_SERVICE_ID");
    if (!isConfiguredEnvValue(templateId)) missingVars.push("VITE_EMAILJS_TEMPLATE_ID");
    if (!isConfiguredEnvValue(publicKey)) missingVars.push("VITE_EMAILJS_PUBLIC_KEY");

    return {
        serviceId,
        templateId,
        publicKey,
        missingVars,
        isConfigured: missingVars.length === 0,
    };
};

const Footer = () => {
    const footerRef = useRef();
    const form = useRef();
    const statusTimeoutRef = useRef(null);
    const [status, setStatus] = useState("");
    const { t } = useLanguage();

    useEffect(() => {
        return () => {
            if (statusTimeoutRef.current) {
                clearTimeout(statusTimeoutRef.current);
            }
        };
    }, []);

    const scheduleStatusReset = () => {
        if (statusTimeoutRef.current) {
            clearTimeout(statusTimeoutRef.current);
        }
        statusTimeoutRef.current = setTimeout(() => {
            setStatus("");
            statusTimeoutRef.current = null;
        }, 5000);
    };

    const sendEmail = (e) => {
        e.preventDefault();

        const { serviceId, templateId, publicKey, missingVars, isConfigured } = getEmailJsConfig();

        if (!isConfigured) {
            console.warn(
                `EmailJS não configurado. Variáveis ausentes ou inválidas: ${missingVars.join(", ")}. Consulte .env.example.`
            );
            setStatus("unconfigured");
            scheduleStatusReset();
            return;
        }

        setStatus("sending");

        emailjs.sendForm(serviceId, templateId, form.current, publicKey)
            .then(() => {
                setStatus("success");
                e.target.reset();
                scheduleStatusReset();
            }, (error) => {
                console.error("EmailJS Error:", error);
                setStatus("error");
                scheduleStatusReset();
            });
    };

    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add("(prefers-reduced-motion: no-preference)", () => {
            const el = footerRef.current;

            gsap.fromTo(".footer-col",
                { y: 20, opacity: 0 },
                {
                    scrollTrigger: {
                        trigger: el,
                        start: "top 90%",
                        toggleActions: "play none none none"
                    },
                    y: 0,
                    opacity: 1,
                    duration: 0.55,
                    stagger: 0.08,
                    ease: "power3.out"
                }
            );

            gsap.fromTo(".footer-bar",
                { scaleY: 0, transformOrigin: "top" },
                {
                    scrollTrigger: {
                        trigger: el,
                        start: "top 90%",
                        toggleActions: "play none none none"
                    },
                    scaleY: 1,
                    duration: 0.45,
                    stagger: 0.08,
                    ease: "power3.out"
                }
            );

            gsap.fromTo(".social-icon",
                { y: 10, opacity: 0 },
                {
                    scrollTrigger: {
                        trigger: el,
                        start: "top 90%",
                        toggleActions: "play none none none"
                    },
                    y: 0,
                    opacity: 1,
                    duration: 0.35,
                    delay: 0.15,
                    stagger: 0.06,
                    ease: "power3.out"
                }
            );
        });

        return () => mm.revert();
    }, { scope: footerRef });

    return (
        <footer
            ref={footerRef}
            className="text-slate-300 bg-[#0d1016] border-t border-white/[0.08] mt-20 py-14 sm:py-16 px-4 sm:px-6 lg:px-8"
            id="contact"
        >
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">

                {/* Column 1: Brand & Stack */}
                <aside className="footer-col lg:col-span-4 space-y-4">
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center">
                        marineli<span className="text-[#d2ff00]">.</span>tech
                    </h3>
                    <p className="text-sm text-slate-400 font-body tabular-nums">
                        &copy; 2026 Pedro Marineli. {t.footer.rights}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1 items-center">
                        <span className="font-mono text-xs text-slate-500 mr-1">{t.footer.developedWith}</span>
                        {["React 19", "Three.js", "GSAP", "Tailwind CSS"].map((tech) => (
                            <span
                                key={tech}
                                className="font-mono text-[10px] bg-white/[0.03] border border-white/[0.08] text-slate-300 px-2 py-0.5 rounded-md hover:border-[#d2ff00]/40 hover:text-white transition-colors duration-150"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </aside>

                {/* Column 2: Navigation */}
                <nav aria-label={t.footer.navigation} className="footer-col lg:col-span-2 space-y-2.5">
                    <div className="flex items-center gap-2 mb-3">
                        <div className="footer-bar w-1 h-4 bg-[#d2ff00] rounded-full origin-top" aria-hidden="true" />
                        <h6 className="font-mono text-xs uppercase tracking-[0.14em] text-[#d2ff00] font-semibold">
                            {t.footer.navigation}
                        </h6>
                    </div>
                    <ul className="space-y-1.5">
                        <li><a className="text-slate-400 hover:text-[#d2ff00] text-sm font-body cursor-target inline-block py-1 transition-colors duration-150" href="#home">{t.header.home}</a></li>
                        <li><a className="text-slate-400 hover:text-[#d2ff00] text-sm font-body cursor-target inline-block py-1 transition-colors duration-150" href="#projects">{t.header.projects}</a></li>
                        <li><a className="text-slate-400 hover:text-[#d2ff00] text-sm font-body cursor-target inline-block py-1 transition-colors duration-150" href="#work">{t.header.experience}</a></li>
                        <li><a className="text-slate-400 hover:text-[#d2ff00] text-sm font-body cursor-target inline-block py-1 transition-colors duration-150" href="#about">{t.header.about}</a></li>
                    </ul>
                </nav>

                {/* Column 3: Contact Form */}
                <form ref={form} onSubmit={sendEmail} className="footer-col lg:col-span-4 flex flex-col gap-2.5 w-full max-w-md">
                    <div className="flex items-center gap-2 mb-1">
                        <div className="footer-bar w-1 h-4 bg-[#d2ff00] rounded-full origin-top" aria-hidden="true" />
                        <h6 className="font-mono text-xs uppercase tracking-[0.14em] text-[#d2ff00] font-semibold">
                            {t.footer.contact}
                        </h6>
                    </div>

                    <div>
                        <label htmlFor="contact-name" className="sr-only">{t.footer.name}</label>
                        <input
                            id="contact-name"
                            type="text"
                            name="user_name"
                            placeholder={t.footer.name}
                            className="bg-white/[0.04] border border-white/[0.12] focus:border-[#d2ff00] focus:ring-2 focus:ring-[#d2ff00]/20 rounded-xl text-sm px-3.5 py-2.5 text-white placeholder-slate-500 transition-[border-color,box-shadow,background-color] duration-150 w-full outline-none"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="contact-email" className="sr-only">{t.footer.email}</label>
                        <input
                            id="contact-email"
                            type="email"
                            name="user_email"
                            placeholder={t.footer.email}
                            className="bg-white/[0.04] border border-white/[0.12] focus:border-[#d2ff00] focus:ring-2 focus:ring-[#d2ff00]/20 rounded-xl text-sm px-3.5 py-2.5 text-white placeholder-slate-500 transition-[border-color,box-shadow,background-color] duration-150 w-full outline-none"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="contact-message" className="sr-only">{t.footer.message}</label>
                        <textarea
                            id="contact-message"
                            name="message"
                            rows={2}
                            placeholder={t.footer.message}
                            className="bg-white/[0.04] border border-white/[0.12] focus:border-[#d2ff00] focus:ring-2 focus:ring-[#d2ff00]/20 rounded-xl text-sm px-3.5 py-2.5 text-white placeholder-slate-500 transition-[border-color,box-shadow,background-color] duration-150 w-full outline-none resize-none"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn-tactile min-h-[44px] bg-[#d2ff00] hover:bg-[#dff94d] disabled:opacity-70 disabled:cursor-not-allowed text-[#08090b] font-display font-extrabold text-xs uppercase tracking-[0.12em] rounded-xl cursor-target py-2.5 px-5 inline-flex items-center justify-center gap-2"
                        disabled={status === "sending"}
                    >
                        {status === "sending" && (
                            <svg className="animate-spin h-3.5 w-3.5 text-[#08090b]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                            </svg>
                        )}
                        <span>{status === "sending" ? t.footer.sending : t.footer.send}</span>
                    </button>

                    <div role="status" aria-live="polite">
                        {status === "success" && (
                            <p className="text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 rounded-xl px-3 py-2 text-xs mt-1 font-mono">
                                {t.footer.success}
                            </p>
                        )}
                        {status === "error" && (
                            <p className="text-rose-300 bg-rose-500/10 border border-rose-500/25 rounded-xl px-3 py-2 text-xs mt-1 font-mono">
                                {t.footer.error}
                            </p>
                        )}
                        {status === "unconfigured" && (
                            <p className="text-amber-300 bg-amber-500/10 border border-amber-500/25 rounded-xl px-3 py-2 text-xs mt-1 font-mono">
                                {import.meta.env.DEV ? t.footer.devUnconfigured : t.footer.unconfigured}
                            </p>
                        )}
                    </div>
                </form>

                {/* Column 4: Social */}
                <nav aria-label={t.footer.social} className="footer-col lg:col-span-2 space-y-3">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="footer-bar w-1 h-4 bg-[#d2ff00] rounded-full origin-top" aria-hidden="true" />
                        <h6 className="font-mono text-xs uppercase tracking-[0.14em] text-[#d2ff00] font-semibold">
                            {t.footer.social}
                        </h6>
                    </div>
                    <div className="flex items-center gap-3 pt-1">
                        <a
                            href="https://github.com/PedroMarineli"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            className="btn-tactile cursor-target social-icon w-11 h-11 bg-white/[0.03] border border-white/[0.08] hover:border-[#d2ff00]/50 text-slate-200 hover:text-[#d2ff00] hover:-translate-y-0.5 inline-flex items-center justify-center rounded-xl"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"/>
                            </svg>
                        </a>
                        <a
                            href="https://www.linkedin.com/in/pedromarineli/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className="btn-tactile cursor-target social-icon w-11 h-11 bg-white/[0.03] border border-white/[0.08] hover:border-[#d2ff00]/50 text-slate-200 hover:text-[#d2ff00] hover:-translate-y-0.5 inline-flex items-center justify-center rounded-xl"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                                <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z"/>
                            </svg>
                        </a>
                        <a
                            href="https://medium.com/@pedrohenrique.marineli"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Medium"
                            className="btn-tactile cursor-target social-icon w-11 h-11 bg-white/[0.03] border border-white/[0.08] hover:border-[#d2ff00]/50 text-slate-200 hover:text-[#d2ff00] hover:-translate-y-0.5 inline-flex items-center justify-center rounded-xl"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                                <path d="M9.025 8c0 2.485-2.02 4.5-4.513 4.5A4.506 4.506 0 0 1 0 8c0-2.486 2.02-4.5 4.512-4.5A4.506 4.506 0 0 1 9.025 8m4.95 0c0 2.34-1.01 4.236-2.256 4.236S9.463 10.339 9.463 8c0-2.34 1.01-4.236 2.256-4.236S13.975 5.661 13.975 8M16 8c0 2.096-.355 3.795-.794 3.795-.438 0-.793-1.7-.793-3.795 0-2.096.355-3.795.794-3.795.438 0 .793 1.699.793 3.795"/>
                            </svg>
                        </a>
                    </div>
                </nav>

            </div>
        </footer>
    );
};

export default Footer;
