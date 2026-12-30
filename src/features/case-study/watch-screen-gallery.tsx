"use client";

import React, { useMemo, useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Watch,
  Sun,
  Calendar,
  Activity,
  Footprints,
  HeartPulse,
  AlarmClock,
  CheckSquare,
  LayoutGrid,
  Settings,
  Calculator,
  Music,
  MessageSquare,
  PhoneIncoming,
  PhoneOutgoing,
  Users,
  Hash,
  Mic,
  BluetoothOff,
  MapPin,
  Sparkles,
  CheckCircle2,
  ImageIcon,
} from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import { ManagedImage, usePreloadImages } from '@/shared/ui/managed-image';

export type WatchIconKey =
  | 'watch'
  | 'sun'
  | 'calendar'
  | 'activity'
  | 'footprints'
  | 'heart'
  | 'alarm'
  | 'tasks'
  | 'grid'
  | 'settings'
  | 'calculator'
  | 'music'
  | 'messages'
  | 'phone-in'
  | 'phone-out'
  | 'contacts'
  | 'dialer'
  | 'mic'
  | 'bluetooth-off'
  | 'map';

export interface WatchShowcaseScreen {
  id: string;
  title: string;
  module: string;
  group: string;
  purpose: string;
  image?: string;
  accentColor: string;
  highlights: string[];
  feedbackNote?: string;
  icon: WatchIconKey;
}

interface WatchScreenGalleryProps {
  screens: WatchShowcaseScreen[];
  appName: string;
}

const WATCH_ICONS: Record<WatchIconKey, React.ReactNode> = {
  watch: <Watch className="w-4 h-4" />,
  sun: <Sun className="w-4 h-4" />,
  calendar: <Calendar className="w-4 h-4" />,
  activity: <Activity className="w-4 h-4" />,
  footprints: <Footprints className="w-4 h-4" />,
  heart: <HeartPulse className="w-4 h-4" />,
  alarm: <AlarmClock className="w-4 h-4" />,
  tasks: <CheckSquare className="w-4 h-4" />,
  grid: <LayoutGrid className="w-4 h-4" />,
  settings: <Settings className="w-4 h-4" />,
  calculator: <Calculator className="w-4 h-4" />,
  music: <Music className="w-4 h-4" />,
  messages: <MessageSquare className="w-4 h-4" />,
  'phone-in': <PhoneIncoming className="w-4 h-4" />,
  'phone-out': <PhoneOutgoing className="w-4 h-4" />,
  contacts: <Users className="w-4 h-4" />,
  dialer: <Hash className="w-4 h-4" />,
  mic: <Mic className="w-4 h-4" />,
  'bluetooth-off': <BluetoothOff className="w-4 h-4" />,
  map: <MapPin className="w-4 h-4" />,
};

const WATCH_LARGE_ICONS: Record<WatchIconKey, React.ReactNode> = {
  watch: <Watch className="w-9 h-9" />,
  sun: <Sun className="w-9 h-9" />,
  calendar: <Calendar className="w-9 h-9" />,
  activity: <Activity className="w-9 h-9" />,
  footprints: <Footprints className="w-9 h-9" />,
  heart: <HeartPulse className="w-9 h-9" />,
  alarm: <AlarmClock className="w-9 h-9" />,
  tasks: <CheckSquare className="w-9 h-9" />,
  grid: <LayoutGrid className="w-9 h-9" />,
  settings: <Settings className="w-9 h-9" />,
  calculator: <Calculator className="w-9 h-9" />,
  music: <Music className="w-9 h-9" />,
  messages: <MessageSquare className="w-9 h-9" />,
  'phone-in': <PhoneIncoming className="w-9 h-9" />,
  'phone-out': <PhoneOutgoing className="w-9 h-9" />,
  contacts: <Users className="w-9 h-9" />,
  dialer: <Hash className="w-9 h-9" />,
  mic: <Mic className="w-9 h-9" />,
  'bluetooth-off': <BluetoothOff className="w-9 h-9" />,
  map: <MapPin className="w-9 h-9" />,
};

export const WatchScreenGallery: React.FC<WatchScreenGalleryProps> = ({
  screens,
  appName,
}) => {
  const groups = useMemo(() => {
    const unique = Array.from(new Set(screens.map((s) => s.group)));
    return ['All', ...unique];
  }, [screens]);

  const [activeGroup, setActiveGroup] = useState<string>('All');
  const [selectedId, setSelectedId] = useState<string>(screens[0]?.id || '');

  const visibleScreens = useMemo(
    () =>
      activeGroup === 'All'
        ? screens
        : screens.filter((s) => s.group === activeGroup),
    [screens, activeGroup]
  );

  const activeIndex = Math.max(
    0,
    visibleScreens.findIndex((s) => s.id === selectedId)
  );
  const currentScreen = visibleScreens[activeIndex] || visibleScreens[0];

  const screenImageUrls = useMemo(
    () => visibleScreens.map((s) => s.image),
    [visibleScreens]
  );
  usePreloadImages(screenImageUrls, activeIndex);

  useEffect(() => {
    if (!visibleScreens.some((s) => s.id === selectedId) && visibleScreens[0]) {
      setSelectedId(visibleScreens[0].id);
    }
  }, [visibleScreens, selectedId]);

  const goPrev = useCallback(() => {
    if (visibleScreens.length <= 1) return;
    const prevIdx = (activeIndex - 1 + visibleScreens.length) % visibleScreens.length;
    setSelectedId(visibleScreens[prevIdx].id);
  }, [visibleScreens, activeIndex]);

  const goNext = useCallback(() => {
    if (visibleScreens.length <= 1) return;
    const nextIdx = (activeIndex + 1) % visibleScreens.length;
    setSelectedId(visibleScreens[nextIdx].id);
  }, [visibleScreens, activeIndex]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  if (!currentScreen) return null;

  const hasAnyScreenImage = screens.some((s) => Boolean(s.image));

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label={`${appName} interactive screen gallery. Use left and right arrow keys to switch screens.`}
      className="rounded-xl sm:rounded-2xl border border-border bg-white p-4 sm:p-6 md:p-8 space-y-6 outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
    >
      {/* Top Bar: Group Filters + Pending Image Notice */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-border">
        <div
          role="tablist"
          aria-label="Filter smartwatch screens by module"
          className="flex flex-wrap gap-1.5 sm:gap-2"
        >
          {groups.map((group) => {
            const isActive = activeGroup === group;
            return (
              <button
                key={group}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveGroup(group)}
                className={cn(
                  'relative px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-mono font-semibold transition-colors duration-200 cursor-pointer border z-10',
                  isActive
                    ? 'text-white border-transparent'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="sw-group-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-slate-900 shadow-sm -z-10"
                  />
                )}
                {group}
              </button>
            );
          })}
        </div>

        {!hasAnyScreenImage && (
          <div className="flex items-center gap-2 text-[11px] font-mono text-muted-foreground shrink-0">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
              <ImageIcon size={12} />
              <span>Individual screen images coming soon</span>
            </span>
          </div>
        )}
      </div>

      {/* Jump to Screen Selector Strip */}
      <div className="space-y-2 pb-5 border-b border-border">
        <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground block">
          Jump to Screen
        </span>
        <div className="flex flex-wrap gap-2">
          {visibleScreens.map((screen, idx) => {
            const isSelected = screen.id === currentScreen.id;
            return (
              <button
                key={screen.id}
                type="button"
                onClick={() => setSelectedId(screen.id)}
                aria-pressed={isSelected}
                className={cn(
                  'relative px-3 py-2 rounded-xl border text-left transition-colors duration-200 cursor-pointer group inline-flex items-center gap-2 z-10',
                  isSelected
                    ? 'border-transparent'
                    : 'bg-slate-50 border-border hover:border-primary/40 hover:bg-white'
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="sw-jump-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-xl bg-primary/5 border border-primary shadow-sm -z-10"
                  />
                )}
                <span
                  className={cn(
                    'text-[10px] font-mono font-bold shrink-0 transition-colors duration-200',
                    isSelected ? 'text-primary' : 'text-muted-foreground'
                  )}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span
                  className={cn(
                    'text-xs font-semibold leading-none whitespace-nowrap transition-colors duration-200',
                    isSelected
                      ? 'text-foreground'
                      : 'text-slate-600 group-hover:text-foreground'
                  )}
                >
                  {screen.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* Left: Smartwatch Bezel Showcase */}
        <div className="lg:col-span-5 flex flex-col items-center py-2">
          <div className="relative flex items-center justify-center w-full gap-3 sm:gap-5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous screen"
              className="h-9 w-9 sm:h-10 sm:w-10 shrink-0 rounded-full border border-border bg-white text-slate-700 hover:border-primary hover:text-primary shadow-sm flex items-center justify-center transition-all cursor-pointer active:scale-95"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Watch Display: Direct SVG Mockup when provided (avoids double bezel), CSS Watch Frame for pending slots */}
            <div className="relative flex items-center justify-center w-[240px] sm:w-[270px] min-h-[395px] sm:min-h-[430px] select-none">
              <AnimatePresence mode="wait">
                {currentScreen.image ? (
                  <motion.div
                    key={currentScreen.id}
                    initial={{ opacity: 0, scale: 0.95, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97, y: -6 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="relative flex items-center justify-center w-full py-3 px-4 rounded-3xl bg-[#1F1F1F] border border-white/10 shadow-[0_24px_50px_-14px_rgba(15,23,42,0.45)]"
                  >
                    {/* Subtle studio glow matching the active module accent */}
                    <div
                      aria-hidden="true"
                      className="w-44 h-44 rounded-full blur-3xl opacity-20 absolute pointer-events-none"
                      style={{ backgroundColor: currentScreen.accentColor }}
                    />
                    <ManagedImage
                      src={currentScreen.image}
                      alt={`${currentScreen.title} — ${appName} smartwatch UI screen by Khush Makwana`}
                      width={251}
                      height={432}
                      unoptimized
                      priority
                      theme="dark"
                      accentColor={currentScreen.accentColor}
                      loadingLabel="Loading screen…"
                      fallbackTitle={currentScreen.title}
                      fallbackSubtitle={currentScreen.module}
                      fallbackDescription={currentScreen.purpose}
                      fallbackBadge="Preview unavailable"
                      wrapperClassName="relative z-10 flex items-center justify-center rounded-2xl min-h-[355px] sm:min-h-[395px] w-[205px] sm:w-[228px]"
                      className="w-[205px] sm:w-[228px] h-auto object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)]"
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key={`${currentScreen.id}-placeholder`}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="relative flex flex-col items-center"
                  >
                    {/* Top Strap */}
                    <div
                      aria-hidden="true"
                      className="w-[140px] sm:w-[154px] h-10 sm:h-12 rounded-t-[1.4rem] bg-gradient-to-b from-[#1A1E28] via-[#131720] to-[#0B0E14] shadow-inner border-x border-t border-white/5 -mb-2"
                    />

                    {/* Watch Case Body */}
                    <div className="relative">
                      {/* Digital Crown */}
                      <div
                        aria-hidden="true"
                        className="absolute -right-[7px] top-[66px] sm:top-[72px] h-[40px] w-[7px] rounded-r-md bg-gradient-to-b from-slate-500 via-slate-700 to-slate-900 border-y border-r border-white/15 shadow-sm"
                      />
                      {/* Side Action Button */}
                      <div
                        aria-hidden="true"
                        className="absolute -right-[4px] top-[128px] sm:top-[138px] h-[48px] w-[4px] rounded-r-sm bg-slate-800 border-y border-r border-white/10"
                      />

                      {/* Outer Aluminum Case */}
                      <div className="relative rounded-[2.65rem] bg-[#0B0E14] p-[11px] ring-1 ring-slate-600/60 shadow-[0_24px_50px_-14px_rgba(15,23,42,0.45),0_6px_16px_-4px_rgba(15,23,42,0.22)]">
                        {/* OLED Screen Display */}
                        <div className="relative w-[206px] sm:w-[228px] aspect-[4/4.85] rounded-[2.05rem] overflow-hidden bg-black ring-1 ring-white/5">
                          <WatchEmptySlot screen={currentScreen} />
                        </div>
                      </div>
                    </div>

                    {/* Bottom Strap */}
                    <div
                      aria-hidden="true"
                      className="w-[140px] sm:w-[154px] h-10 sm:h-12 rounded-b-[1.4rem] bg-gradient-to-t from-[#1A1E28] via-[#131720] to-[#0B0E14] shadow-inner border-x border-b border-white/5 -mt-2"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next screen"
              className="h-9 w-9 sm:h-10 sm:w-10 shrink-0 rounded-full border border-border bg-white text-slate-700 hover:border-primary hover:text-primary shadow-sm flex items-center justify-center transition-all cursor-pointer active:scale-95"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Right: UX Context & Details Panel */}
        <div className="lg:col-span-7 space-y-4">
          <motion.div
            layout
            transition={{ layout: { type: 'spring', stiffness: 360, damping: 34 } }}
            className="p-5 sm:p-6 rounded-2xl bg-[#080B14] text-white border border-blue-900/40 shadow-xl overflow-hidden"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentScreen.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="p-2 rounded-lg border"
                      style={{
                        backgroundColor: `${currentScreen.accentColor}20`,
                        borderColor: `${currentScreen.accentColor}55`,
                        color: currentScreen.accentColor,
                      }}
                    >
                      {WATCH_ICONS[currentScreen.icon]}
                    </span>
                    <div>
                      <span className="block text-[10px] font-mono uppercase tracking-widest text-blue-400">
                        {currentScreen.module}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                        {currentScreen.title}
                      </h3>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-white/5 text-slate-300 border border-white/10">
                      {currentScreen.group}
                    </span>
                    <span className="text-[10px] font-mono font-normal tracking-wider text-slate-400 pr-1">
                      {String(activeIndex + 1).padStart(2, '0')} /{' '}
                      {String(visibleScreens.length).padStart(2, '0')}
                    </span>
                  </div>
                </div>

                {/* Design Purpose */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                    <Sparkles size={12} className="text-blue-400" />
                    Purpose & Use Case
                  </span>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {currentScreen.purpose}
                  </p>
                </div>

                {/* Key UI Decisions */}
                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block">
                    UI Elements & Design Details
                  </span>
                  <ul className="space-y-2">
                    {currentScreen.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300"
                      >
                        <CheckCircle2
                          size={14}
                          className="text-emerald-400 shrink-0 mt-0.5"
                        />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* User Feedback Note (optional) */}
                {currentScreen.feedbackNote && (
                  <div className="p-3.5 rounded-xl bg-blue-950/40 border border-blue-500/30 space-y-1">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-blue-300 flex items-center gap-1.5 font-semibold">
                      <MessageSquare size={12} />
                      Refined With User Feedback
                    </span>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {currentScreen.feedbackNote}
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

/**
 * Clean OLED placeholder displayed until the individual screen image is supplied.
 */
function WatchEmptySlot({ screen }: { screen: WatchShowcaseScreen }) {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full bg-black text-white p-5 text-center relative">
      {/* Subtle module accent glow */}
      <div
        aria-hidden="true"
        className="w-24 h-24 rounded-full blur-2xl opacity-25 absolute pointer-events-none"
        style={{ backgroundColor: screen.accentColor }}
      />

      <div
        className="relative z-10 w-16 h-16 rounded-full border flex items-center justify-center mb-4"
        style={{
          backgroundColor: `${screen.accentColor}15`,
          borderColor: `${screen.accentColor}45`,
          color: screen.accentColor,
        }}
      >
        {WATCH_LARGE_ICONS[screen.icon]}
      </div>

      <span className="relative z-10 text-xs sm:text-sm font-bold text-white leading-snug">
        {screen.title}
      </span>

      <span className="relative z-10 mt-1.5 text-[10px] font-mono text-slate-400">
        {screen.module}
      </span>

      <span className="relative z-10 mt-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[9px] font-mono uppercase tracking-wider text-slate-300">
        <ImageIcon size={10} />
        Image Slot Ready
      </span>
    </div>
  );
}
