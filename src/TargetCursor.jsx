import { useEffect, useRef, useCallback, useMemo } from 'react';
import { gsap } from 'gsap';

const TargetCursor = ({
  targetSelector = '.cursor-target',
  hideDefaultCursor = true,
  parallaxStrength = 0.2, 
}) => {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);
  const isLockedRef = useRef(false);
  const targetCenterRef = useRef({ x: 0, y: 0 }); 

  const isMobile = useMemo(() => {
    if (typeof window === 'undefined') return false;
    const hasTouchScreen = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const isSmallScreen = window.innerWidth <= 768;
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    const mobileRegex = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i;
    const isMobileUserAgent = mobileRegex.test(userAgent.toLowerCase());
    return (hasTouchScreen && isSmallScreen) || isMobileUserAgent;
  }, []);

  const moveCursor = useCallback((x, y) => {
    if (!cursorRef.current) return;

    if (isLockedRef.current) {
      const { x: centerX, y: centerY } = targetCenterRef.current;
      
      const diffX = x - centerX;
      const diffY = y - centerY;

      gsap.to(cursorRef.current, {
        x: centerX + diffX * parallaxStrength,
        y: centerY + diffY * parallaxStrength,
        duration: 0.3, 
        ease: 'power3.out',
        overwrite: 'auto'
      });
    } else {
      gsap.to(cursorRef.current, {
        x,
        y,
        duration: 0.1, 
        ease: 'power3.out',
        overwrite: 'auto'
      });
    }
  }, [parallaxStrength]);

  useEffect(() => {
    if (isMobile || !cursorRef.current) return;

    let styleElement = null;
    if (hideDefaultCursor) {
      styleElement = document.createElement('style');
      styleElement.innerHTML = `
        * {
          cursor: none !important;
        }
      `;
      document.head.appendChild(styleElement);
    }

    const cursor = cursorRef.current;
    
    gsap.set(cursor, {
      xPercent: -50,
      yPercent: -50,
      x: window.innerWidth / 2,
      y: window.innerHeight / 2
    });

    let activeTarget = null;
    let currentLeaveHandler = null;

    const cleanupTarget = target => {
      if (currentLeaveHandler) {
        target.removeEventListener('mouseleave', currentLeaveHandler);
      }
      currentLeaveHandler = null;
    };

    const moveHandler = e => moveCursor(e.clientX, e.clientY);
    window.addEventListener('mousemove', moveHandler);

    const scrollHandler = () => {
      if (activeTarget && currentLeaveHandler) {
        currentLeaveHandler();
      }
    };
    window.addEventListener('scroll', scrollHandler, { passive: true });

    const enterHandler = e => {
      const directTarget = e.target;
      let target = null;
      
      let current = directTarget;
      while (current && current !== document.body) {
        if (current.matches(targetSelector)) {
          target = current;
          break;
        }
        current = current.parentElement;
      }

      if (!target || !cursorRef.current || activeTarget === target) return;

      if (activeTarget) {
        cleanupTarget(activeTarget);
      }

      activeTarget = target;
      isLockedRef.current = true;

      const rect = target.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      targetCenterRef.current = { x: centerX, y: centerY };

      const computedStyle = window.getComputedStyle(target);
      const borderRadius = computedStyle.borderRadius;
      const paddingOffset = 4;

      gsap.to(cursorRef.current, {
        x: centerX,
        y: centerY,
        duration: 0.3,
        ease: 'power4.out',
        overwrite: true
      });

      gsap.to(dotRef.current, {
        width: rect.width + paddingOffset,
        height: rect.height + paddingOffset,
        borderRadius: '7%', 
        opacity: 0.3,
        duration: 0.3, 
        ease: 'power4.out',
        overwrite: true 
      });

      const leaveHandler = () => {
        isLockedRef.current = false;
        activeTarget = null;
        
        gsap.to(dotRef.current, {
          width: 28, 
          height: 28,
          borderRadius: '50%',
          opacity: 1,
          duration: 0.15, 
          ease: 'power2.out',
          overwrite: true 
        });
        
        cleanupTarget(target);
      };

      currentLeaveHandler = leaveHandler;
      target.addEventListener('mouseleave', leaveHandler);
    };

    window.addEventListener('mouseover', enterHandler, { passive: true });

    return () => {
      window.removeEventListener('mousemove', moveHandler);
      window.removeEventListener('mouseover', enterHandler);
      window.removeEventListener('scroll', scrollHandler);
      if (activeTarget) {
        cleanupTarget(activeTarget);
      }
      if (styleElement) {
        document.head.removeChild(styleElement);
      }
      isLockedRef.current = false;
    };
  }, [targetSelector, moveCursor, hideDefaultCursor, isMobile]);

  if (isMobile) {
    return null;
  }

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 w-0 h-0 pointer-events-none z-[99999]"
      style={{ willChange: 'transform' }}
    >
      <div
        ref={dotRef}
        className="absolute top-1/2 left-1/2 w-7 h-7 bg-white -translate-x-1/2 rounded-full -translate-y-1/2"
        style={{ willChange: 'transform, width, height, border-radius, opacity' }}
      />
    </div>
  );
};

export default TargetCursor;