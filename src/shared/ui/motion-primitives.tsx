"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/shared/lib/utils";

/** Shared architectural easing curve: Expo Out */
export const EXPO_EASE = [0.16, 1, 0.3, 1] as const;

/** Trigger reveals only after the element enters ~12% above the bottom fold */
export const REVEAL_VIEWPORT = {
  once: true,
  amount: "some",
  margin: "0px 0px -12% 0px",
} as const;

interface ClipWipeHeadingProps {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3" | "div" | "span";
  delay?: number;
  immediate?: boolean;
}

/**
 * Clip-Mask Baseline Wipe for display & section headings.
 * Slides text up cleanly from an invisible bottom baseline on the compositor.
 */
export function ClipWipeHeading({
  children,
  className,
  as = "h2",
  delay = 0,
  immediate = false,
}: ClipWipeHeadingProps) {
  const MotionTag = motion[as];

  return (
    <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
      <MotionTag
        initial={{ y: "100%", opacity: 0.001 }}
        {...(immediate
          ? { animate: { y: 0, opacity: 1 } }
          : { whileInView: { y: 0, opacity: 1 }, viewport: REVEAL_VIEWPORT })}
        transition={{ duration: 0.5, delay, ease: EXPO_EASE }}
        className={`block will-change-transform${className ? ` ${className}` : ""}`}
      >
        {children}
      </MotionTag>
    </span>
  );
}

/**
 * Simple Ease-Up animation for secondary section headings (opacity + subtle y rise).
 */
export function EaseUpHeading({
  children,
  className,
  as = "h2",
  delay = 0,
  immediate = false,
}: ClipWipeHeadingProps) {
  const MotionTag = motion[as];

  return (
    <MotionTag
      initial={{ opacity: 0, y: 10 }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : { whileInView: { opacity: 1, y: 0 }, viewport: REVEAL_VIEWPORT })}
      transition={{ duration: 0.42, delay, ease: EXPO_EASE }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}

interface SoftCrossfadeProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * Soft Crossfade (200ms) for labels, subtitles, and supporting copy.
 */
export function SoftCrossfade({
  children,
  className,
  delay = 0.04,
  immediate = false,
}: SoftCrossfadeProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      {...(immediate
        ? { animate: { opacity: 1 } }
        : { whileInView: { opacity: 1 }, viewport: REVEAL_VIEWPORT })}
      transition={{ duration: 0.3, delay, ease: EXPO_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerRiseProps {
  children: React.ReactNode;
  className?: string;
  index?: number;
  immediate?: boolean;
}

/**
 * Staggered Rise (45ms step, y: 12px → 0) for cards, metrics, and project sections.
 */
export function StaggerRise({
  children,
  className,
  index = 0,
  immediate = false,
}: StaggerRiseProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : { whileInView: { opacity: 1, y: 0 }, viewport: REVEAL_VIEWPORT })}
      transition={{
        duration: 0.46,
        delay: Math.min(index, 8) * 0.045,
        ease: EXPO_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Ambient Radar Ping indicator dot (automatically static under reduced motion).
 */
export function RadarDot({
  color = "emerald",
  size = "sm",
  className,
}: {
  color?: "emerald" | "blue";
  size?: "sm" | "md";
  className?: string;
}) {
  const dim = size === "md" ? "h-2.5 w-2.5" : "h-2 w-2";
  const pingColor = color === "blue" ? "bg-blue-400" : "bg-emerald-400";
  const coreColor =
    color === "blue"
      ? "bg-blue-500 shadow-[0_0_8px_#3B82F6]"
      : "bg-emerald-400";

  return (
    <span className={cn("relative inline-flex shrink-0", dim, className)} aria-hidden="true">
      <span
        className={cn(
          "motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full opacity-75",
          pingColor
        )}
      />
      <span className={cn("relative inline-flex rounded-full", dim, coreColor)} />
    </span>
  );
}
