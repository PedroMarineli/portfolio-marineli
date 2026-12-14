import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const TargetCursor = ({
  targetSelector = '.cursor-target',
  hideDefaultCursor = true,
}) => {
  const pointerRef = useRef(null);
  const pointerDotRef = useRef(null);
  const frameRef = useRef(null);
  const frameBoxRef = useRef(null);

  const [isEnabled, setIsEnabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return finePointer && !reducedMotion;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateState = () => {
      setIsEnabled(pointerQuery.matches && !motionQuery.matches);
    };

    pointerQuery.addEventListener('change', updateState);
    motionQuery.addEventListener('change', updateState);
    return () => {
      pointerQuery.removeEventListener('change', updateState);
      motionQuery.removeEventListener('change', updateState);
    };
  }, []);

  useEffect(() => {
    if (!isEnabled || !pointerRef.current || !frameRef.current || !frameBoxRef.current) return;

    let styleElement = null;
    if (hideDefaultCursor) {
      styleElement = document.createElement('style');
      styleElement.innerHTML = `
        body, a, button, [role="button"], .cursor-target {
          cursor: none !important;
        }
        input, textarea, select, [contenteditable="true"] {
          cursor: text !important;
        }
      `;
      document.head.appendChild(styleElement);
    }

    const pointer = pointerRef.current;
    const pointerDot = pointerDotRef.current;
    const frame = frameRef.current;
    const frameBox = frameBoxRef.current;

    const initialX = window.innerWidth / 2;
    const initialY = window.innerHeight / 2;

    gsap.set([pointer, frame], {
      xPercent: -50,
      yPercent: -50,
      x: initialX,
      y: initialY,
    });

    // Dedicated quickTo for 1:1 responsive pointer dot (never overwritten)
    const quickPointerX = gsap.quickTo(pointer, 'x', { duration: 0.05, ease: 'power3.out' });
    const quickPointerY = gsap.quickTo(pointer, 'y', { duration: 0.05, ease: 'power3.out' });

    // Dedicated quickTo for outer ring when unlocked
    const quickFrameX = gsap.quickTo(frame, 'x', { duration: 0.14, ease: 'power3.out' });
    const quickFrameY = gsap.quickTo(frame, 'y', { duration: 0.14, ease: 'power3.out' });

    let activeTarget = null;
    let lastMouse = { x: initialX, y: initialY };

    const findTarget = (el) => {
      let current = el;
      while (current && current !== document.body) {
        if (current.matches && current.matches(targetSelector)) {
          return current;
        }
        current = current.parentElement;
      }
      return null;
    };

    const unlockTarget = () => {
      if (!activeTarget) return;
      activeTarget = null;

      quickFrameX(lastMouse.x);
      quickFrameY(lastMouse.y);

      gsap.to(frameBox, {
        width: 24,
        height: 24,
        borderRadius: '9999px',
        backgroundColor: 'rgba(210, 255, 0, 0)',
        borderColor: 'rgba(210, 255, 0, 0.45)',
        opacity: 0.75,
        duration: 0.16,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    };

    const lockToTarget = (target) => {
      activeTarget = target;
      const rect = target.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const computedStyle = window.getComputedStyle(target);
      const rawRadius = computedStyle.borderRadius || '0px';
      const parsedRadius = parseFloat(rawRadius);

      let targetRadius = '12px';
      if (parsedRadius >= 20 || rawRadius.includes('9999') || target.classList.contains('rounded-full')) {
        targetRadius = '9999px';
      } else if (parsedRadius > 0) {
        targetRadius = `${parsedRadius + 3}px`;
      } else {
        targetRadius = '8px';
      }

      // Subtle magnetic pull toward mouse so it never feels rigid
      const offsetX = Math.max(-6, Math.min(6, (lastMouse.x - centerX) * 0.12));
      const offsetY = Math.max(-4, Math.min(4, (lastMouse.y - centerY) * 0.12));

      quickFrameX(centerX + offsetX);
      quickFrameY(centerY + offsetY);

      gsap.to(frameBox, {
        width: rect.width + 8,
        height: rect.height + 8,
        borderRadius: targetRadius,
        backgroundColor: 'rgba(210, 255, 0, 0.05)',
        borderColor: 'rgba(210, 255, 0, 0.85)',
        opacity: 1,
        duration: 0.18,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    };

    const moveHandler = (e) => {
      lastMouse = { x: e.clientX, y: e.clientY };

      // Pointer dot ALWAYS tracks 1:1 with the real mouse
      quickPointerX(e.clientX);
      quickPointerY(e.clientY);

      if (activeTarget) {
        if (!activeTarget.isConnected) {
          unlockTarget();
          return;
        }
        const rect = activeTarget.getBoundingClientRect();
        const pad = 4;
        const isInside =
          e.clientX >= rect.left - pad &&
          e.clientX <= rect.right + pad &&
          e.clientY >= rect.top - pad &&
          e.clientY <= rect.bottom + pad;

        if (!isInside) {
          unlockTarget();
          return;
        }

        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const offsetX = Math.max(-6, Math.min(6, (e.clientX - centerX) * 0.12));
        const offsetY = Math.max(-4, Math.min(4, (e.clientY - centerY) * 0.12));
        quickFrameX(centerX + offsetX);
        quickFrameY(centerY + offsetY);
      } else {
        quickFrameX(e.clientX);
        quickFrameY(e.clientY);
      }
    };

    const overHandler = (e) => {
      const target = findTarget(e.target);
      if (target) {
        if (activeTarget !== target) {
          lockToTarget(target);
        }
      } else if (activeTarget) {
        unlockTarget();
      }
    };

    const downHandler = () => {
      gsap.to(pointerDot, { scale: 0.75, duration: 0.1, ease: 'power2.out', overwrite: 'auto' });
      if (activeTarget) {
        gsap.to(frameBox, { scale: 0.97, duration: 0.1, ease: 'power2.out', overwrite: 'auto' });
      }
    };

    const upHandler = () => {
      gsap.to(pointerDot, { scale: 1, duration: 0.14, ease: 'power2.out', overwrite: 'auto' });
      gsap.to(frameBox, { scale: 1, duration: 0.14, ease: 'power2.out', overwrite: 'auto' });
    };

    const scrollHandler = () => {
      if (activeTarget) {
        unlockTarget();
      }
    };

    const blurHandler = () => {
      if (activeTarget) {
        unlockTarget();
      }
    };

    window.addEventListener('mousemove', moveHandler, { passive: true });
    window.addEventListener('mouseover', overHandler, { passive: true });
    window.addEventListener('mousedown', downHandler, { passive: true });
    window.addEventListener('mouseup', upHandler, { passive: true });
    window.addEventListener('scroll', scrollHandler, { passive: true });
    window.addEventListener('blur', blurHandler);

    return () => {
      window.removeEventListener('mousemove', moveHandler);
      window.removeEventListener('mouseover', overHandler);
      window.removeEventListener('mousedown', downHandler);
      window.removeEventListener('mouseup', upHandler);
      window.removeEventListener('scroll', scrollHandler);
      window.removeEventListener('blur', blurHandler);
      if (styleElement && styleElement.parentNode) {
        styleElement.parentNode.removeChild(styleElement);
      }
    };
  }, [targetSelector, hideDefaultCursor, isEnabled]);

  if (!isEnabled) {
    return null;
  }

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999]">
      {/* Outer framing ring */}
      <div
        ref={frameRef}
        className="fixed top-0 left-0 w-0 h-0 pointer-events-none"
        style={{ willChange: 'transform' }}
      >
        <div
          ref={frameBoxRef}
          className="absolute top-1/2 left-1/2 w-6 h-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d2ff00]/45 opacity-75 pointer-events-none"
          style={{ willChange: 'transform, width, height, border-radius, opacity' }}
        />
      </div>

      {/* 1:1 responsive center dot */}
      <div
        ref={pointerRef}
        className="fixed top-0 left-0 w-0 h-0 pointer-events-none"
        style={{ willChange: 'transform' }}
      >
        <div
          ref={pointerDotRef}
          className="absolute top-1/2 left-1/2 w-2 h-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d2ff00] pointer-events-none"
          style={{ willChange: 'transform' }}
        />
      </div>
    </div>
  );
};

export default TargetCursor;
