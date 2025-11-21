"use client"; 

import { useRef } from 'react';
import { useGSAP } from "@gsap/react";
import gsap from "gsap"; 
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { Avatar } from './Avatar'; 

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
        <div className="hero min-h-screen relative overflow-hidden"> 
            <div className="absolute inset-0 w-full h-full z-0">
                <Canvas camera={{ position: [0, 0, 5], fov: 35 }}>
                    <ambientLight intensity={0.6} />
                    <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
                    <pointLight position={[-10, -10, -10]} intensity={0.5} />

                    <Avatar 
                        position={[0, 0.3, 0]} 
                        scale={0.5} 
                        rotation={[0.1, Math.PI, 0]} 
                    />

                    <Environment preset="city" />
                </Canvas>
            </div>

            <div className="hero-content text-center flex-col relative z-10 pointer-events-none" ref={container}> 
                
                <div className="h-[350px] w-full"></div>

                <div className="max-w-md pointer-events-auto"> 
                    <p className="font-questrial text-2xl drop-shadow-md">
                        Eu me especializo em {" "}
                        <span className="word-wrapper inline-block relative h-[1.2em] min-w-[300px] overflow-hidden align-bottom text-center text-red-400 text-4xl font-bold">
                            <span className="word block absolute top-0 left-0 w-full">Engenharia de software</span>
                            <span className="word block absolute top-0 left-0 w-full">Django/Python</span>
                            <span className="word block absolute top-0 left-0 w-full">React/Javascript</span>
                            <span className="word block absolute top-0 left-0 w-full">DevSecOps</span>
                            <span className="word block absolute top-0 left-0 w-full">Amazon Web Services</span>
                            <span className="word block absolute top-0 left-0 w-full">Metodologias Ágeis</span>
                        </span>
                        <br />para levar seu projeto ao próximo nível.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Hero;