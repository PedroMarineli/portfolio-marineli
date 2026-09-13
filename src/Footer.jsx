import { useRef, useState } from "react";
import emailjs from '@emailjs/browser';
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "./context/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
    const footerRef = useRef();
    const form = useRef();
    const [status, setStatus] = useState("");
    const { t } = useLanguage();

    const sendEmail = (e) => {
        e.preventDefault();
        setStatus("sending");

        const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID';
        const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID';
        const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY';

        emailjs.sendForm(serviceId, templateId, form.current, publicKey)
            .then(() => {
                setStatus("success");
                e.target.reset();
                setTimeout(() => setStatus(""), 5000);
            }, (error) => {
                console.error("EmailJS Error:", error);
                setStatus("error");
                setTimeout(() => setStatus(""), 5000);
            });
    };

    useGSAP(() => {
        const el = footerRef.current; 

        // 1. Entrada Escalonada dos Blocos do Rodapé
        gsap.fromTo("footer > *", 
            { y: 30, opacity: 0 },
            { 
                scrollTrigger: {
                    trigger: el, 
                    start: "top 90%", 
                    toggleActions: "play none none none" 
                },
                y: 0, 
                opacity: 1,
                duration: 0.7,
                stagger: 0.1, 
                ease: "power3.out"
            }
        );

        // 2. Traços Verdes Verticais nos Títulos das Colunas
        gsap.fromTo(".footer-bar",
            { scaleY: 0, transformOrigin: "top" },
            {
                scrollTrigger: {
                    trigger: el,
                    start: "top 90%",
                },
                scaleY: 1,
                duration: 0.5,
                stagger: 0.08,
                ease: "power2.out"
            }
        );

        // 3. Ícones Sociais com Entrada Suave
        gsap.fromTo(".social-icon", 
            { scale: 0.6, opacity: 0 },
            {
                scrollTrigger: {
                    trigger: el, 
                    start: "top 90%", 
                },
                scale: 1,
                opacity: 1,
                duration: 0.4,
                delay: 0.2, 
                stagger: 0.08,
                ease: "back.out(1.8)" 
            }
        );

    }, { scope: footerRef });

    return (
        <footer 
            ref={footerRef} 
            className="footer sm:footer-horizontal text-slate-300 p-10 bg-[#0e1117] border-t border-white/10 mt-20" 
            id="contact"
        >
            {/* Coluna 1: Marca & Tecnologias */}
            <aside className="space-y-3">
                <h3 className="font-display text-3xl font-black text-white tracking-tight flex items-center">
                    marineli<span className="text-[#d2ff00]">.</span>tech
                </h3>
                <p className="text-sm text-slate-400 font-body">
                    &copy; 2026 Pedro Marineli. {t.footer.rights}
                </p>
                <div className="flex flex-wrap gap-2 mt-2 items-center">
                    <span className="font-mono text-xs text-slate-500">{t.footer.developedWith}</span>
                    <span className="font-mono text-[10px] bg-white/5 border border-white/10 text-slate-300 px-2 py-0.5 rounded hover:border-[#d2ff00]/40 transition-colors">React 19</span>
                    <span className="font-mono text-[10px] bg-white/5 border border-white/10 text-slate-300 px-2 py-0.5 rounded hover:border-[#d2ff00]/40 transition-colors">Three.js</span>
                    <span className="font-mono text-[10px] bg-white/5 border border-white/10 text-slate-300 px-2 py-0.5 rounded hover:border-[#d2ff00]/40 transition-colors">GSAP</span>
                    <span className="font-mono text-[10px] bg-white/5 border border-white/10 text-slate-300 px-2 py-0.5 rounded hover:border-[#d2ff00]/40 transition-colors">Tailwind CSS</span>
                </div>
            </aside>
            
            {/* Coluna 2: Links de Navegação */}
            <nav className="space-y-2">
                <div className="flex items-center gap-2 mb-2">
                    <div className="footer-bar w-1 h-4 bg-[#d2ff00] rounded-full origin-top" aria-hidden="true" />
                    <h6 className="font-mono text-xs uppercase tracking-widest text-[#d2ff00] font-bold">
                        {t.footer.navigation}
                    </h6>
                </div>
                <a className="link link-hover text-slate-400 hover:text-[#d2ff00] text-sm font-body cursor-target block py-0.5 transition-colors" href="#home">{t.header.home}</a>
                <a className="link link-hover text-slate-400 hover:text-[#d2ff00] text-sm font-body cursor-target block py-0.5 transition-colors" href="#projects">{t.header.projects}</a>
                <a className="link link-hover text-slate-400 hover:text-[#d2ff00] text-sm font-body cursor-target block py-0.5 transition-colors" href="#work">{t.header.experience}</a>
                <a className="link link-hover text-slate-400 hover:text-[#d2ff00] text-sm font-body cursor-target block py-0.5 transition-colors" href="#about">{t.header.about}</a>
            </nav>
            
            {/* Coluna 3: Formulário de Contato sem caixa externa */}
            <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-2 w-full max-w-xs">
                <div className="flex items-center gap-2 mb-1">
                    <div className="footer-bar w-1 h-4 bg-[#d2ff00] rounded-full origin-top" aria-hidden="true" />
                    <h6 className="font-mono text-xs uppercase tracking-widest text-[#d2ff00] font-bold">
                        {t.footer.contact}
                    </h6>
                </div>
                <input 
                    type="text" 
                    name="user_name" 
                    placeholder={t.footer.name} 
                    className="bg-white/5 border border-white/15 focus:border-[#d2ff00] focus:ring-1 focus:ring-[#d2ff00] rounded-xl text-sm px-3.5 py-2 text-white placeholder-slate-500 transition-colors w-full outline-none" 
                    required 
                />
                <input 
                    type="email" 
                    name="user_email" 
                    placeholder={t.footer.email} 
                    className="bg-white/5 border border-white/15 focus:border-[#d2ff00] focus:ring-1 focus:ring-[#d2ff00] rounded-xl text-sm px-3.5 py-2 text-white placeholder-slate-500 transition-colors w-full outline-none" 
                    required 
                />
                <textarea 
                    name="message" 
                    rows={2}
                    placeholder={t.footer.message} 
                    className="bg-white/5 border border-white/15 focus:border-[#d2ff00] focus:ring-1 focus:ring-[#d2ff00] rounded-xl text-sm px-3.5 py-2 text-white placeholder-slate-500 transition-colors w-full outline-none resize-none" 
                    required
                ></textarea>
                <button 
                    type="submit" 
                    className="btn bg-[#d2ff00] hover:bg-[#e0ff33] text-[#08090b] border-none font-display font-black text-xs uppercase tracking-wider rounded-xl cursor-target py-2 shadow-[0_0_15px_rgba(210,255,0,0.25)] hover:shadow-[0_0_25px_rgba(210,255,0,0.4)] hover:scale-[1.02] active:scale-95 transition-all" 
                    disabled={status === "sending"}
                >
                    {status === "sending" ? t.footer.sending : t.footer.send}
                </button>
                {status === "success" && <p className="text-emerald-400 text-xs mt-1 font-mono">{t.footer.success}</p>}
                {status === "error" && <p className="text-rose-400 text-xs mt-1 font-mono">{t.footer.error}</p>}
            </form>
            
            {/* Coluna 4: Redes Sociais */}
            <nav className="space-y-2">
                <div className="flex items-center gap-2 mb-2">
                    <div className="footer-bar w-1 h-4 bg-[#d2ff00] rounded-full origin-top" aria-hidden="true" />
                    <h6 className="font-mono text-xs uppercase tracking-widest text-[#d2ff00] font-bold">
                        {t.footer.social}
                    </h6>
                </div>
                <div className="flex items-center gap-4 pt-1">
                    <a 
                        href="https://github.com/PedroMarineli" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        aria-label="GitHub"
                        className="cursor-target social-icon text-white hover:text-[#d2ff00] hover:scale-125 hover:rotate-6 transform transition-all duration-200 inline-flex items-center justify-center p-1.5 rounded-lg hover:bg-white/5"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" className="bi bi-github" viewBox="0 0 16 16">
                            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"/>
                        </svg>
                    </a>
                    <a 
                        href="https://www.linkedin.com/in/pedromarineli/" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        aria-label="LinkedIn"
                        className="cursor-target social-icon text-white hover:text-[#d2ff00] hover:scale-125 hover:rotate-6 transform transition-all duration-200 inline-flex items-center justify-center p-1.5 rounded-lg hover:bg-white/5"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" className="bi bi-linkedin" viewBox="0 0 16 16">
                            <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z"/>
                        </svg>
                    </a>
                    <a 
                        href="https://medium.com/@pedrohenrique.marineli" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        aria-label="Medium"
                        className="cursor-target social-icon text-white hover:text-[#d2ff00] hover:scale-125 hover:rotate-6 transform transition-all duration-200 inline-flex items-center justify-center p-1.5 rounded-lg hover:bg-white/5"
                    >             
                        <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" className="bi bi-medium" viewBox="0 0 16 16">
                            <path d="M9.025 8c0 2.485-2.02 4.5-4.513 4.5A4.506 4.506 0 0 1 0 8c0-2.486 2.02-4.5 4.512-4.5A4.506 4.506 0 0 1 9.025 8m4.95 0c0 2.34-1.01 4.236-2.256 4.236S9.463 10.339 9.463 8c0-2.34 1.01-4.236 2.256-4.236S13.975 5.661 13.975 8M16 8c0 2.096-.355 3.795-.794 3.795-.438 0-.793-1.7-.793-3.795 0-2.096.355-3.795.794-3.795.438 0 .793 1.699.793 3.795"/>
                        </svg>
                    </a>
                </div>
            </nav>
        </footer>
    );
};

export default Footer;
