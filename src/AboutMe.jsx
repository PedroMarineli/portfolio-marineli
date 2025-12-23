import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import introImage from './assets/intro.png';

gsap.registerPlugin(ScrollTrigger);

const AboutMe = () => {
    const containerRef = useRef();

    useGSAP(() => {
        gsap.from(".about-title", {
            scrollTrigger: {
                trigger: ".about-title",
                start: "top 85%",
            },
            y: -50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });

        gsap.from(".about-image", {
            scrollTrigger: {
                trigger: ".content-wrapper",
                start: "top 75%",
            },
            x: -100, 
            opacity: 0,
            rotation: -5, 
            duration: 1.2,
            ease: "power3.out"
        });

        gsap.from(".about-text-item", {
            scrollTrigger: {
                trigger: ".content-wrapper",
                start: "top 75%",
            },
            x: 10, 
            opacity: 0,
            duration: 1,
            stagger: 0.15, 
            ease: "power3.out"
        });

    }, { scope: containerRef });

    return (
        <div ref={containerRef} className='flex flex-col items-center justify-center min-h-screen p-8 gap-4 my-30 md:my-2' id="about">
    
            <h1 className="text-4xl font-bold mb-8 self-start border-l-4 border-primary pl-4 about-title">
                Sobre mim
            </h1>
            
            <div className='flex flex-col md:flex-row items-center md:items-start gap-8 w-full content-wrapper'>
                <img src={introImage} alt="my photo" className='mask mask-squircle w-48 md:w-auto about-image' />
                
                <div className='flex flex-col gap-2 text-center md:text-left'>
                    <h2 className='text-3xl font-bold about-text-item'>Pedro Henrique Marineli de Oliveira</h2>
                    <h3 className='text-sm about-text-item text-primary font-semibold uppercase tracking-widest'>AI Engineer</h3>
                    
                    <div className="flex flex-wrap gap-2 justify-center md:justify-start mt-2 about-text-item">
                        <div className="badge badge-primary">Full-Stack</div>
                        <div className="badge badge-outline">Java</div>
                        <div className="badge badge-outline">Spring Boot</div>
                        <div className="badge badge-outline">React</div>
                        <div className="badge badge-outline">AWS</div>
                        <div className="badge badge-outline">Kubernetes</div>
                        <div className="badge badge-outline">DevSecOps</div>
                    </div>

                    <div className='gap-4 flex flex-col mt-4'>
                        <p className='text-lg md:text-xl text-justify about-text-item'>
                            Desenvolvedor focado na criação de soluções de software resilientes, escaláveis e seguras. Graduando em Análise e Desenvolvimento de Sistemas pela FATEC, possuo sólida base técnica no desenvolvimento Full-stack, com domínio do ecossistema Java (Spring Boot) e JavaScript (React/Next.js).
                        </p>
                        <p className='text-lg md:text-xl text-justify about-text-item'>
                            Minha trajetória na Compass UOL consolidou minha atuação na cultura DevSecOps, onde atuei com a automação de pipelines CI/CD via Jenkins e orquestração de containers com Kubernetes em ambientes de alta disponibilidade. Como AWS Certified Cloud Practitioner, aplico as melhores práticas de nuvem para garantir eficiência e integridade em todo o ciclo de vida do software.
                        </p>
                        <p className='text-lg md:text-xl text-justify about-text-item'>
                            Atualmente, busco novos desafios onde eu possa integrar inteligência de infraestrutura ao desenvolvimento de aplicações, resolvendo problemas complexos por meio de automação e arquiteturas modernas. Vamos construir algo incrível juntos?
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutMe;