import { useRef } from "react"; 
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger"; 

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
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

        gsap.from(".card", {
            scrollTrigger: {
                trigger: ".carousel",
                start: "top 75%",
            },
            y: 100, 
            opacity: 0,
            duration: 0.8,
            stagger: 0.2, 
            ease: "back.out(1.7)" 
        });

    }, { scope: containerRef }); 

    return (
        <div ref={containerRef} className="min-h-screen flex flex-col items-center p-8 gap-4 justify-center" id="projects">
            
            <h1 className="text-4xl font-bold mb-8 self-start border-l-4 border-primary pl-4">
                Projetos
            </h1>
            
            <div className="carousel carousel-center rounded-box w-full space-x-10 p-4">
                
                <div className="card bg-base-200 w-96 shadow-xl carousel-item">
                    <figure>
                        <img src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp" alt="Shoes" />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">Projeto 1</h2>
                        <p>Descrição do projeto aqui...</p>
                        <div className="card-actions justify-end">
                            <button className="btn btn-primary cursor-target">Github</button>
                        </div>
                    </div>
                </div>

                <div className="card bg-base-200 w-96 shadow-xl carousel-item">
                    <figure>
                        <img src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp" alt="Shoes" />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">Projeto 2</h2>
                        <p>Descrição do projeto aqui...</p>
                        <div className="card-actions justify-end">
                            <button className="btn btn-primary">Github</button>
                        </div>
                    </div>
                </div>
                <div className="card bg-base-200 w-96 shadow-xl carousel-item">
                    <figure>
                        <img src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp" alt="Shoes" />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">Projeto 3</h2>
                        <p>Descrição do projeto aqui...</p>
                        <div className="card-actions justify-end">
                            <button className="btn btn-primary">Github</button>
                        </div>
                    </div>
                </div>
                <div className="card bg-base-200 w-96 shadow-xl carousel-item">
                    <figure>
                        <img src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp" alt="Shoes" />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">Projeto 4</h2>
                        <p>Descrição do projeto aqui...</p>
                        <div className="card-actions justify-end">
                            <button className="btn btn-primary">Github</button>
                        </div>
                    </div>
                </div>
                <div className="card bg-base-200 w-96 shadow-xl carousel-item">
                    <figure>
                        <img src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp" alt="Shoes" />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">Projeto 5</h2>
                        <p>Descrição do projeto aqui...</p>
                        <div className="card-actions justify-end">
                            <button className="btn btn-primary">Github</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Projects;