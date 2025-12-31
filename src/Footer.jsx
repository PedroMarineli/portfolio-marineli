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

        // Substitua pelos seus IDs do EmailJS
        // Crie uma conta em https://www.emailjs.com/
        emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form.current, 'YOUR_PUBLIC_KEY')
            .then((result) => {
                console.log(result.text);
                setStatus("success");
                e.target.reset();
                setTimeout(() => setStatus(""), 5000);
            }, (error) => {
                console.log(error.text);
                setStatus("error");
                setTimeout(() => setStatus(""), 5000);
            });
    };

    useGSAP(() => {
        const el = footerRef.current; 

        gsap.from("footer > *", { 
            scrollTrigger: {
                trigger: el, 
                start: "top 95%", 
                toggleActions: "play none none reverse" 
            },
            y: 30, 
            opacity: 0,
            duration: 0.8,
            stagger: 0.1, 
            ease: "power2.out"
        });

        gsap.from(".social-icon", {
            scrollTrigger: {
                trigger: el, 
                start: "top 90%", 
            },
            scale: 0, 
            opacity: 0,
            duration: 0.6,
            delay: 0.4, 
            stagger: 0.2,
            ease: "back.out(1.7)" 
        });

    }, { scope: footerRef });

    return (
        <footer ref={footerRef} className="footer sm:footer-horizontal text-base-content p-10 bg-base-300">
            <aside>
            <h1 className="font-cal-sans text-3xl font-bold">marineli.tech</h1>
            <p>
                @2025. Pedro Marineli. {t.footer.rights}
            </p>
            <div className="flex flex-wrap gap-2 mt-2 items-center">
                <span className="text-xs opacity-60">{t.footer.developedWith}</span>
                <div className="badge badge-xs badge-neutral">React</div>
                <div className="badge badge-xs badge-neutral">Three.js</div>
                <div className="badge badge-xs badge-neutral">Tailwind</div>
            </div>
        </aside>
            
            <nav>
                <h6 className="footer-title opacity-60">{t.footer.navigation}</h6>
                <a className="link link-hover cursor-target" href="#home">{t.header.home}</a>
                <a className="link link-hover cursor-target" href="#projects">{t.header.projects}</a>
                <a className="link link-hover cursor-target" href="#work">{t.header.experience}</a>
                <a className="link link-hover cursor-target" href="#about">{t.header.about}</a>
            </nav>
            
            <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-2 w-full max-w-xs">
                <h6 className="footer-title opacity-60">{t.footer.contact}</h6>
                <input type="text" name="user_name" placeholder={t.footer.name} className="input input-bordered input-sm w-full" required />
                <input type="email" name="user_email" placeholder={t.footer.email} className="input input-bordered input-sm w-full" required />
                <textarea name="message" placeholder={t.footer.message} className="textarea textarea-bordered textarea-sm w-full" required></textarea>
                <button type="submit" className="btn btn-primary btn-sm cursor-target" disabled={status === "sending"}>
                    {status === "sending" ? t.footer.sending : t.footer.send}
                </button>
                {status === "success" && <p className="text-success text-xs">{t.footer.success}</p>}
                {status === "error" && <p className="text-error text-xs">{t.footer.error}</p>}
            </form>
            
            <nav>
                <h6 className="footer-title opacity-60">{t.footer.social}</h6>
                <div className="grid grid-flow-col gap-4">
                    <a href="https://github.com/PedroMarineli" target="_blank" rel="noopener noreferrer" className="cursor-target social-icon hover:text-primary transition-colors hover:scale-110 transform duration-200">
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" className="bi bi-github" viewBox="0 0 16 16">
                            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"/>
                        </svg>
                    </a>
                    <a href="https://www.linkedin.com/in/pedromarineli/" target="_blank" rel="noopener noreferrer" className="cursor-target social-icon hover:text-primary transition-colors hover:scale-110 transform duration-200">
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" className="bi bi-linkedin" viewBox="0 0 16 16">
                            <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z"/>
                        </svg>
                    </a>
                    <a href="https://medium.com/@pedrohenrique.marineli" target="_blank" rel="noopener noreferrer" className="cursor-target social-icon hover:text-primary transition-colors hover:scale-110 transform duration-200">             
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" className="bi bi-medium" viewBox="0 0 16 16">
                            <path d="M9.025 8c0 2.485-2.02 4.5-4.513 4.5A4.506 4.506 0 0 1 0 8c0-2.486 2.02-4.5 4.512-4.5A4.506 4.506 0 0 1 9.025 8m4.95 0c0 2.34-1.01 4.236-2.256 4.236S9.463 10.339 9.463 8c0-2.34 1.01-4.236 2.256-4.236S13.975 5.661 13.975 8M16 8c0 2.096-.355 3.795-.794 3.795-.438 0-.793-1.7-.793-3.795 0-2.096.355-3.795.794-3.795.438 0 .793 1.699.793 3.795"/>
                        </svg>
                    </a>
                </div>
            </nav>
        </footer>
    );
};

export default Footer;