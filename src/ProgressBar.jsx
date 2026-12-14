import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

const ProgressBar = () => {
    const progressRef = useRef(null);

    useGSAP(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        gsap.to(progressRef.current, {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
                trigger: "body",
                start: "top top",
                end: "bottom bottom",
                scrub: prefersReduced ? false : 0.25,
            }
        });
    }, []);

    return (
        <div
            ref={progressRef}
            aria-hidden="true"
            className="fixed top-0 left-0 h-[2px] bg-[#d2ff00] shadow-[0_0_8px_rgba(210,255,0,0.4)] z-[999] w-full origin-left scale-x-0 pointer-events-none will-change-transform"
        />
    );
};

export default ProgressBar;
