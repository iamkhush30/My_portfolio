"use client";

import React, { useState, useCallback, useEffect } from 'react';
import Image from 'next/image';
import { Loader2, ImageOff, RefreshCw } from 'lucide-react';
import { cn } from '@/shared/lib/utils';

/** Session-wide cache of image URLs that have finished loading so repeat switches show immediately. */
const loadedUrls = new Set<string>();

export interface ManagedImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  unoptimized?: boolean;
  priority?: boolean;
  className?: string;
  wrapperClassName?: string;
  theme?: 'dark' | 'light';
  accentColor?: string;
  loadingLabel?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  fallbackDescription?: string;
  fallbackBadge?: string;
}

/**
 * Image component with:
 * - Immediate spinner + label while loading (skipped cleanly for already-cached images)
 * - Smooth opacity fade-in once ready
 * - Meaningful fallback card + Retry action when an image is unavailable or fails to load
 */
export const ManagedImage: React.FC<ManagedImageProps> = ({
  src,
  alt,
  fill = false,
  width,
  height,
  sizes,
  unoptimized = false,
  priority = false,
  className,
  wrapperClassName,
  theme = 'dark',
  accentColor = '#3B82F6',
  loadingLabel = 'Loading preview…',
  fallbackTitle,
  fallbackSubtitle,
  fallbackDescription,
  fallbackBadge = 'Image unavailable',
}) => {
  const [retryCount, setRetryCount] = useState(0);
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>(() =>
    !src ? 'error' : loadedUrls.has(src) ? 'loaded' : 'loading'
  );

  // Sync status when src changes (e.g. switching screens)
  useEffect(() => {
    if (!src) {
      setStatus('error');
      return;
    }
    setStatus(loadedUrls.has(src) ? 'loaded' : 'loading');
    setRetryCount(0);
  }, [src]);

  // Fast-path for images already decoded in the browser cache
  const handleImgRef = useCallback(
    (node: HTMLImageElement | null) => {
      if (node && node.complete && node.naturalWidth > 0 && src) {
        loadedUrls.add(src);
        setStatus('loaded');
      }
    },
    [src]
  );

  const handleLoad = useCallback(() => {
    if (src) loadedUrls.add(src);
    setStatus('loaded');
  }, [src]);

  const handleError = useCallback(() => {
    setStatus('error');
  }, []);

  const handleRetry = useCallback(() => {
    if (!src) return;
    loadedUrls.delete(src);
    setStatus('loading');
    setRetryCount((prev) => prev + 1);
  }, [src]);

  const isDark = theme === 'dark';

  const containerClasses = cn(
    'relative overflow-hidden',
    fill ? 'absolute inset-0 w-full h-full' : 'w-full',
    wrapperClassName
  );

  if (status === 'error') {
    return (
      <div
        role="status"
        aria-live="polite"
        className={cn(
          containerClasses,
          'flex flex-col items-center justify-center text-center p-5 sm:p-6 select-none',
          isDark
            ? 'bg-[#0B0F1A] text-slate-100'
            : 'bg-slate-50 text-slate-900'
        )}
      >
        <div
          className="w-12 h-12 rounded-2xl border flex items-center justify-center mb-3 shrink-0"
          style={{
            backgroundColor: `${accentColor}1A`,
            borderColor: `${accentColor}4D`,
            color: accentColor,
          }}
        >
          <ImageOff className="w-5 h-5" aria-hidden="true" />
        </div>

        <span
          className={cn(
            'text-[10px] font-mono uppercase tracking-widest mb-1.5 px-2.5 py-0.5 rounded-full border',
            isDark
              ? 'bg-white/5 border-white/10 text-slate-300'
              : 'bg-white border-slate-200 text-slate-600'
          )}
        >
          {fallbackBadge}
        </span>

        {fallbackTitle && (
          <p
            className={cn(
              'text-sm font-bold leading-snug max-w-[260px]',
              isDark ? 'text-white' : 'text-slate-900'
            )}
          >
            {fallbackTitle}
          </p>
        )}

        {fallbackSubtitle && (
          <span
            className={cn(
              'mt-0.5 text-[10px] font-mono',
              isDark ? 'text-blue-400' : 'text-primary'
            )}
          >
            {fallbackSubtitle}
          </span>
        )}

        {fallbackDescription && (
          <p
            className={cn(
              'mt-2.5 text-[11px] sm:text-xs leading-relaxed max-w-[300px] line-clamp-4',
              isDark ? 'text-slate-400' : 'text-slate-600'
            )}
          >
            {fallbackDescription}
          </p>
        )}

        {src && (
          <button
            type="button"
            onClick={handleRetry}
            className={cn(
              'mt-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono font-semibold border transition-colors cursor-pointer',
              isDark
                ? 'bg-white/10 border-white/15 text-white hover:bg-white/20'
                : 'bg-white border-slate-300 text-slate-800 hover:border-primary hover:text-primary'
            )}
          >
            <RefreshCw className="w-3 h-3" aria-hidden="true" />
            <span>Retry</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className={containerClasses}>
      {/* Loading Spinner Overlay */}
      {status === 'loading' && (
        <div
          role="status"
          aria-live="polite"
          className={cn(
            'absolute inset-0 z-20 flex flex-col items-center justify-center gap-2.5 p-4 text-center backdrop-blur-[2px]',
            isDark
              ? 'bg-[#0B0F1A]/85 text-slate-200'
              : 'bg-slate-100/85 text-slate-700'
          )}
        >
          <span
            className="w-10 h-10 rounded-full border flex items-center justify-center"
            style={{
              backgroundColor: `${accentColor}14`,
              borderColor: `${accentColor}40`,
              color: accentColor,
            }}
          >
            <Loader2
              className="w-5 h-5 motion-safe:animate-spin"
              aria-hidden="true"
            />
          </span>
          <span className="text-[10px] font-mono uppercase tracking-widest opacity-80">
            {loadingLabel}
          </span>
          {fallbackTitle && (
            <span
              className={cn(
                'text-[11px] font-medium max-w-[180px] truncate opacity-60',
                isDark ? 'text-slate-300' : 'text-slate-600'
              )}
            >
              {fallbackTitle}
            </span>
          )}
        </div>
      )}

      {fill ? (
        <Image
          key={`${src}-${retryCount}`}
          ref={handleImgRef}
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          unoptimized={unoptimized}
          priority={priority}
          onLoad={handleLoad}
          onError={handleError}
          className={cn(
            'transition-opacity duration-300 ease-out',
            status === 'loaded' ? 'opacity-100' : 'opacity-0',
            className
          )}
        />
      ) : (
        <Image
          key={`${src}-${retryCount}`}
          ref={handleImgRef}
          src={src}
          alt={alt}
          width={width || 1200}
          height={height || 800}
          sizes={sizes}
          unoptimized={unoptimized}
          priority={priority}
          onLoad={handleLoad}
          onError={handleError}
          className={cn(
            'transition-opacity duration-300 ease-out',
            status === 'loaded' ? 'opacity-100' : 'opacity-0',
            className
          )}
        />
      )}
    </div>
  );
};

/**
 * Preloads the previous/next image immediately and warms the remaining URLs during idle time
 * so interactive screen switching feels near-instant.
 * Note: actual `loadedUrls` caching is handled by `ManagedImage` itself so optimized Next.js
 * image URLs still show the loading spinner accurately until decoded.
 */
export function usePreloadImages(
  urls: (string | undefined)[],
  activeIndex: number
) {
  useEffect(() => {
    if (typeof window === 'undefined' || urls.length === 0) return;

    const preloaded = new Set<string>();
    const preloadOne = (url?: string) => {
      if (!url || loadedUrls.has(url) || preloaded.has(url)) return;
      preloaded.add(url);
      const img = new window.Image();
      img.src = url;
    };

    // Prioritize immediate neighbors
    const prevIdx = (activeIndex - 1 + urls.length) % urls.length;
    const nextIdx = (activeIndex + 1) % urls.length;
    preloadOne(urls[prevIdx]);
    preloadOne(urls[nextIdx]);

    // Warm remaining images gently when browser is idle
    const warmRest = () => {
      urls.forEach((url, idx) => {
        if (idx !== activeIndex && idx !== prevIdx && idx !== nextIdx) {
          preloadOne(url);
        }
      });
    };

    if (typeof window.requestIdleCallback === 'function') {
      const idleId = window.requestIdleCallback(warmRest);
      return () => window.cancelIdleCallback(idleId);
    }

    const timerId = window.setTimeout(warmRest, 600);
    return () => window.clearTimeout(timerId);
  }, [urls, activeIndex]);
}
