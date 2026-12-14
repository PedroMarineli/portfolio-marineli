import introImage from './assets/intro.png';
import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Intro = () => {
  const container = useRef(null);
  const textRef = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.to(container.current, {
        rotationX: -68,
        scale: 0.95,
        opacity: 0.4,
        scrollTrigger: {
          trigger: container.current,
          start: 'top 1%',
          end: 'bottom top',
          scrub: 0.4,
        },
        ease: 'none',
      });

      const targetTitle = 'DEVOPS & PLATFORM ENGINEER';
      const scrambleChars = '$#!<>_/*[]012XABCDEF-';
      const scrambleObj = { p: 0 };

      gsap.fromTo(
        scrambleObj,
        { p: 0 },
        {
          p: 1,
          duration: 1.2,
          delay: 0.15,
          ease: 'power2.out',
          onUpdate: () => {
            const total = targetTitle.length;
            const resolved = Math.floor(scrambleObj.p * total);
            let out = '';
            for (let i = 0; i < total; i++) {
              if (i < resolved) {
                out += targetTitle[i];
              } else if (targetTitle[i] === ' ') {
                out += ' ';
              } else {
                out += scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
              }
            }
            if (textRef.current) textRef.current.textContent = out;
          },
        }
      );
    });

    return () => mm.revert();
  }, { scope: container });

  return (
    <div className="perspective-midrange preserve-3d overflow-clip">
      <div
        ref={container}
        className="flex flex-col items-center justify-center h-[90vh] bg-[#0d1016]/90 border border-white/[0.08] rounded-3xl text-slate-100 gap-5 m-4 sm:m-8 shadow-[0_24px_80px_rgba(0,0,0,0.6)] backdrop-blur-md relative overflow-hidden origin-bottom will-change-transform"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(600px circle at 50% 0%, rgba(210, 255, 0, 0.06), transparent 65%)',
          }}
        />

        <div className="relative z-10 p-1.5 rounded-[2rem] ring-1 ring-white/15 bg-white/[0.02]">
          <img
            src={introImage}
            alt="Pedro Marineli"
            className="mask mask-squircle w-36 sm:w-44 aspect-square object-cover cursor-target"
          />
        </div>

        <div className="relative z-10 flex flex-col items-center gap-3 px-4">
          <p
            ref={textRef}
            className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold tracking-[-0.02em] text-white uppercase text-center"
          >
            DevOps &amp; Platform Engineer
          </p>

          <span className="font-mono text-[11px] sm:text-xs text-[#d2ff00] tracking-[0.16em] uppercase font-medium bg-[#d2ff00]/[0.06] border border-[#d2ff00]/20 px-4 py-1.5 rounded-full">
            AWS · Kubernetes · Terraform · CI/CD
          </span>
        </div>

        <a
          href="#home"
          className="absolute bottom-6 z-10 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400 hover:text-[#d2ff00] transition-colors duration-200 cursor-target py-2 px-3"
        >
          <span>SCROLL</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 5v14" />
            <path d="m19 12-7 7-7-7" />
          </svg>
        </a>
      </div>
    </div>
  );
};

export default Intro;
