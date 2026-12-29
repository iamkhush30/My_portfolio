"use client";

import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';

export const ContactCTA = () => {
  return (
    <a
      href="mailto:khushmakwana1980@gmail.com"
      className="group relative z-20 flex flex-col items-center justify-center transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] px-4 sm:px-6 w-full gap-2.5 bg-secondary border-t border-border py-8 sm:py-7 section-light snap-start snap-always overflow-hidden"
    >
      {/* Background Hover Sweep (Slow 1000ms GPU scaleX) */}
      <div className="absolute inset-0 bg-primary/5 scale-x-0 group-hover:scale-x-100 transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] origin-left -z-10" />

      {/* Label/Overline */}
      <div className="flex items-center gap-2">
        <Mail size={14} className="text-primary" aria-hidden="true" />
        <span className="text-label group-hover:text-primary transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] font-mono text-xs uppercase tracking-widest">
          Get In Touch
        </span>
      </div>

      {/* Main Narrative Heading & Icon */}
      <h2 className="text-heading text-foreground group-hover:text-primary transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] text-center flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 md:gap-6 max-w-[1400px] leading-tight px-2 sm:px-0">
        Have an opportunity? Let's talk

        {/* Interactive Icon Component */}
        <div className="relative flex items-center justify-center w-8 h-8 md:w-10 md:h-10 shrink-0">
          <div className="relative overflow-hidden w-5 h-5 md:w-6 md:h-6 flex items-center justify-center">
            <ArrowRight className="w-full h-full text-foreground group-hover:text-primary transition-[transform,opacity,color] -translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" aria-hidden="true" />
            <ArrowRight className="absolute w-full h-full text-foreground group-hover:text-primary transition-[transform,opacity,color] group-hover:translate-x-12 group-hover:opacity-0 duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" aria-hidden="true" />
          </div>
        </div>
      </h2>

      {/* Architectural Bottom Line Sweep (Slow 1000ms GPU scaleX instead of width) */}
      <div className="absolute bottom-0 inset-x-0 h-[3px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] origin-left" />
    </a>
  );
};
