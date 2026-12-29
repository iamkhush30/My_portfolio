"use client";

import { useEffect } from 'react';

export function SectionPathScroll({ sectionId }: { sectionId: string }) {
  useEffect(() => {
    let secondFrameId = 0;
    const firstFrameId = requestAnimationFrame(() => {
      secondFrameId = requestAnimationFrame(() => {
        const section = document.getElementById(sectionId);
        if (!section) return;

        if (window.__lenis) {
          window.__lenis.scrollTo(section, {
            offset: -20,
            immediate: true,
            force: true,
          });
        } else {
          const top = section.getBoundingClientRect().top + window.scrollY - 20;
          window.scrollTo({ top, left: 0, behavior: 'instant' as ScrollBehavior });
        }
      });
    });

    return () => {
      cancelAnimationFrame(firstFrameId);
      if (secondFrameId) cancelAnimationFrame(secondFrameId);
    };
  }, [sectionId]);

  return null;
}
