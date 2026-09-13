import introImage from './assets/intro.png'; 
import { useRef } from 'react';
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Intro = () => {
  const container = useRef(null);
  const textRef = useRef(null);

  useGSAP(() => {
    // 1. Rotação 3D do Cartão ao Rolar a Página
    gsap.to(container.current, {
      rotationX: -90,                                            
      scrollTrigger: {
        trigger: container.current, 
        start: 'top 1%',
        end: 'bottom top',
        scrub: true,
      },
      ease: 'sine.inOut',
    });

    // 2. Terminal Scramble no Título do Cargo
    const targetTitle = "DEVOPS & PLATFORM ENGINEER";
    const scrambleChars = "$#!<>_/*[]012XABCDEF-";
    const scrambleObj = { p: 0 };

    gsap.fromTo(scrambleObj,
      { p: 0 },
      {
        p: 1,
        duration: 1.4,
        delay: 0.2,
        ease: "power2.out",
        onUpdate: () => {
          const total = targetTitle.length;
          const resolved = Math.floor(scrambleObj.p * total);
          let out = "";
          for (let i = 0; i < total; i++) {
            if (i < resolved) {
              out += targetTitle[i];
            } else if (targetTitle[i] === " ") {
              out += " ";
            } else {
              out += scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
            }
          }
          if (textRef.current) textRef.current.textContent = out;
        }
      }
    );

  }, { scope: container });

  return (
    <div className='perspective-midrange preserve-3d overflow-clip'> 
      <div 
        ref={container}
        className='flex flex-col items-center justify-center h-[90vh] bg-[#0e1117] border border-white/10 rounded-3xl text-slate-100 gap-4 rotate-x-0 m-4 sm:m-8 shadow-2xl backdrop-blur-md relative overflow-hidden' 
      >
        <img 
          src={introImage} 
          alt="Pedro Marineli" 
          className='mask mask-squircle w-40 sm:w-48 aspect-square object-cover border border-white/15 shadow-[0_0_30px_rgba(210,255,0,0.15)] cursor-target'
        />
        
        <p className='text-2xl sm:text-3xl font-display font-black tracking-tight text-white uppercase text-center px-4' ref={textRef}>
          DevOps &amp; Platform Engineer
        </p>

        <span className='font-mono text-xs text-[#d2ff00] tracking-widest uppercase font-semibold bg-[#d2ff00]/5 border border-[#d2ff00]/20 px-3.5 py-1 rounded-md'>
          AWS · Kubernetes · Terraform · CI/CD
        </span>
      </div>
    </div>
  );
};

export default Intro;
