"use client";

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { StaggerRise } from '@/shared/ui/motion-primitives';

export interface ProjectNavItem {
  slug: string;
  category: string;
  title: string;
}

export interface AdjacentProjects {
  prev: ProjectNavItem;
  next: ProjectNavItem;
}

interface ProjectNavProps {
  adjacent: AdjacentProjects;
}

export const ProjectNav: React.FC<ProjectNavProps> = ({ adjacent }) => {
  const router = useRouter();
  const { prev, next } = adjacent;

  useEffect(() => {
    const prefetchAdjacent = () => {
      router.prefetch(`/${prev.slug}`);
      router.prefetch(`/${next.slug}`);
    };

    if (typeof window !== 'undefined' && typeof window.requestIdleCallback === 'function') {
      const idleId = window.requestIdleCallback(prefetchAdjacent);
      return () => window.cancelIdleCallback(idleId);
    }

    const timerId = globalThis.setTimeout(prefetchAdjacent, 300);
    return () => globalThis.clearTimeout(timerId);
  }, [router, prev.slug, next.slug]);

  return (
    <nav
      aria-label="Previous and next project navigation"
      className="mt-12 sm:mt-20 pt-8 sm:pt-10 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 w-full min-w-0"
    >
      {/* Previous Project */}
      <StaggerRise index={0} className="min-w-0 h-full">
        <Link
          href={`/${prev.slug}`}
          prefetch={true}
          onMouseEnter={() => router.prefetch(`/${prev.slug}`)}
          onFocus={() => router.prefetch(`/${prev.slug}`)}
          className="group p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-white border border-border hover:border-primary/50 hover:shadow-lg transition-[border-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.99] flex flex-col justify-between min-w-0 h-full"
        >
          <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground mb-2.5 sm:mb-3 group-hover:text-primary transition-colors">
            <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1 shrink-0" />
            <span>Previous Project</span>
          </div>
          <div className="min-w-0">
            <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-primary font-bold block">
              {prev.category}
            </span>
            <span className="block text-sm sm:text-base md:text-lg font-bold text-foreground group-hover:text-primary transition-colors mt-0.5 truncate">
              {prev.title}
            </span>
          </div>
        </Link>
      </StaggerRise>

      {/* Next Project */}
      <StaggerRise index={1} className="min-w-0 h-full">
        <Link
          href={`/${next.slug}`}
          prefetch={true}
          onMouseEnter={() => router.prefetch(`/${next.slug}`)}
          onFocus={() => router.prefetch(`/${next.slug}`)}
          className="group p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-white border border-border hover:border-primary/50 hover:shadow-lg transition-[border-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.99] flex flex-col justify-between text-left sm:text-right min-w-0 h-full"
        >
          <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground mb-2.5 sm:mb-3 sm:justify-end group-hover:text-primary transition-colors">
            <span>Next Project</span>
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1 shrink-0" />
          </div>
          <div className="min-w-0">
            <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-primary font-bold block">
              {next.category}
            </span>
            <span className="block text-sm sm:text-base md:text-lg font-bold text-foreground group-hover:text-primary transition-colors mt-0.5 truncate">
              {next.title}
            </span>
          </div>
        </Link>
      </StaggerRise>
    </nav>
  );
};
