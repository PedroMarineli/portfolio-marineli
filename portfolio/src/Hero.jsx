import { useRef } from 'react';
import { useGSAP } from "@gsap/react";
import gsap from "gsap"; 

const Hero = () => {
    const container = useRef();

    useGSAP(() => {
        const words = gsap.utils.toArray(".word");

        gsap.set(words[0], { yPercent: 0 }); 
        gsap.set(words.slice(1), { yPercent: 100 }); 

        const tl = gsap.timeline({ 
            repeat: -1
        });

        words.forEach((word, index) => {
            const currentWord = words[index];
            const nextWord = words[(index + 1) % words.length];

            tl
                .set(currentWord, { 
                    yPercent: 0,
                    onComplete: () => console.log("setando a palavra:", currentWord.textContent)
                })
                .to(currentWord, { 
                    yPercent: -100, 
                    duration: 0.35, 
                    delay: 1, 
                    ease: "power2.in", 
                    onComplete: () => console.log("retirando a palavra:", currentWord.textContent)
                })
                .fromTo(nextWord, { 
                    yPercent: 100 
                }, {
                    yPercent: 0,
                    duration: 1,
                    ease: "power2.out",
                    onComplete: () => console.log("colocando a palavra:", nextWord.textContent)
                }, "<") 
                .set(currentWord, { 
                    yPercent: 100,
                    onComplete: () => console.log("setando a palavra:", currentWord.textContent)
                 }); 
        });

    }, { scope: container }); 
    
    return (
        <div className="hero min-h-screen">
            <div className="hero-content text-center flex" ref={container}> 
                <div className="flex flex-col gap-8">
                    <h1 className="text-5xl font-bold">[avatar]</h1>
                    <p className="font-questrial text-2xl md:text-3xl">
                        Eu me especializo em {" "} <br />
                        <span className="inline-block relative h-7 md:h-10 min-w-75 md:min-w-170 overflow-hidden align-center md:align-bottom text-center text-red-400 text-3x1 md:text-4xl font-bold">
                            <span className="word block absolute top-0 left-0 w-full">
                                Engenharia de software
                            </span>
                            <span className="word block absolute top-0 left-0 w-full">
                                Django/Python
                            </span>
                            <span className="word block absolute top-0 left-0 w-full">
                                React/Javascript
                            </span>
                            <span className="word block absolute top-0 left-0 w-full">
                                DevSecOps
                            </span>
                            <span className="word block absolute top-0 left-0 w-full">
                                Amazon Web Services
                            </span>
                            <span className="word block absolute top-0 left-0 w-full">
                                Engenharia de IA
                            </span>
                        </span>
                        <br />para levar seu projeto ao próximo nível.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Hero;