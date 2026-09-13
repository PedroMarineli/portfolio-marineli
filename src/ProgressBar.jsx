import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

const ProgressBar = () => {
    const progressRef = useRef(null);

    useGSAP(() => {
        gsap.to(progressRef.current, {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
                trigger: "body",
                start: "top top",
                end: "bottom bottom",
                scrub: 0.3,
            }
        });
    }, []);

    return (
        <div 
            ref={progressRef} 
            className="fixed top-0 left-0 h-1 bg-[#d2ff00] shadow-[0_0_12px_#d2ff00] z-[999] w-full origin-left scale-x-0"
        />
    );
};

export default ProgressBar;
