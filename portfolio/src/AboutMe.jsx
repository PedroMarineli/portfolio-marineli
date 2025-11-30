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
            x: 50, 
            opacity: 0,
            duration: 1,
            stagger: 0.15, 
            ease: "power3.out"
        });

    }, { scope: containerRef });

    return (
        <div ref={containerRef} className='flex flex-col items-center justify-center min-h-screen p-8 gap-4 my-30 md:my-2'>
            
            <h2 className='self-center text-4xl my-4 md:self-start about-title font-bold'>Sobre mim</h2>
            
            <div className='flex flex-col md:flex-row items-center md:items-start gap-8 w-full content-wrapper'>
                <img src={introImage} alt="my photo" className='mask mask-squircle w-48 md:w-auto about-image' />
                
                <div className='flex flex-col gap-2 text-center md:text-left'>
                    <h2 className='text-3xl font-bold about-text-item'>Pedro Henrique Marineli de Oliveira</h2>
                    <h3 className='text-sm about-text-item text-primary font-semibold'>Engenheiro de Software | DevSecOps & Cloud</h3>
                    
                    <div className='gap-4 flex flex-col mt-4'>
                        <p className='text-lg md:text-xl text-justify about-text-item'>
                            Sou um desenvolvedor apaixonado por construir e proteger soluções de software robustas e escaláveis. Como estudante finalista de Análise e Desenvolvimento de Sistemas na FATEC, construí uma base sólida em desenvolvimento full-stack, criando projetos com Java/Spring e JavaScript/React.
                        </p>
                        <p className='text-lg md:text-xl text-justify about-text-item'>
                            Minha experiência na Compass UOL me permitiu mergulhar no universo DevSecOps, onde apliquei conhecimentos práticos em Jenkins e Kubernetes em um ambiente corporativo dinâmico. Com a certificação AWS Cloud Practitioner, me sinto confortável para atuar em ambientes de nuvem e sou proficiente no uso de Git para garantir a integridade e a eficiência no ciclo de desenvolvimento.
                        </p>
                        <p className='text-lg md:text-xl text-justify about-text-item'>
                            Meu objetivo agora é encontrar uma posição onde eu possa aplicar minhas habilidades para resolver problemas complexos e colaborar ativamente com a equipe. Vamos nos conectar?
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutMe;