"use client";

import Lenis from 'lenis';
import { usePathname } from 'next/navigation';
import { ReactNode, useEffect, useLayoutEffect, useRef } from 'react';
import { getHomeSectionByPath } from '@/shared/lib/home-sections';

// Expose lenis instance globally so hero can pause/resume it during drag
declare global {
  interface Window { __lenis?: Lenis; }
}

export const SmoothScrollProvider = ({ children }: { children: ReactNode }) => {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const previousPathnameRef = useRef(pathname);
  const hasMountedRef = useRef(false);

  useLayoutEffect(() => {
    const previousPathname = previousPathnameRef.current;
    previousPathnameRef.current = pathname;

    const isInPageSectionChange =
      hasMountedRef.current &&
      (previousPathname === '/' || getHomeSectionByPath(previousPathname)) &&
      (pathname === '/' || getHomeSectionByPath(pathname));
    hasMountedRef.current = true;

    if (isInPageSectionChange) return;
    if (window.location.hash) return;

    const resetScrollPosition = () => {
      window.scrollTo(0, 0);
      lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    };

    resetScrollPosition();
    const frameId = requestAnimationFrame(resetScrollPosition);

    return () => cancelAnimationFrame(frameId);
  }, [pathname]);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      duration: 1.2,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1,
      syncTouch: false,
      infinite: false,
    });

    lenisRef.current = lenis;
    window.__lenis = lenis;   // ← hero.tsx reads this to stop/start scroll during drag

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  return <>{children}</>;
};
