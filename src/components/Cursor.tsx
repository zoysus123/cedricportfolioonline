'use client';

import { useEffect, useRef } from 'react';

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let cx = 0, cy = 0, rx = 0, ry = 0;

    const onMove = (e: MouseEvent) => {
      cx = e.clientX;
      cy = e.clientY;
      dot.style.left = cx + 'px';
      dot.style.top = cy + 'px';
    };

    const animCursor = () => {
      rx += (cx - rx) * 0.12;
      ry += (cy - ry) * 0.12;
      ring.style.left = rx + 'px';
      ring.style.top = ry + 'px';
      requestAnimationFrame(animCursor);
    };

    document.addEventListener('mousemove', onMove);
    const raf = requestAnimationFrame(animCursor);

    // Hover effects
    const onEnter = () => {
      dot.style.transform = 'translate(-50%,-50%) scale(2.5)';
      ring.style.width = ring.style.height = '52px';
      ring.style.opacity = '0.8';
    };
    const onLeave = () => {
      dot.style.transform = 'translate(-50%,-50%) scale(1)';
      ring.style.width = ring.style.height = '36px';
      ring.style.opacity = '0.5';
    };

    const addHoverListeners = () => {
      document.querySelectorAll('a, button').forEach((el) => {
        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
      });
    };

    // Run initially and on DOM changes
    addHoverListeners();
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div className="cursor" ref={dotRef} />
      <div className="cursor-ring" ref={ringRef} />
    </>
  );
}
