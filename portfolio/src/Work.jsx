import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Work = () => {
    const containerRef = useRef();

    useGSAP(() => {
        gsap.from("h1", {
            scrollTrigger: {
                trigger: "h1",
                start: "top 85%",
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });

        gsap.from(".timeline-item", {
            scrollTrigger: {
                trigger: ".timeline-container", 
                start: "top 75%",
            },
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.3, 
            ease: "power3.out"
        });

    }, { scope: containerRef });

    return (
        <div ref={containerRef} className="min-h-screen flex flex-col items-center justify-center p-8 bg-base-100">
            
            <h1 className="text-4xl mb-12 self-start">Experiências</h1>

            <ul className="timeline timeline-snap-icon max-md:timeline-compact timeline-vertical timeline-container">
                
                <li className="timeline-item">
                    <div className="timeline-middle">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5 text-primary">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <div className="timeline-start mb-10 md:text-end p-4 rounded-box">
                        <time className="font-mono italic opacity-70">2023-2025</time>
                        <div className="text-lg font-black mt-1">Suporte técnico</div>
                        <p className="mt-2 text-sm md:text-base">
                            Com uma abordagem focada no suporte ao usuário, atuei na resolução direta de incidentes de hardware e software para garantir a continuidade das operações dos departamentos. Minhas responsabilidades incluíam a manutenção completa de desktops e notebooks.
                        </p>
                    </div>
                    <hr className="bg-primary"/>
                </li>
                <li className="timeline-item">
                    <hr className="bg-primary"/>
                    <div className="timeline-middle">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5 text-primary">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <div className="timeline-end mb-10 p-4 rounded-box">
                        <time className="font-mono italic opacity-70">2025</time>
                        <div className="text-lg font-black mt-1">Estágio em Cloud & DevSecOps</div>
                        <p className="mt-2 text-sm md:text-base">
                            Atuei na automação de CI/CD, implementando e mantendo pipelines de Integração e Entrega Contínua com Jenkins. Utilizei serviços da AWS e trabalhei diretamente com Kubernetes (K8s).
                        </p>
                    </div>
                    <hr className="bg-primary"/>
                </li>
            </ul>
        </div>
    );
};

export default Work;