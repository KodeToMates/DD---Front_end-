'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
  MotionValue,
} from 'framer-motion';
import {
  ArrowRight,
  Check,
  Sparkles,
  Layers,
  ShieldCheck,
  Clock,
} from 'lucide-react';
import { servicesData } from '@/data/services';
import { Service } from '@/lib/types';
import { getServiceLogo, getTechToolLogo } from '@/components/shared/BrandLogos';
import { ENTERPRISE_SERVICE_CARD_THEME } from '@/constants/colors';

interface StackedServiceCardProps {
  service: Service;
  idx: number;
  total: number;
  progress: MotionValue<number>;
  shouldReduceMotion: boolean | null;
}

function StackedServiceCard({
  service,
  idx,
  total,
  progress,
  shouldReduceMotion,
}: StackedServiceCardProps) {
  // Dedicated active scroll window for this card's stack transition
  const stepSize = 1 / (total - 1);
  const start = idx * stepSize;
  const end = (idx + 1) * stepSize;

  // Target scale when covered by the incoming card
  const targetScale = idx === total - 1 ? 1 : 1 - (total - 1 - idx) * 0.035;

  // Scale down smoothly ONLY during this card's window, clamped outside
  const scale = useTransform(progress, [start, end], [1, targetScale], {
    clamp: true,
  });

  // Subtle dimming overlay so the card placed under physically feels in the background
  const dimOpacity = useTransform(
    progress,
    [start, end],
    [0, idx === total - 1 ? 0 : 0.18],
    { clamp: true }
  );

  // Stepping top offset centered around the viewport so all cards stay in full view
  const topOffset = `calc(3vh + ${idx * 22}px)`;

  const isFlagship = idx === 0;

  return (
    <div className="h-screen w-full flex items-center justify-center sticky top-0 px-4 sm:px-6 lg:px-8 pointer-events-none">
      <motion.div
        style={{
          transformOrigin: 'top center',
          scale: shouldReduceMotion ? 1 : scale,
          top: topOffset,
          zIndex: 10 + idx,
        }}
        className={`pointer-events-auto will-change-transform relative w-full max-w-6xl rounded-3xl sm:rounded-[36px] p-6 sm:p-9 lg:p-11 border transition-colors overflow-hidden ${ENTERPRISE_SERVICE_CARD_THEME.cardBase} ${isFlagship
          ? ENTERPRISE_SERVICE_CARD_THEME.flagshipBorder
          : ENTERPRISE_SERVICE_CARD_THEME.defaultBorder
          }`}
      >
        {/* Soft shadow overlay when the card is placed under subsequent cards */}
        <motion.div
          style={{ opacity: shouldReduceMotion ? 0 : dimOpacity }}
          className={`pointer-events-none absolute inset-0 rounded-3xl sm:rounded-[36px] z-30 transition-opacity ${ENTERPRISE_SERVICE_CARD_THEME.dimOverlay}`}
        />

        {/* Ambient Radial Corner Glow */}
        <div
          aria-hidden
          className={`pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full ${ENTERPRISE_SERVICE_CARD_THEME.ambientGlow}`}
        />

        {/* Card Header Row: Service Number, Logo, Category & Metric */}
        <div className={`relative z-10 flex flex-wrap items-center justify-between gap-4 pb-6 border-b ${ENTERPRISE_SERVICE_CARD_THEME.headerDivider}`}>
          <div className="flex items-center gap-3.5">
            <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center shadow-xs shrink-0 ${ENTERPRISE_SERVICE_CARD_THEME.iconBox}`}>
              {getServiceLogo(service.slug, 'w-7 h-7')}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className={`font-mono text-xs font-bold uppercase tracking-wider ${ENTERPRISE_SERVICE_CARD_THEME.eyebrow}`}>
                  SERVICE 0{idx + 1} / 0{total}
                </span>
                {isFlagship && (
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[11px] font-mono font-bold ${ENTERPRISE_SERVICE_CARD_THEME.flagshipBadge}`}>
                    <Sparkles className={`w-3 h-3 ${ENTERPRISE_SERVICE_CARD_THEME.flagshipIcon}`} /> FLAGSHIP
                  </span>
                )}
              </div>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold font-display text-white mt-0.5">
                {service.title}
              </h3>
            </div>
          </div>
        </div>

        {/* Main 2-Column Content Grid */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch mt-6">
          {/* Left Column: Narrative, Subhead & Key Deliverables (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between text-left space-y-5">
            <div>
              <h4 className="text-base sm:text-lg font-bold font-display text-white leading-snug">
                {service.heroHeadline}
              </h4>
              <p className="text-xs sm:text-sm text-white/85 font-body mt-2 leading-relaxed">
                {service.heroSubhead || service.shortDescription}
              </p>

              {/* Key Deliverables */}
              <div className="mt-5 space-y-2.5">
                <span className={`text-[11px] font-mono font-bold uppercase tracking-wider block ${ENTERPRISE_SERVICE_CARD_THEME.sectionLabel}`}>
                  Core Architectural Deliverables
                </span>
                {service.deliverables.slice(0, 3).map((del, dIdx) => (
                  <div
                    key={dIdx}
                    className={`flex items-start gap-2.5 p-2.5 rounded-xl border text-xs font-body ${ENTERPRISE_SERVICE_CARD_THEME.deliverableCard}`}
                  >
                    <Check className={`w-4 h-4 shrink-0 mt-0.5 ${ENTERPRISE_SERVICE_CARD_THEME.deliverableCheck}`} />
                    <span className="leading-relaxed">
                      <strong className="text-white font-semibold">{del.title}:</strong>{' '}
                      {del.description}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Actions Row */}
            <div className={`pt-4 flex flex-wrap items-center gap-3.5 border-t ${ENTERPRISE_SERVICE_CARD_THEME.footerDivider}`}>
              <Link
                href={`/services/${service.slug}`}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold shadow-xs hover:shadow-md transition-all group ${ENTERPRISE_SERVICE_CARD_THEME.primaryCta}`}
              >
                <span>View Full Specifications</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className={`inline-flex items-center gap-1.5 px-5 py-3 rounded-xl border text-xs sm:text-sm font-semibold transition-all ${ENTERPRISE_SERVICE_CARD_THEME.secondaryCta}`}
              >
                <span>Request Zero-Cost Discovery</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Technical Blueprint Panel (5 Cols) */}
          <div className={`lg:col-span-5 flex flex-col justify-between p-6 sm:p-7 rounded-2xl border shadow-inner space-y-5 ${ENTERPRISE_SERVICE_CARD_THEME.blueprintPanel}`}>
            {/* Tech Stack Blueprint Chips */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-white/90">
                  Certified Tech Stack
                </span>
                <span className={`text-[11px] font-semibold ${ENTERPRISE_SERVICE_CARD_THEME.blueprintBadge}`}>Production Ready</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {service.techStack.map((tool, tIdx) => (
                  <div
                    key={tIdx}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/95 border border-white/30 text-xs font-semibold text-[#101828] shadow-2xs hover:bg-white transition-colors"
                  >
                    {getTechToolLogo(tool, 'w-3.5 h-3.5')}
                    <span>{tool}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 4-Step Pipeline Flow */}
            {service.pipelineSteps && service.pipelineSteps.length > 0 && (
              <div className={`pt-3 border-t ${ENTERPRISE_SERVICE_CARD_THEME.footerDivider}`}>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-white/90 block mb-2.5">
                  Turnkey Sprint Pipeline
                </span>
                <div className="space-y-2">
                  {service.pipelineSteps.slice(0, 4).map((pipe, pIdx) => (
                    <div key={pIdx} className="flex items-center gap-2.5 text-xs text-white/90">
                      <span className={`w-5 h-5 rounded-full border font-mono font-bold text-[10px] flex items-center justify-center shrink-0 ${ENTERPRISE_SERVICE_CARD_THEME.stepCircle}`}>
                        {pipe.step}
                      </span>
                      <span className="font-semibold text-white truncate">{pipe.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SLA & Security Trust Badges */}
            <div className={`pt-3 border-t flex items-center justify-between text-xs text-white/85 ${ENTERPRISE_SERVICE_CARD_THEME.footerDivider}`}>
              <span className={`flex items-center gap-1 font-medium ${ENTERPRISE_SERVICE_CARD_THEME.trustPositive}`}>
                <ShieldCheck className={`w-3.5 h-3.5 ${ENTERPRISE_SERVICE_CARD_THEME.trustPositive}`} /> 100% NDA Protected
              </span>
              <span className="flex items-center gap-1 font-medium text-white/90">
                <Clock className={`w-3.5 h-3.5 ${ENTERPRISE_SERVICE_CARD_THEME.trustClockIcon}`} /> &lt;21 Days Deployment
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function ServicesMatrix() {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  // Track the continuous scroll across the entire stacking deck
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Physics-based spring smoothing: transforms mouse wheel ticks into liquid momentum
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.15,
    restDelta: 0.0001,
  });

  const total = servicesData.length;

  return (
    <section className="relative w-full pt-20 sm:pt-28 pb-24 bg-[#F9FAFB] text-[#101828] border-b border-[#EAECF0] overflow-x-clip">
      {/* Soft Ambient Background Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[1100px] h-[750px] bg-[radial-gradient(ellipse_at_center,rgba(2,132,199,0.06)_0%,transparent_70%)] blur-3xl -z-10"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Sticky Deck Indicator */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 sm:pb-16 text-left border-b border-[#EAECF0]">
          <div className="max-w-2xl">

            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#101828] font-display">
              Enterprise Data Engineering & Intelligent Automation
            </h2>
            <p className="text-base text-[#475467] mt-3 leading-relaxed font-body">
              From raw ERP databases to automated executive WhatsApp scorecards, explore our specialized services designed to scale your operational velocity.
            </p>
          </div>

          {/* Right Deck Progress & All Services Link */}
          <div className="flex flex-col items-start md:items-end gap-3 shrink-0 select-none">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-body font-semibold text-[#0284C7] hover:text-[#0369A1] transition-colors"
            >
              <span>Compare All Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#344054] uppercase tracking-wider">
              <Layers className="w-4 h-4 text-[#0284C7]" />
              <span>01 to 0{total} Core Services Deck</span>
            </div>

            {/* Smooth Dynamic Progress Bar */}
            <div className="w-44 h-1.5 bg-[#EAECF0] rounded-full overflow-hidden">
              <motion.div
                style={{
                  scaleX: smoothProgress,
                  transformOrigin: '0%',
                }}
                className="h-full bg-gradient-to-r from-[#38BDF8] to-[#0284C7] rounded-full"
              />
            </div>
          </div>
        </div>

        {/* ===================================================================
            FULL-WIDTH STACKED CARDS CONTAINER
            Each card has h-screen, pinning at sticky top-0.
            As you scroll down, preceding cards scale down and dim smoothly.
           =================================================================== */}
        <div ref={containerRef} className="relative w-full">
          {servicesData.map((service, index) => (
            <StackedServiceCard
              key={service.id}
              service={service}
              idx={index}
              total={total}
              progress={smoothProgress}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
