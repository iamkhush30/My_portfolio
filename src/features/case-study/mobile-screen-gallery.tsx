"use client";

import React, { useMemo, useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Smartphone,
  Sparkles,
  CheckCircle2,
  MessageSquare,
  Bell,
  Receipt,
  Users,
  BarChart3,
  Package,
  CreditCard,
  ShieldCheck,
  ImageIcon,
  MapPin,
  Calendar,
  Settings,
  LogIn,
  Ruler,
  Target,
  History,
} from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import { ManagedImage, usePreloadImages } from '@/shared/ui/managed-image';

export interface MobileShowcaseScreen {
  id: string;
  title: string;
  module: string;
  group: string;
  purpose: string;
  image?: string;
  highlights: string[];
  feedbackNote?: string;
  wireframeVariant:
  | 'dashboard'
  | 'reminders'
  | 'clients'
  | 'billing'
  | 'inventory'
  | 'analytics'
  | 'plans'
  | 'backup'
  | 'map'
  | 'calendar'
  | 'settings'
  | 'auth'
  | 'ruler'
  | 'target'
  | 'history';
}

export interface MobileScreenGalleryConfig {
  screenAspectRatio?: string;
  screenFit?: 'cover' | 'contain';
  screenCanvasBg?: string;
  accentColor?: string;
  showDeviceNotch?: boolean;
  showHomeIndicator?: boolean;
}

interface MobileScreenGalleryProps {
  screens: MobileShowcaseScreen[];
  appName: string;
  config?: MobileScreenGalleryConfig;
}

const VARIANT_ICON: Record<MobileShowcaseScreen['wireframeVariant'], React.ReactNode> = {
  dashboard: <Smartphone className="w-4 h-4" />,
  reminders: <Bell className="w-4 h-4" />,
  clients: <Users className="w-4 h-4" />,
  billing: <Receipt className="w-4 h-4" />,
  inventory: <Package className="w-4 h-4" />,
  analytics: <BarChart3 className="w-4 h-4" />,
  plans: <CreditCard className="w-4 h-4" />,
  backup: <ShieldCheck className="w-4 h-4" />,
  map: <MapPin className="w-4 h-4" />,
  calendar: <Calendar className="w-4 h-4" />,
  settings: <Settings className="w-4 h-4" />,
  auth: <LogIn className="w-4 h-4" />,
  ruler: <Ruler className="w-4 h-4" />,
  target: <Target className="w-4 h-4" />,
  history: <History className="w-4 h-4" />,
};

export const MobileScreenGallery: React.FC<MobileScreenGalleryProps> = ({
  screens,
  appName,
  config,
}) => {
  const screenAspectRatio = config?.screenAspectRatio ?? '9 / 20';
  const screenFit = config?.screenFit ?? 'cover';
  const screenCanvasBg = config?.screenCanvasBg ?? '#F5F6F8';
  const accentColor = config?.accentColor ?? '#0052CC';
  const showDeviceNotch = config?.showDeviceNotch ?? true;
  const showHomeIndicator = config?.showHomeIndicator ?? false;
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

  const hasAnyRealScreenshot = screens.some((s) => Boolean(s.image));

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label={`${appName} interactive screen gallery. Use left and right arrow keys to switch screens.`}
      className="rounded-xl sm:rounded-2xl border border-border bg-white p-4 sm:p-6 md:p-8 space-y-6 outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
    >
      {/* Top Bar: Group Filters + Keyboard/Count Cue */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-border">
        <div
          role="tablist"
          aria-label="Filter screens by workflow"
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
                    layoutId="st-group-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-slate-900 shadow-sm -z-10"
                  />
                )}
                {group}
              </button>
            );
          })}
        </div>

        {!hasAnyRealScreenshot && (
          <div className="flex items-center gap-2 text-[11px] font-mono text-muted-foreground shrink-0">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
              <ImageIcon size={12} />
              <span>Screenshots coming soon</span>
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
                    layoutId="st-jump-pill"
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
                    isSelected ? 'text-foreground' : 'text-slate-600 group-hover:text-foreground'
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
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left: Phone Device Showcase */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative flex items-center justify-center w-full gap-2 sm:gap-4">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous screen"
              className="h-9 w-9 sm:h-10 sm:w-10 shrink-0 rounded-full border border-border bg-white text-slate-700 hover:border-primary hover:text-primary shadow-sm flex items-center justify-center transition-all cursor-pointer active:scale-95"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Sleek Flagship Mobile Frame */}
            <div className="relative w-full max-w-[274px] sm:max-w-[288px]">
              {/* Subtle side hardware buttons (power & volume) */}
              <div
                aria-hidden="true"
                className="absolute -right-[2px] top-[104px] h-[34px] w-[2.5px] rounded-r-full bg-slate-700/80"
              />
              <div
                aria-hidden="true"
                className="absolute -right-[2px] top-[154px] h-[56px] w-[2.5px] rounded-r-full bg-slate-700/80"
              />

              <div className="relative rounded-[2.05rem] bg-[#0B0F17] p-[6px] ring-1 ring-slate-500/60 shadow-[0_24px_50px_-14px_rgba(15,23,42,0.40),0_4px_12px_-2px_rgba(15,23,42,0.18)]">
                {/* Realistic punch-hole selfie camera (hidden when screens include native status bars) */}
                {showDeviceNotch && (
                  <div
                    aria-hidden="true"
                    className="absolute top-[11px] left-1/2 -translate-x-1/2 z-20 h-[10px] w-[10px] rounded-full bg-[#05070B] ring-1 ring-slate-700/80 flex items-center justify-center"
                  >
                    <span className="h-[3.5px] w-[3.5px] rounded-full bg-slate-600/70" />
                  </div>
                )}

                <div
                  className="relative w-full rounded-[1.68rem] overflow-hidden"
                  style={{
                    aspectRatio: screenAspectRatio,
                    backgroundColor: screenCanvasBg,
                  }}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentScreen.id}
                      initial={{ opacity: 0, y: 12, scale: 0.985 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.99 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0"
                    >
                      {currentScreen.image ? (
                        <ManagedImage
                          src={currentScreen.image}
                          alt={`${currentScreen.title} — ${appName} mobile UI design by Khush Makwana`}
                          fill
                          sizes="(max-width: 640px) 274px, 288px"
                          theme="light"
                          accentColor={accentColor}
                          loadingLabel="Loading screen…"
                          fallbackTitle={currentScreen.title}
                          fallbackSubtitle={currentScreen.module}
                          fallbackDescription={currentScreen.purpose}
                          fallbackBadge="Preview unavailable"
                          className={cn(
                            screenFit === 'contain'
                              ? 'object-contain object-center'
                              : 'object-cover object-top'
                          )}
                        />
                      ) : (
                        <WireframePhonePreview screen={currentScreen} />
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {/* Optional bottom home-indicator bar (matches OS gesture pill) */}
                  {showHomeIndicator && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-[6px] left-1/2 -translate-x-1/2 z-20 h-[3.5px] w-[35%] rounded-full bg-slate-900/75"
                    />
                  )}
                </div>
              </div>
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

        {/* Right: UX Context & Feedback Panel */}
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
                    <span className="p-2 rounded-lg bg-blue-600/20 text-blue-400 border border-blue-500/30">
                      {VARIANT_ICON[currentScreen.wireframeVariant]}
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
                    Design Purpose
                  </span>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {currentScreen.purpose}
                  </p>
                </div>

                {/* Key UI Decisions */}
                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block">
                    UI Elements & Interaction Details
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

                {/* User Feedback Refinement (User-facing screens only) */}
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
 * Clean, accurate UI blueprint inside the phone bezel while final PNG screenshots are pending.
 * Uses ServiceTrack's actual color tokens (#0052CC, #FF6B00, #F4F6F8, #25D366).
 */
function WireframePhonePreview({ screen }: { screen: MobileShowcaseScreen }) {
  const headerTitles: Record<MobileShowcaseScreen['wireframeVariant'], string> = {
    dashboard: 'Dashboard',
    reminders: 'Reminders',
    clients: 'Client Details',
    billing: 'New Bill',
    inventory: 'Inventory',
    analytics: 'Analytics',
    plans: 'Plans & Pricing',
    backup: 'Backup & Restore',
    map: 'Live Map',
    calendar: 'Schedule',
    settings: 'Settings',
    auth: 'Sign In',
    ruler: 'Onboarding',
    target: 'Goal',
    history: 'History',
  };

  return (
    <div className="flex flex-col h-full w-full bg-[#F5F6F7] text-[#0F172A] select-none">
      {/* Top App Bar */}
      <div className="bg-[#0052CC] px-4 pt-9 pb-3 flex items-center justify-between text-white shrink-0">
        <span className="text-[13px] font-bold tracking-tight">
          {headerTitles[screen.wireframeVariant]}
        </span>
        <span className="text-[8px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/15">
          Blueprint
        </span>
      </div>

      {/* Screen-specific layout preview */}
      <div className="flex-1 p-3 space-y-2.5 overflow-hidden">
        {screen.wireframeVariant === 'dashboard' && (
          <>
            <div className="rounded-lg bg-[#FEE2E2] border border-[#DC2626]/50 px-2.5 py-2 text-[9px] text-[#DC2626] font-semibold">
              3 items low on stock · Tap to inspect
            </div>
            <div className="rounded-xl bg-white border border-[#E2E8F0] p-2.5 space-y-2">
              <div className="flex justify-between text-[8px] font-mono text-[#64748B]">
                <span>SALES SUMMARY</span>
                <span className="text-[#0052CC] font-bold">Analytics ›</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <div className="text-[7px] text-[#64748B]">Today</div>
                  <div className="text-[14px] font-extrabold">₹8,450</div>
                </div>
                <div className="border-l border-[#E2E8F0] pl-2">
                  <div className="text-[7px] text-[#64748B]">This Month</div>
                  <div className="text-[14px] font-extrabold text-[#0052CC]">₹1.4L</div>
                </div>
              </div>
              <div className="h-6 rounded-md bg-[#0052CC] text-white text-[9px] font-bold flex items-center justify-center">
                View Analysis
              </div>
            </div>
            <div className="rounded-xl bg-white border border-[#E2E8F0] p-2.5 space-y-1">
              <div className="flex justify-between text-[8px]">
                <span className="font-mono text-[#64748B]">REMINDERS</span>
                <span className="text-[#DC2626] font-bold">2 Overdue</span>
              </div>
              <div className="text-[15px] font-extrabold">5 <span className="text-[9px] font-normal text-[#64748B]">clients due</span></div>
            </div>
            <div className="h-8 rounded-lg bg-[#FF6B00] text-white text-[10px] font-bold flex items-center justify-center shadow-sm">
              + New Bill
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-white border border-[#E2E8F0] p-2">
                <div className="text-[12px] font-extrabold">124</div>
                <div className="text-[7px] text-[#64748B]">Active Clients</div>
              </div>
              <div className="rounded-lg bg-white border border-[#E2E8F0] p-2">
                <div className="text-[12px] font-extrabold">48</div>
                <div className="text-[7px] text-[#64748B]">Total Products</div>
              </div>
            </div>
          </>
        )}

        {screen.wireframeVariant === 'reminders' && (
          <>
            {[
              { count: '3', label: 'DAYS OVERDUE', color: '#DC2626', bg: '#FEE2E2', cta: 'Send on WhatsApp', ctaBg: '#25D366' },
              { count: '2', label: 'DAYS LEFT', color: '#B45309', bg: '#FEF5E6', cta: 'Swipe · Mark Sent', ctaBg: '#0052CC' },
              { count: '12', label: 'DAYS LEFT', color: '#16A34A', bg: '#DCFCE7', cta: 'Message Sent', ctaBg: '#64748B' },
            ].map((card, i) => (
              <div key={i} className="rounded-xl bg-white border border-[#E2E8F0] p-2.5 space-y-2">
                <div className="flex gap-2 items-center">
                  <div
                    className="w-12 rounded-lg p-1.5 text-center shrink-0 border"
                    style={{ backgroundColor: card.bg, borderColor: card.color, color: card.color }}
                  >
                    <div className="text-[13px] font-extrabold leading-none">{card.count}</div>
                    <div className="text-[5.5px] font-bold mt-0.5 leading-tight">{card.label}</div>
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="h-2.5 w-3/4 rounded bg-[#0F172A]/75" />
                    <div className="h-2 w-1/2 rounded bg-[#94A3B8]/60" />
                  </div>
                </div>
                <div
                  className="h-6 rounded-md text-white text-[8px] font-bold flex items-center justify-center"
                  style={{ backgroundColor: card.ctaBg }}
                >
                  {card.cta}
                </div>
              </div>
            ))}
          </>
        )}

        {screen.wireframeVariant === 'clients' && (
          <>
            <div className="rounded-xl bg-white border border-[#E2E8F0] p-2.5 flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#0052CC] text-white font-bold text-sm flex items-center justify-center">A</div>
              <div className="flex-1 space-y-1">
                <div className="h-2.5 w-2/3 rounded bg-[#0F172A]/80" />
                <div className="inline-block px-1.5 py-0.5 rounded text-[7px] font-bold bg-[#FEF3C7] text-[#B45309]">Due soon</div>
              </div>
            </div>
            <div className="rounded-xl bg-white border border-[#E2E8F0] p-2.5 space-y-1.5">
              <div className="text-[8px] font-mono text-[#64748B]">CONTACT &amp; SCHEDULE</div>
              <div className="h-2 w-4/5 rounded bg-[#CBD5E1]" />
              <div className="h-2 w-3/5 rounded bg-[#CBD5E1]" />
            </div>
            <div className="rounded-xl bg-white border border-[#E2E8F0] p-2.5 space-y-1">
              <div className="text-[8px] font-mono text-[#64748B]">LIFETIME VALUE</div>
              <div className="text-[16px] font-extrabold text-[#0052CC]">₹24,600</div>
            </div>
            <div className="rounded-xl bg-white border border-[#E2E8F0] p-2.5 space-y-1.5">
              <div className="text-[8px] font-bold">Billing History</div>
              <div className="h-6 rounded bg-[#F8FAFC] border border-[#E2E8F0]" />
              <div className="h-6 rounded bg-[#F8FAFC] border border-[#E2E8F0]" />
            </div>
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <div className="h-7 rounded-lg border border-[#0052CC] text-[#0052CC] text-[8px] font-bold flex items-center justify-center">PDF</div>
              <div className="h-7 rounded-lg bg-[#FF6B00] text-white text-[8px] font-bold flex items-center justify-center">New Bill</div>
            </div>
          </>
        )}

        {screen.wireframeVariant === 'billing' && (
          <>
            <div className="rounded-lg bg-white border border-[#CBD5E1] p-2 flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-[#DBEAFE] text-[#0052CC] text-[9px] font-bold flex items-center justify-center">R</div>
              <div className="flex-1 space-y-1">
                <div className="h-2 w-3/5 rounded bg-[#0F172A]/80" />
                <div className="h-1.5 w-2/5 rounded bg-[#94A3B8]" />
              </div>
            </div>
            <div className="rounded-lg bg-white border border-[#E2E8F0] p-2 space-y-1.5">
              <div className="flex justify-between text-[9px] font-bold">
                <span>Filter Cartridge</span>
                <span>₹1,200</span>
              </div>
              <div className="flex items-center gap-1.5 text-[8px]">
                <span className="w-4 h-4 rounded border border-[#CBD5E1] flex items-center justify-center">-</span>
                <span className="font-bold">2</span>
                <span className="w-4 h-4 rounded border border-[#CBD5E1] flex items-center justify-center">+</span>
                <span className="text-[#64748B] ml-1">x ₹600</span>
              </div>
            </div>
            <div className="rounded-lg bg-white border border-[#E2E8F0] p-2 space-y-1">
              <div className="flex justify-between text-[9px] font-bold">
                <span>Service Visit</span>
                <span>₹450</span>
              </div>
              <span className="inline-block px-1.5 py-0.5 rounded bg-[#FEF3C7] text-[#B45309] text-[7px] font-bold">Stock checked</span>
            </div>
            <div className="rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] p-2 flex justify-between items-center">
              <span className="text-[8px] font-semibold text-[#475569]">Total</span>
              <span className="text-[13px] font-extrabold text-[#0052CC]">₹1,650</span>
            </div>
            <div className="h-8 rounded-lg bg-[#FF6B00] text-white text-[9px] font-bold flex items-center justify-center">
              Create Bill &amp; Prompt Reset
            </div>
          </>
        )}

        {screen.wireframeVariant === 'inventory' && (
          <>
            <div className="h-7 rounded-lg bg-white border border-[#E2E8F0] px-2 flex items-center text-[8px] text-[#94A3B8]">
              Search products or SKU...
            </div>
            {[
              { name: 'RO Membrane', qty: '2 pcs', badge: 'LOW STOCK', c: '#B45309', bg: '#FEF3C7' },
              { name: 'Carbon Filter', qty: '18 pcs', badge: 'IN STOCK', c: '#16A34A', bg: '#DCFCE7' },
              { name: 'Valve Kit', qty: '0 pcs', badge: 'OUT OF STOCK', c: '#DC2626', bg: '#FEE2E2' },
            ].map((item, i) => (
              <div key={i} className="rounded-xl bg-white border border-[#E2E8F0] p-2.5 flex items-center gap-2">
                <div className="w-9 h-9 rounded-lg bg-[#E2E8F0] shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-[9px] font-bold truncate">{item.name}</div>
                  <div className="text-[8px] text-[#64748B]">{item.qty}</div>
                </div>
                <span
                  className="px-1.5 py-0.5 rounded text-[6px] font-bold shrink-0"
                  style={{ color: item.c, backgroundColor: item.bg }}
                >
                  {item.badge}
                </span>
              </div>
            ))}
          </>
        )}

        {screen.wireframeVariant === 'analytics' && (
          <>
            <div className="flex gap-1 overflow-hidden">
              <span className="px-2 py-0.5 rounded-full bg-[#0052CC] text-white text-[7px] font-bold">This Month</span>
              <span className="px-2 py-0.5 rounded-full bg-white border border-[#E2E8F0] text-[7px]">7 Days</span>
              <span className="px-2 py-0.5 rounded-full bg-white border border-[#E2E8F0] text-[7px]">Custom</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <div className="rounded-lg bg-white border border-[#E2E8F0] p-2">
                <div className="text-[7px] text-[#64748B]">Revenue</div>
                <div className="text-[12px] font-extrabold text-[#0052CC]">₹1.4L</div>
              </div>
              <div className="rounded-lg bg-white border border-[#E2E8F0] p-2">
                <div className="text-[7px] text-[#64748B]">Avg Bill</div>
                <div className="text-[12px] font-extrabold">₹1,320</div>
              </div>
            </div>
            <div className="rounded-xl bg-white border border-[#E2E8F0] p-2.5 h-24 flex items-end justify-between gap-1.5">
              {[38, 62, 48, 84, 56, 92, 74].map((h, i) => (
                <div key={i} className="flex-1 rounded-t bg-[#0052CC]/80" style={{ height: `${h}%` }} />
              ))}
            </div>
            <div className="rounded-xl bg-white border border-[#E2E8F0] p-2.5 text-center space-y-1">
              <div className="text-[8px] font-bold">Customer Analytics</div>
              <div className="text-[7px] text-[#64748B]">Gated feature preview</div>
              <div className="inline-block px-2 py-0.5 rounded bg-[#0052CC] text-white text-[7px] font-bold">Upgrade to Pro</div>
            </div>
          </>
        )}

        {screen.wireframeVariant === 'plans' && (
          <>
            <div className="rounded-lg bg-white border border-[#E2E8F0] p-1 grid grid-cols-2 text-[8px] font-bold text-center">
              <div className="py-1 rounded bg-[#0052CC] text-white">Monthly</div>
              <div className="py-1 text-[#64748B]">Yearly · 1 mo free</div>
            </div>
            {[
              { name: 'Basic', price: '₹299/mo', active: false },
              { name: 'Advanced', price: '₹499/mo', active: true },
              { name: 'Pro', price: '₹749/mo', active: false },
            ].map((plan, i) => (
              <div
                key={i}
                className={cn(
                  'rounded-xl bg-white p-2.5 space-y-1 border',
                  plan.active ? 'border-[#0052CC] border-2' : 'border-[#E2E8F0]'
                )}
              >
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold">{plan.name}</span>
                  {plan.active && (
                    <span className="px-1.5 py-0.5 rounded bg-[#DBEAFE] text-[#0052CC] text-[6px] font-bold">POPULAR</span>
                  )}
                </div>
                <div className="text-[13px] font-extrabold">{plan.price}</div>
                <div className="h-1.5 w-3/4 rounded bg-[#E2E8F0]" />
              </div>
            ))}
            <div className="h-7 rounded-lg bg-[#FF6B00] text-white text-[8px] font-bold flex items-center justify-center">
              Pay via UPI QR
            </div>
          </>
        )}

        {screen.wireframeVariant === 'backup' && (
          <>
            <div className="rounded-xl bg-white border border-[#E2E8F0] p-2.5 space-y-1.5">
              <div className="text-[8px] font-mono text-[#16A34A] font-bold">ENCRYPTED LOCAL SNAPSHOT</div>
              <div className="h-7 rounded-lg bg-[#0052CC] text-white text-[8px] font-bold flex items-center justify-center">
                Create Manual Backup
              </div>
              <div className="h-7 rounded-lg border border-[#0052CC] text-[#0052CC] text-[8px] font-bold flex items-center justify-center">
                Restore From File
              </div>
            </div>
            <div className="rounded-xl bg-white border border-[#E2E8F0] p-2.5 space-y-1.5">
              <div className="text-[8px] font-bold">Scheduled Backups</div>
              <div className="h-2.5 w-4/5 rounded bg-[#CBD5E1]" />
              <div className="h-2 w-3/5 rounded bg-[#E2E8F0]" />
            </div>
            <div className="rounded-xl bg-[#FEE2E2]/70 border border-[#DC2626]/30 p-2 text-[7.5px] text-[#B91C1C]">
              Destructive restore &amp; delete actions require explicit confirmation.
            </div>
          </>
        )}
      </div>

      {/* Bottom Notice */}
      <div className="bg-white border-t border-[#E2E8F0] px-3 py-2 text-center shrink-0">
        <span className="text-[7px] font-mono uppercase tracking-wider text-[#64748B]">
          Preview slot · Real screenshot pending
        </span>
      </div>
    </div>
  );
}
