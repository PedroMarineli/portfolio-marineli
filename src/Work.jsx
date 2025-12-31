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
        <div ref={containerRef} className="min-h-screen flex flex-col items-center justify-center p-8 bg-base-100" id="work">
            
            <h1 className="text-4xl font-bold mb-16 self-start border-l-4 border-primary pl-4">
                Trajetória Profissional
            </h1>

            <ul className="timeline timeline-snap-icon max-md:timeline-compact timeline-vertical timeline-container max-w-5xl">
                
                <li className="timeline-item">
                    <div className="timeline-middle">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5 text-primary">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <div className="timeline-start mb-10 md:text-end p-4">
                        <div className="flex flex-col md:flex-row items-center md:items-start gap-4 md:justify-end">
                            <div className="avatar shrink-0 md:order-1">
                                <div className="w-16 rounded-xl bg-base-200 p-2">
                                    <img src="https://img.icons8.com/fluency/96/server.png" alt="Infra Logo" />
                                </div>
                            </div>
                            <div className="flex-1 md:order-2">
                                <time className="font-mono italic opacity-70">2023 — 2025</time>
                                <div className="text-xl font-bold text-primary mt-1">Analista de Suporte e Infraestrutura</div>
                                <p className="mt-2 text-sm md:text-base leading-relaxed">
                                    Focado na <strong>sustentação de infraestrutura crítica</strong> e continuidade de negócios. Responsável pelo gerenciamento de incidentes de hardware e software, otimização de sistemas operacionais e garantia de disponibilidade do parque tecnológico para os departamentos da organização.
                                </p>
                                <div className="flex flex-wrap gap-2 mt-3 md:justify-end">
                                    <div className="badge badge-ghost badge-sm">Hardware</div>
                                    <div className="badge badge-ghost badge-sm">Windows Server</div>
                                    <div className="badge badge-ghost badge-sm">Redes</div>
                                </div>
                            </div>
                        </div>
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
                    <div className="timeline-end mb-10 p-4">
                        <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
                            <div className="avatar shrink-0 md:order-2">
                                <div className="w-16 rounded-xl bg-base-200 p-2">
                                    <img src="https://img.icons8.com/fluency/96/server.png" alt="Compass UOL Logo" />
                                </div>
                            </div>
                            <div className="flex-1 md:order-1">
                                <time className="font-mono italic opacity-70">2025</time>
                                <div className="text-xl font-bold text-primary mt-1">Estagiário em Cloud & DevSecOps <span className="text-sm opacity-70 font-normal">@ Compass UOL</span></div>
                                <p className="mt-2 text-sm md:text-base leading-relaxed">
                                    Atuação na <strong>automação de ciclos de entrega (CI/CD)</strong> e modernização de aplicações. Desenvolvimento de pipelines robustos com Jenkins, orquestração de containers com <strong>Kubernetes (K8s)</strong> e provisionamento de recursos em nuvem utilizando serviços <strong>AWS</strong>, seguindo as melhores práticas de segurança e escalabilidade.
                                </p>
                                <div className="flex flex-wrap gap-2 mt-3">
                                    <div className="badge badge-primary badge-outline">AWS</div>
                                    <div className="badge badge-primary badge-outline">Kubernetes</div>
                                    <div className="badge badge-primary badge-outline">Jenkins</div>
                                    <div className="badge badge-primary badge-outline">Linux</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </li>
            </ul>
        </div>
    );
};

export default Work;