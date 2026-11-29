'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight, TrendingUp, Play } from 'lucide-react';
import {
  ManufacturingIndustryIcon,
  FinanceIndustryIcon,
  HealthcareIndustryIcon,
  LogisticsIndustryIcon,
  RetailIndustryIcon,
  PowerBiLogo,
  SqlServerLogo,
  ExcelLogo,
  TableauLogo,
  PythonLogo,
  SnowflakeLogo,
  TallyLogo,
  SapLogo,
  PostgreSqlLogo,
} from '@/components/shared/BrandLogos';

interface CarouselItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  icon: React.ReactNode;
  iconBg: string;
  tools: { name: string; logo: React.ReactNode }[];
  kpis: { label: string; value: string; change: string }[];
  impact: string;
  link: string;
  tag: string;
}

const carouselItems: CarouselItem[] = [
  {
    id: 'manufacturing',
    title: 'Manufacturing & Industrial',
    subtitle: 'Plant Floor OEE & Real-Time Scrap Control',
    image: '/industries/manufacturing.jpg',
    imageAlt: 'Automated manufacturing plant floor with live OEE and machine utilization analytics dashboard',
    icon: <ManufacturingIndustryIcon className="w-6 h-6" />,
    iconBg: 'bg-[#FFF7ED] border-[#FFEDD5]',
    tools: [
      { name: 'Power BI', logo: <PowerBiLogo className="w-4 h-4" /> },
      { name: 'SAP ERP', logo: <SapLogo className="w-4 h-4" /> },
    ],
    kpis: [
      { label: 'Plant OEE', value: '86.4%', change: '+12% Target Met' },
      { label: 'Scrap Rate', value: '1.6%', change: '-14% Reduced' },
      { label: 'Shift MIS Delay', value: '0 Mins', change: 'Auto WhatsApp' },
    ],
    impact: '₹28 Lakhs saved annually by eliminating manual shift compilation & tooling wear blindspots.',
    link: '/industries/manufacturing',
    tag: 'Automotive & Industrial',
  },
  {
    id: 'finance',
    title: 'Finance & Banking / NBFC',
    subtitle: 'Automated 10,000+ Multi-Bank Loan Reconciliation',
    image: '/industries/finance.jpg',
    imageAlt: 'Executive financial control desk displaying live cash-flow curves and reconciliation matrix analytics',
    icon: <FinanceIndustryIcon className="w-6 h-6" />,
    iconBg: 'bg-[#F0FDF4] border-[#DCFCE7]',
    tools: [
      { name: 'Tally Prime', logo: <TallyLogo className="w-4 h-4" /> },
      { name: 'SQL Server', logo: <SqlServerLogo className="w-4 h-4" /> },
    ],
    kpis: [
      { label: 'Auto-Matched', value: '98.5%', change: 'Zero human touch' },
      { label: 'Month Closing', value: '36 Hrs', change: 'Down from 12 days' },
      { label: 'Debtor DSO', value: '41 Days', change: '-11 Days faster' },
    ],
    impact: 'Automated daily net banking ingestion and fuzzy voucher matching directly in Tally Prime.',
    link: '/industries/finance',
    tag: 'Financial Services',
  },
  {
    id: 'healthcare',
    title: 'Healthcare & Hospital Chains',
    subtitle: 'Bed Occupancy & TPA Insurance Claim Velocity',
    image: '/industries/healthcare.jpg',
    imageAlt: 'Clinical hospital command center screen showing live bed occupancy, patient flow, and claim settlement analytics',
    icon: <HealthcareIndustryIcon className="w-6 h-6" />,
    iconBg: 'bg-[#FFF1F2] border-[#FFE4E6]',
    tools: [
      { name: 'Tableau', logo: <TableauLogo className="w-4 h-4" /> },
      { name: 'PostgreSQL', logo: <PostgreSqlLogo className="w-4 h-4" /> },
    ],
    kpis: [
      { label: 'Bed Occupancy', value: '84.2%', change: 'Live hourly track' },
      { label: 'TPA Settlement', value: '< 14 Days', change: '22% Faster cash' },
      { label: 'Discharge Delay', value: '-50 Mins', change: 'Optimized flow' },
    ],
    impact: 'Consolidated legacy HIS billing & pharmacy stocks into real-time Medical Director command centers.',
    link: '/industries/healthcare',
    tag: 'Clinical Networks',
  },
  {
    id: 'logistics',
    title: 'Logistics & Supply Chain',
    subtitle: 'Fleet Turnaround Time & FASTag Fuel Audit',
    image: '/industries/logistics.jpg',
    imageAlt: 'Freight dispatch command center overlooking loading dock with live GPS telemetry and fleet utilization dashboards',
    icon: <LogisticsIndustryIcon className="w-6 h-6" />,
    iconBg: 'bg-[#F0F9FF] border-[#BAE6FD]',
    tools: [
      { name: 'Python', logo: <PythonLogo className="w-4 h-4" /> },
      { name: 'Snowflake', logo: <SnowflakeLogo className="w-4 h-4" /> },
    ],
    kpis: [
      { label: 'Cost Recovered', value: '₹32 Lakhs', change: 'Diesel leakage closed' },
      { label: 'OTIF Delivery', value: '96.2%', change: 'On-time guarantee' },
      { label: 'Trip Invoicing', value: '72 Hrs', change: 'Cut from 45 days' },
    ],
    impact: 'Correlated truck GPS telematics with FASTag toll stamps and fuel API feeds for 220+ vehicles.',
    link: '/industries/logistics',
    tag: 'Freight & Fleet',
  },
  {
    id: 'retail',
    title: 'Retail & Multi-Store Commerce',
    subtitle: '35-Store Inventory Aging & Store Sales MIS',
    image: '/industries/retail.jpg',
    imageAlt: 'Omnichannel retail studio displaying live store sales, inventory turnover, and margin analytics dashboards',
    icon: <RetailIndustryIcon className="w-6 h-6" />,
    iconBg: 'bg-[#FAF5FF] border-[#F3E8FF]',
    tools: [
      { name: 'Microsoft Excel', logo: <ExcelLogo className="w-4 h-4" /> },
      { name: 'SQL Server', logo: <SqlServerLogo className="w-4 h-4" /> },
    ],
    kpis: [
      { label: 'Dead Stock Drop', value: '-28%', change: 'Inter-store sync' },
      { label: 'Full Sell-Thru', value: '+16%', change: 'Full price margin' },
      { label: 'Working Capital', value: '₹44 Lakhs', change: 'Unlocked in 6 mos' },
    ],
    impact: 'Centralized 35 POS software databases into a nightly SQL warehouse with automatic replenishment alerts.',
    link: '/industries/retail',
    tag: 'Retail Chains',
  },
];

export default function Interactive3DCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-switch slides every 4 seconds when auto-play is active
  useEffect(() => {
    if (!isAutoPlay || isHovered) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === carouselItems.length - 1 ? 0 : prev + 1));
    }, 4000);

    return () => clearInterval(timer);
  }, [isAutoPlay, isHovered]);

  const handleMenuClick = (idx: number) => {
    // Turn off auto switch as soon as user clicks any menu item
    setIsAutoPlay(false);
    setCurrentIndex(idx);
  };

  const prevSlide = () => {
    setIsAutoPlay(false);
    setCurrentIndex((prev) => (prev === 0 ? carouselItems.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setIsAutoPlay(false);
    setCurrentIndex((prev) => (prev === carouselItems.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-24 lg:py-32 bg-[#F9FAFB] text-[#101828] border-b border-[#EAECF0] relative overflow-hidden">
      {/* Background Subtle Gradient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-[#0284C7]/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl" data-aos="fade-up">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#101828] font-display">
              Explore Live Intelligence by Industry
            </h2>
            <p className="text-base text-[#475467] mt-3 leading-relaxed font-body">
              Swipe or toggle through our pre-engineered dashboard architectures and real quantified benchmarks across 5 key sectors.
            </p>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center gap-3 shrink-0" data-aos="fade-left">
            <button
              type="button"
              onClick={() => setIsAutoPlay((prev) => !prev)}
              aria-label={isAutoPlay ? 'Pause auto-switch' : 'Resume auto-switch'}
              className={`px-3 py-2 rounded-xl text-xs font-mono font-semibold flex items-center gap-2 border transition-all ${isAutoPlay
                  ? 'bg-[#F0F9FF] border-[#BAE6FD] text-[#0284C7]'
                  : 'bg-white border-[#D0D5DD] text-[#667085] hover:text-[#101828]'
                }`}
            >
              {isAutoPlay ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-[#02B8FD] animate-ping" />
                  <span>Auto-Switch ON</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current text-[#0284C7]" />
                  <span>Resume Auto</span>
                </>
              )}
            </button>
            <button
              onClick={prevSlide}
              aria-label="Previous industry slide"
              className="w-12 h-12 rounded-xl bg-white border border-[#D0D5DD] hover:border-[#0284C7] text-[#344054] hover:text-[#0284C7] shadow-xs flex items-center justify-center transition-all active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next industry slide"
              className="w-12 h-12 rounded-xl bg-white border border-[#D0D5DD] hover:border-[#0284C7] text-[#344054] hover:text-[#0284C7] shadow-xs flex items-center justify-center transition-all active:scale-95 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 3D Perspective Carousel Stage */}
        <div className="relative perspective-1200 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

            {/* Active Card (Large Centerpiece with 3D Depth) */}
            <div className="lg:col-span-8" data-aos="zoom-in-up" data-aos-duration="700">
              <AnimatePresence mode="wait">
                {(() => {
                  const current = carouselItems[currentIndex];
                  return (
                    <motion.div
                      key={current.id}
                      initial={{ opacity: 0, rotateY: 15, scale: 0.95 }}
                      animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                      exit={{ opacity: 0, rotateY: -15, scale: 0.95 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      onMouseEnter={() => setIsHovered(true)}
                      onMouseLeave={() => setIsHovered(false)}
                      className="rounded-3xl bg-white border border-[#BAE6FD] p-5 sm:p-6 lg:p-7 shadow-xl relative overflow-hidden"
                    >
                      {/* Industry Hero Visual Container with Overlaid Sector Content */}
                      <div className="relative rounded-2xl overflow-hidden border border-[#BAE6FD] bg-[#06131F] mb-5 shadow-xs">
                        <Image
                          src={current.image}
                          alt={current.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 66vw"
                          className="object-cover object-center"
                          priority={currentIndex === 0}
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-r from-[#06131F]/95 via-[#06131F]/85 to-[#06131F]/55 pointer-events-none"
                        />

                        <div className="relative z-10 p-5 sm:p-7 space-y-4">
                          {/* Top Bar with Icon, Tag & Title */}
                          <div className="flex items-center gap-3.5 pb-4 border-b border-white/15">
                            <div className="w-11 h-11 rounded-2xl bg-white border border-white/30 flex items-center justify-center shadow-xs shrink-0">
                              {current.icon}
                            </div>
                            <div>
                              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#A5F3FC] block">
                                {current.tag}
                              </span>
                              <h3 className="text-xl sm:text-2xl font-bold font-display text-white leading-tight">
                                {current.title}
                              </h3>
                            </div>
                          </div>

                          {/* Subtitle, Impact & Architecture Tools */}
                          <div className="space-y-3 max-w-2xl">
                            <h4 className="text-base sm:text-lg font-bold text-white font-display leading-snug">
                              {current.subtitle}
                            </h4>
                            <p className="text-xs sm:text-sm text-white/85 leading-relaxed font-body">
                              {current.impact}
                            </p>

                            {/* Real-Color Integrated Tech Tools */}
                            <div className="flex flex-wrap items-center gap-2 pt-1">
                              <span className="text-[11px] font-mono font-semibold text-[#A5F3FC] uppercase tracking-wider mr-1">
                                Architecture Powered By:
                              </span>
                              {current.tools.map((tool, tIdx) => (
                                <span
                                  key={tIdx}
                                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/95 border border-white/30 text-xs font-semibold text-[#101828] shadow-2xs"
                                >
                                  {tool.logo}
                                  <span>{tool.name}</span>
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Quantified Metrics Grid (Below Image) */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pb-5">
                        {current.kpis.map((kpi, idx) => (
                          <div
                            key={idx}
                            className="p-4 rounded-2xl bg-[#F9FAFB] border border-[#BAE6FD] space-y-1"
                          >
                            <span className="text-xs text-[#667085] font-body block">{kpi.label}</span>
                            <div className="text-2xl font-bold font-display text-[#101828] tracking-tight">
                              {kpi.value}
                            </div>
                            <span className="text-[11px] font-semibold text-[#027A48] flex items-center gap-1 font-mono">
                              <TrendingUp className="w-3 h-3" /> {kpi.change}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Action Footer */}
                      <div className="pt-5 border-t border-[#F2F4F7] flex flex-col sm:flex-row items-center justify-between gap-4">
                        <Link
                          href={current.link}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] transition-colors"
                        >
                          <span>Explore Full {current.title.split('&')[0]} Architecture</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>

                        <Link
                          href="/contact"
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-semibold shadow-xs transition-all"
                        >
                          <span>Request Demo Walkthrough</span>
                        </Link>
                      </div>
                    </motion.div>
                  );
                })()}
              </AnimatePresence>
            </div>

            {/* Right Column: Carousel Selector Nav List */}
            <div className="lg:col-span-4 space-y-3" data-aos="fade-left" data-aos-delay="150">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#667085] block mb-2">
                All Available Architectures ({carouselItems.length}):
              </span>

              {carouselItems.map((item, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleMenuClick(idx)}
                    className={`group w-full text-left p-3.5 rounded-2xl transition-all flex items-center justify-between gap-3 border relative overflow-hidden cursor-pointer ${isActive
                        ? 'bg-white border-[#0284C7] shadow-md scale-102 ring-2 ring-[#0284C7]/15'
                        : 'bg-white/60 hover:bg-white border-[#BAE6FD] hover:border-[#0284C7] text-[#475467]'
                      }`}
                  >
                    {/* Active Auto-Switch Progress Line */}
                    {isActive && isAutoPlay && (
                      <motion.div
                        key={currentIndex}
                        initial={{ width: '0%' }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 4, ease: 'linear' }}
                        className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#0284C7] to-[#02B8FD]"
                      />
                    )}

                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`relative w-14 h-11 rounded-xl overflow-hidden shrink-0 border transition-all ${
                          isActive
                            ? 'border-[#0284C7] ring-1 ring-[#0284C7]/25'
                            : 'border-[#EAECF0] group-hover:border-[#BAE6FD]'
                        }`}
                      >
                        <Image
                          src={item.image}
                          alt={item.imageAlt}
                          fill
                          sizes="56px"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="text-sm font-bold text-[#101828] font-display block truncate">
                          {item.title.split('&')[0]}
                        </span>
                        <span className="text-xs text-[#667085] line-clamp-1">
                          {item.subtitle}
                        </span>
                      </div>
                    </div>

                    <ArrowRight className={`w-4 h-4 shrink-0 transition-transform ${isActive ? 'text-[#0284C7] translate-x-1' : 'text-[#D0D5DD]'
                      }`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Carousel Indicator Dots */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {carouselItems.map((_, idx) => (
              <button
                key={idx}
                onClick={() => handleMenuClick(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${idx === currentIndex
                    ? 'w-8 bg-[#0284C7]'
                    : 'w-2.5 bg-[#D0D5DD] hover:bg-[#98A2B3]'
                  }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

