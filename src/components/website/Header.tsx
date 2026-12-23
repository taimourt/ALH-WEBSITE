'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  MessageSquare,
  Phone,
  ChevronRight,
  ChevronDown,
  Globe,
  Sparkles,
  MapPin,
  Building,
  Calculator,
  Video,
  BookOpen,
  Info,
  Mail,
  HardHat,
  Layers,
} from 'lucide-react';
import { Button } from './Button';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const whatsappUrl =
    'https://wa.me/923218004186?text=Hello%20Asad%20Land%20Holdings,%20I%20am%20inquiring%20about%20verified%20properties%20or%20construction.';

  const isProjectsActive =
    pathname.startsWith('/societies') ||
    pathname === '/kohistan-enclave' ||
    pathname === '/new-city-phase-2';
  const isConstructionActive =
    pathname.startsWith('/construction') || pathname.startsWith('/floor-plans');
  const isInvestmentActive =
    pathname.startsWith('/investment') || pathname.startsWith('/calculators');
  const isMediaActive =
    pathname.startsWith('/videos') ||
    pathname.startsWith('/blog') ||
    pathname.startsWith('/insights');

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#000000]/95 backdrop-blur-md text-[#FEFEFE] py-3 shadow-xl border-b border-[#222222]'
          : 'bg-[#000000] text-[#FEFEFE] py-4 sm:py-5 border-b border-[#1A1A1A]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center shrink-0 group py-1">
            <img
              src="/images/logo-white.png"
              alt="Asad Land Holdings — Real Estate on Real Rates"
              className="h-9 sm:h-10 xl:h-11 w-auto object-contain transition-transform duration-200 group-hover:scale-102"
            />
          </Link>

          {/* Streamlined Desktop Navigation (6 Core Links + Overseas Pill) */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6 font-mono text-[11px] xl:text-[12px] uppercase tracking-[0.14em]">
            {/* 1. Projects Dropdown */}
            <div className="relative group py-1">
              <Link
                href="/societies"
                className={`flex items-center gap-1 py-1 px-1 relative whitespace-nowrap transition-colors ${
                  isProjectsActive ? 'text-[#FEFEFE] font-bold' : 'text-[#D4D4D4] hover:text-[#FEFEFE]'
                }`}
              >
                <span>Projects</span>
                <ChevronDown className="w-3 h-3 text-[#888888] group-hover:rotate-180 transition-transform duration-200" />
                {isProjectsActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FEFEFE] rounded-full" />
                )}
              </Link>

              <div className="absolute top-full left-0 mt-2 w-72 bg-[#0B0F19] border border-[#2A2A2A] rounded-lg shadow-2xl p-2.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 pointer-events-none group-hover:pointer-events-auto">
                <Link
                  href="/kohistan-enclave"
                  className="flex items-center justify-between px-3 py-2.5 rounded bg-amber-500/15 border border-amber-500/40 text-amber-400 hover:bg-amber-500 hover:text-black transition-colors mb-2"
                >
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider">Kohistan Enclave</div>
                    <div className="text-[10px] text-slate-300 font-sans normal-case tracking-normal">
                      Flagship Portal &amp; 2026 Rate Sheet
                    </div>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>

                <Link
                  href="/new-city-phase-2"
                  className="flex items-center justify-between px-3 py-2.5 rounded bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500 hover:text-black transition-colors mb-2"
                >
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider">New City Phase 2</div>
                    <div className="text-[10px] text-slate-300 font-sans normal-case tracking-normal">
                      M-1 Corridor Portal &amp; Blocks
                    </div>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>

                <div className="border-t border-[#1F1F1F] my-1.5" />

                <Link
                  href="/societies/multi-gardens-b17-islamabad"
                  className="flex items-center justify-between px-3 py-1.5 text-[10px] text-[#CCCCCC] hover:text-white hover:bg-white/5 rounded"
                >
                  <span>Multi Gardens B-17</span>
                </Link>
                <Link
                  href="/societies/faisal-hills-taxila"
                  className="flex items-center justify-between px-3 py-1.5 text-[10px] text-[#CCCCCC] hover:text-white hover:bg-white/5 rounded"
                >
                  <span>Faisal Hills Taxila</span>
                </Link>
                <Link
                  href="/societies/map-explorer"
                  className="flex items-center justify-between px-3 py-2 text-[11px] text-[#E0E0E0] hover:text-white hover:bg-white/10 rounded mt-1"
                >
                  <span>Interactive Map Explorer</span>
                  <ChevronRight className="w-3 h-3 text-[#666666]" />
                </Link>
                <Link
                  href="/societies"
                  className="flex items-center justify-between px-3 py-2 text-[11px] text-[#E0E0E0] hover:text-white hover:bg-white/10 rounded"
                >
                  <span>All Marketed Projects</span>
                  <ChevronRight className="w-3 h-3 text-[#666666]" />
                </Link>
              </div>
            </div>

            {/* 2. Properties */}
            <Link
              href="/properties"
              className={`py-1 px-1 relative whitespace-nowrap transition-colors ${
                pathname.startsWith('/properties')
                  ? 'text-[#FEFEFE] font-bold'
                  : 'text-[#D4D4D4] hover:text-[#FEFEFE]'
              }`}
            >
              <span>Properties</span>
              {pathname.startsWith('/properties') && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FEFEFE] rounded-full" />
              )}
            </Link>

            {/* 3. Construction Dropdown */}
            <div className="relative group py-1">
              <Link
                href="/construction"
                className={`flex items-center gap-1 py-1 px-1 relative whitespace-nowrap transition-colors ${
                  isConstructionActive
                    ? 'text-amber-400 font-bold'
                    : 'text-[#D4D4D4] hover:text-amber-400'
                }`}
              >
                <span>Construction</span>
                <ChevronDown className="w-3 h-3 text-[#888888] group-hover:rotate-180 transition-transform duration-200" />
                {isConstructionActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-amber-400 rounded-full" />
                )}
              </Link>

              <div className="absolute top-full left-0 mt-2 w-72 bg-[#0B0F19] border border-[#2A2A2A] rounded-lg shadow-2xl p-2.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 pointer-events-none group-hover:pointer-events-auto">
                <Link
                  href="/construction"
                  className="flex items-center justify-between px-3 py-2.5 rounded bg-amber-500/15 border border-amber-500/40 text-amber-400 hover:bg-amber-500 hover:text-black transition-colors mb-2"
                >
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider">A+ &amp; A++ Packages</div>
                    <div className="text-[10px] text-slate-300 font-sans normal-case tracking-normal">
                      PKR 3,100 &amp; 4,500 / sq. ft. + Turnkey
                    </div>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>

                <Link
                  href="/construction#boq-builder"
                  className="flex items-center justify-between px-3 py-2 text-[11px] text-[#E0E0E0] hover:text-white hover:bg-white/10 rounded"
                >
                  <span>Interactive BOQ Builder</span>
                  <ChevronRight className="w-3 h-3 text-[#666666]" />
                </Link>
                <Link
                  href="/floor-plans"
                  className="flex items-center justify-between px-3 py-2 text-[11px] text-[#E0E0E0] hover:text-white hover:bg-white/10 rounded"
                >
                  <span>2D / 3D Floor Plans Catalog</span>
                  <ChevronRight className="w-3 h-3 text-[#666666]" />
                </Link>
                <Link
                  href="/construction#plot-say-ghar-tak"
                  className="flex items-center justify-between px-3 py-2 text-[11px] text-[#E0E0E0] hover:text-white hover:bg-white/10 rounded"
                >
                  <span>Plot Say Ghar Tak Series</span>
                  <ChevronRight className="w-3 h-3 text-[#666666]" />
                </Link>
              </div>
            </div>

            {/* 4. Investment Dropdown */}
            <div className="relative group py-1">
              <Link
                href="/investment"
                className={`flex items-center gap-1 py-1 px-1 relative whitespace-nowrap transition-colors ${
                  isInvestmentActive
                    ? 'text-[#FEFEFE] font-bold'
                    : 'text-[#D4D4D4] hover:text-[#FEFEFE]'
                }`}
              >
                <span>Investment</span>
                <ChevronDown className="w-3 h-3 text-[#888888] group-hover:rotate-180 transition-transform duration-200" />
                {isInvestmentActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FEFEFE] rounded-full" />
                )}
              </Link>

              <div className="absolute top-full left-0 mt-2 w-60 bg-[#0B0F19] border border-[#2A2A2A] rounded-lg shadow-2xl p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 pointer-events-none group-hover:pointer-events-auto">
                <Link
                  href="/investment/rate-index"
                  className="flex items-center justify-between px-3 py-2 text-[11px] text-[#E0E0E0] hover:text-white hover:bg-white/10 rounded"
                >
                  <span>Real Rate Index</span>
                  <ChevronRight className="w-3 h-3 text-[#666666]" />
                </Link>
                <Link
                  href="/investment"
                  className="flex items-center justify-between px-3 py-2 text-[11px] text-[#E0E0E0] hover:text-white hover:bg-white/10 rounded"
                >
                  <span>Market Reports</span>
                  <ChevronRight className="w-3 h-3 text-[#666666]" />
                </Link>
                <Link
                  href="/calculators"
                  className="flex items-center justify-between px-3 py-2 text-[11px] text-[#E0E0E0] hover:text-white hover:bg-white/10 rounded"
                >
                  <span>ROI &amp; Tax Calculators</span>
                  <ChevronRight className="w-3 h-3 text-[#666666]" />
                </Link>
              </div>
            </div>

            {/* 5. Media Dropdown */}
            <div className="relative group py-1">
              <Link
                href="/videos"
                className={`flex items-center gap-1 py-1 px-1 relative whitespace-nowrap transition-colors ${
                  isMediaActive
                    ? 'text-[#FEFEFE] font-bold'
                    : 'text-[#D4D4D4] hover:text-[#FEFEFE]'
                }`}
              >
                <span>Media</span>
                <ChevronDown className="w-3 h-3 text-[#888888] group-hover:rotate-180 transition-transform duration-200" />
                {isMediaActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FEFEFE] rounded-full" />
                )}
              </Link>

              <div className="absolute top-full left-0 mt-2 w-56 bg-[#0B0F19] border border-[#2A2A2A] rounded-lg shadow-2xl p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 pointer-events-none group-hover:pointer-events-auto">
                <Link
                  href="/videos"
                  className="flex items-center justify-between px-3 py-2 text-[11px] text-[#E0E0E0] hover:text-white hover:bg-white/10 rounded"
                >
                  <span>Site Tours &amp; Shorts</span>
                  <ChevronRight className="w-3 h-3 text-[#666666]" />
                </Link>
                <Link
                  href="/blog"
                  className="flex items-center justify-between px-3 py-2 text-[11px] text-[#E0E0E0] hover:text-white hover:bg-white/10 rounded"
                >
                  <span>News &amp; Blog</span>
                  <ChevronRight className="w-3 h-3 text-[#666666]" />
                </Link>
                <Link
                  href="/insights"
                  className="flex items-center justify-between px-3 py-2 text-[11px] text-[#E0E0E0] hover:text-white hover:bg-white/10 rounded"
                >
                  <span>Market Insights</span>
                  <ChevronRight className="w-3 h-3 text-[#666666]" />
                </Link>
              </div>
            </div>

            {/* 6. About */}
            <Link
              href="/about"
              className={`py-1 px-1 relative whitespace-nowrap transition-colors ${
                pathname === '/about' ? 'text-[#FEFEFE] font-bold' : 'text-[#D4D4D4] hover:text-[#FEFEFE]'
              }`}
            >
              <span>About</span>
              {pathname === '/about' && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FEFEFE] rounded-full" />
              )}
            </Link>

            {/* Overseas Pill */}
            <Link
              href="/overseas"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] xl:text-[11px] font-bold uppercase tracking-wider rounded border transition-all whitespace-nowrap ${
                pathname === '/overseas'
                  ? 'bg-white text-[#000000] border-white font-black'
                  : 'bg-white/10 text-white border-white/20 hover:bg-white hover:text-[#000000]'
              }`}
            >
              <span>Overseas</span>
            </Link>
          </nav>

          {/* Right Action Group */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-[#FEFEFE] border border-[#333333] hover:border-[#666666] hover:bg-[#1A1A1A] transition-colors"
              title="Connect on WhatsApp"
            >
              <MessageSquare className="w-4 h-4 text-emerald-400" />
            </a>

            <Button
              href="/contact"
              variant="secondary"
              size="sm"
              className="text-[11px] px-3.5 py-2 font-mono uppercase tracking-wider whitespace-nowrap"
            >
              BOOK CONSULTATION
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="/construction"
              className="px-2 py-1 text-[10px] font-mono font-bold uppercase bg-amber-400/15 text-amber-400 border border-amber-400/30"
            >
              Build
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 border border-[#333333] text-[#FEFEFE] hover:bg-[#1A1A1A] transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0A0A0A] border-b border-[#222222] px-6 py-6 font-mono text-xs shadow-2xl max-h-[82vh] overflow-y-auto">
          <div className="space-y-5 mb-6">
            {/* Marketing */}
            <div>
              <span className="text-[10px] text-[#CCCCCC] uppercase tracking-[0.2em] block mb-2 font-bold">
                Real Estate Marketing
              </span>
              <div className="divide-y divide-[#1A1A1A]">
                <Link href="/societies" className="flex items-center justify-between py-2.5 text-[#E0E0E0]">
                  <span className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5" /> All Marketed Projects</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#888888]" />
                </Link>
                <div className="py-2 pl-4 space-y-1.5">
                  <Link
                    href="/kohistan-enclave"
                    className="flex items-center justify-between py-2 px-3 bg-amber-500/10 border border-amber-500/30 rounded text-amber-400 font-bold"
                  >
                    <span>Kohistan Enclave</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/new-city-phase-2"
                    className="flex items-center justify-between py-2 px-3 bg-emerald-500/10 border border-emerald-500/30 rounded text-emerald-400 font-bold"
                  >
                    <span>New City Phase 2</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <Link href="/properties" className="flex items-center justify-between py-2.5 text-[#E0E0E0]">
                  <span className="flex items-center gap-2"><Building className="w-3.5 h-3.5" /> Verified Properties</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#888888]" />
                </Link>
                <Link href="/overseas" className="flex items-center justify-between py-2.5 text-amber-400 font-bold">
                  <span className="flex items-center gap-2"><Globe className="w-3.5 h-3.5" /> Overseas Pakistani Desk</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Construction Division */}
            <div>
              <span className="text-[10px] text-amber-400 uppercase tracking-[0.2em] block mb-2 font-bold">
                Construction Division
              </span>
              <div className="divide-y divide-[#1A1A1A]">
                <Link href="/construction" className="flex items-center justify-between py-2.5 text-[#E0E0E0] font-bold">
                  <span className="flex items-center gap-2"><HardHat className="w-3.5 h-3.5 text-amber-400" /> A+ &amp; A++ Packages</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#888888]" />
                </Link>
                <Link href="/floor-plans" className="flex items-center justify-between py-2.5 text-[#E0E0E0]">
                  <span className="flex items-center gap-2"><Layers className="w-3.5 h-3.5" /> 2D / 3D Floor Plans</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#888888]" />
                </Link>
                <Link href="/construction#boq-builder" className="flex items-center justify-between py-2.5 text-[#E0E0E0]">
                  <span className="flex items-center gap-2"><Calculator className="w-3.5 h-3.5" /> Interactive BOQ Builder</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#888888]" />
                </Link>
              </div>
            </div>

            {/* Intelligence & Company */}
            <div>
              <span className="text-[10px] text-[#CCCCCC] uppercase tracking-[0.2em] block mb-2 font-bold">
                Intelligence, Media &amp; Company
              </span>
              <div className="divide-y divide-[#1A1A1A]">
                <Link href="/investment" className="flex items-center justify-between py-2.5 text-[#E0E0E0]">
                  <span className="flex items-center gap-2"><Sparkles className="w-3.5 h-3.5" /> Investment &amp; Rate Index</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#888888]" />
                </Link>
                <Link href="/calculators" className="flex items-center justify-between py-2.5 text-[#E0E0E0]">
                  <span className="flex items-center gap-2"><Calculator className="w-3.5 h-3.5" /> ROI &amp; Tax Calculators</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#888888]" />
                </Link>
                <Link href="/videos" className="flex items-center justify-between py-2.5 text-[#E0E0E0]">
                  <span className="flex items-center gap-2"><Video className="w-3.5 h-3.5" /> Site Tours &amp; Shorts</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#888888]" />
                </Link>
                <Link href="/blog" className="flex items-center justify-between py-2.5 text-[#E0E0E0]">
                  <span className="flex items-center gap-2"><BookOpen className="w-3.5 h-3.5" /> News &amp; Blog</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#888888]" />
                </Link>
                <Link href="/about" className="flex items-center justify-between py-2.5 text-[#E0E0E0]">
                  <span className="flex items-center gap-2"><Info className="w-3.5 h-3.5" /> About ALH</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#888888]" />
                </Link>
                <Link href="/contact" className="flex items-center justify-between py-2.5 text-[#E0E0E0]">
                  <span className="flex items-center gap-2"><Mail className="w-3.5 h-3.5" /> Contact Office</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#888888]" />
                </Link>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 pt-2 border-t border-[#222222]">
            <Button href="/contact" variant="primary" size="md" className="w-full text-center justify-center font-bold">
              BOOK CONSULTATION
            </Button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition-colors"
            >
              <MessageSquare className="w-4 h-4 fill-white" /> WhatsApp Advisory
            </a>
            <a
              href="tel:+923218004186"
              className="flex items-center justify-center gap-2 py-2.5 border border-[#333333] text-[#FEFEFE] text-xs uppercase tracking-wider hover:bg-[#1A1A1A] transition-colors"
            >
              <Phone className="w-4 h-4" /> Call Direct Hotline
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
