import introImage from './assets/intro.png'; 
import { useRef } from 'react';
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

const Intro = () => {
  const container = useRef(null);
  const text = useRef(null);

  useGSAP(() => {
    gsap.to(container.current, {
      rotationX: -90,
      boxShadow: '0 20px 100px 100px rgba(255, 255, 255, 1)',                                              
      scrollTrigger: {
        trigger: container.current, 
        start: 'top 1%',
        end: 'bottom top',
        scrub: true,
        },
      ease: 'sine.inOut',
    });

    gsap.to(text.current, {
      duration: 2, 
      scrambleText: "{original}"
    });
  
  }, { scope: container });

  return (
    <div className='[perspective:800px] preserve-3d overflow-clip'> 
      <div className='flex flex-col items-center justify-center h-[93vh] bg-base-300 rounded-box text-amber-50 gap-4 rotate-x-[0deg] m-8' ref={container}>
        <img src={introImage} alt="intro picture" className='mask mask-squircle w-44'/>
        <p className='text-2xl font-saira' ref={text}>Software Engineer</p>
      </div>
    </div>
  );
};

export default Intro;
