"use client"; 

import { useRef } from 'react';
import { useGSAP } from "@gsap/react";
import gsap from "gsap"; 
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { Avatar } from './Avatar'; // Verifique se o caminho está certo

const Hero = () => {
    const container = useRef();

    useGSAP(() => {
        const words = gsap.utils.toArray(".word");
        gsap.set(words, { yPercent: 100 }); 
        gsap.set(words[0], { yPercent: 0 }); 

        const tl = gsap.timeline({ repeat: -1 });

        words.forEach((word, index) => {
            const currentWord = words[index];
            const nextWord = words[(index + 1) % words.length];

            tl.set(currentWord, { yPercent: 0 })
              .to(currentWord, { 
                  yPercent: -100, 
                  duration: 0.6, 
                  delay: 1, 
                  ease: "power2.in", 
              })
              .fromTo(nextWord, { yPercent: 100 }, {
                  yPercent: 0,
                  duration: 0.6,
                  ease: "power2.out",
              }, "<") 
              .set(currentWord, { yPercent: 100 }); 
        });
    }, { scope: container }); 
    
    return (
        <div className="hero min-h-screen relative overflow-hidden bg-base-200">
            
            {/* --- CAMADA 1: O CANVAS (FUNDO) --- */}
            {/* Ele precisa estar FORA da div do texto para ocupar a tela toda */}
            <div className="absolute inset-0 w-full h-full z-0">
                <Canvas camera={{ position: [0, 0, 5], fov: 35 }}>
                    <ambientLight intensity={0.6} />
                    <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
                    <pointLight position={[-10, -10, -10]} intensity={0.5} />

                    {/* Ajustei a escala de volta para um tamanho visível (estava 0.5, muito pequeno) */}
                    <Avatar 
                        position={[0, 0.5, 0]} 
                        scale={2.0} 
                        rotation={[0.1, Math.PI, 0]} 
                    />

                    <Environment preset="city" />
                </Canvas>
            </div>

            {/* --- CAMADA 2: O TEXTO (FRENTE) --- */}
            {/* Adicionei pointer-events-none para o mouse atravessar o texto e mexer o boneco */}
            <div className="hero-content text-center z-10 relative pointer-events-none" ref={container}> 
                
                <div className="flex flex-col gap-8 items-center w-full">
                    
                    {/* Espaço vazio para o boneco aparecer (empurra o texto pra baixo) */}
                    <div className="h-[300px] w-full"></div>

                    <div className="pointer-events-auto"> {/* Reativa o mouse só no texto */}
                        <p className="font-questrial text-2xl md:text-3xl drop-shadow-md">
                            Eu me especializo em {" "} <br />
                            <span className="inline-block relative h-7 md:h-10 min-w-75 md:min-w-170 overflow-hidden align-center md:align-bottom text-center text-red-400 text-3x1 md:text-4xl font-bold">
                                <span className="word block absolute top-0 left-0 w-full">Engenharia de software</span>
                                <span className="word block absolute top-0 left-0 w-full">Django/Python</span>
                                <span className="word block absolute top-0 left-0 w-full">React/Javascript</span>
                                <span className="word block absolute top-0 left-0 w-full">DevSecOps</span>
                                <span className="word block absolute top-0 left-0 w-full">Amazon Web Services</span>
                                <span className="word block absolute top-0 left-0 w-full">Engenharia de IA</span>
                            </span>
                            <br />para levar seu projeto ao próximo nível.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;