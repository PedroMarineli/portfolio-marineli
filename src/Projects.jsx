import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS_DATA = [
    {
        id: 1,
        title: "Atena ERP",
        desc: "Sistema de gestão empresarial completo.",
        tags: ["Java", "Spring"],
        image: "https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp",
        badge: "novo"
    },
    {
        id: 2,
        title: "Burguer Boss",
        desc: "Aplicação para gestão de pedidos.",
        tags: ["Node", "React"],
        image: "https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp",
        badge: null
    },
    {
        id: 3,
        title: "teste",
        desc: "Aplicação para gestão de pedidos.",
        tags: ["Node", "React"],
        image: "https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp",
        badge: null
    },
    {
        id: 4,
        title: "teste2",
        desc: "Aplicação para gestão de pedidos.",
        tags: ["Node", "React"],
        image: "https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp",
        badge: null
    }
];

const Projects = () => {
    const containerRef = useRef();
    const sliderRef = useRef();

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

        const loop = gsap.to(sliderRef.current, {
            xPercent: -50, 
            repeat: -1,
            duration: 20, 
            ease: "linear",
        });

        const slider = sliderRef.current;
        slider.addEventListener("mouseenter", () => loop.pause());
        slider.addEventListener("mouseleave", () => loop.play());

        return () => {
            slider.removeEventListener("mouseenter", () => loop.pause());
            slider.removeEventListener("mouseleave", () => loop.play());
        };

    }, { scope: containerRef });

    return (
        <div ref={containerRef} className="min-h-screen flex flex-col items-center p-8 gap-4 justify-center overflow-hidden" id="projects">
            
            <h1 className="text-4xl font-bold mb-8 self-start border-l-4 border-primary pl-4">
                Projetos
            </h1>
            
            <div className="w-full overflow-hidden mask-image-gradient">
                
                <div ref={sliderRef} className="flex w-max gap-8 px-4">
                    
                    {[...PROJECTS_DATA, ...PROJECTS_DATA].map((project, index) => (
                        <div 
                            key={`${project.id}-${index}`} 
                            className="card bg-base-200 shadow-xl w-[300px] md:w-96 flex-shrink-0"
                        >
                            <figure>
                                <img 
                                    src={project.image} 
                                    alt={project.title} 
                                    className="w-full object-cover h-48 pointer-events-none" 
                                />
                            </figure>
                            <div className="card-body">
                                <h2 className="card-title">
                                    {project.title}
                                    {project.badge && <div className="badge badge-secondary">{project.badge}</div>}
                                </h2>
                                <p>{project.desc}</p>
                                
                                <div className="card-actions justify-start mt-2">
                                    {project.tags.map(tag => (
                                        <div key={tag} className="badge badge-outline">{tag}</div>
                                    ))}
                                </div>

                                <div className="card-actions justify-end">
                                    <button className="btn btn-primary cursor-target">Github</button>
                                </div>
                            </div>
                        </div>
                    ))}
                    
                </div>
            </div>
        </div>
    );
};

export default Projects;