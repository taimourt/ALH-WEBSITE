'use client';

import React from 'react';
import Link from 'next/link';
import { SectionHeading } from '@/components/website/SectionHeading';
import { SocietyCard } from '@/components/website/SocietyCard';
import { Breadcrumbs } from '@/components/website/Breadcrumbs';
import { SocietyMapExplorer } from '@/components/website/SocietyMapExplorer';
import { SOCIETIES_DATA } from '@/lib/website-data';
import { Compass, Layers, ArrowRight, ShieldCheck, TrendingUp, Zap } from 'lucide-react';

export default function SocietiesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Societies Directory' }]} />

      <SectionHeading
        eyebrow="Geographic Footprint"
        title="Covered Societies & Townships"
        subtitle="Detailed analysis of regulatory approvals (RDA/CDA), development velocity, plot price ranges, and annual yields in Wah Cantt, Taxila, and Islamabad."
      />

      {/* ------------------------------------------------------------------ */}
      {/* FEATURED: INTERACTIVE SECTOR MAP EXPLORER BANNER & ENGINE          */}
      {/* ------------------------------------------------------------------ */}
      <div className="mb-16">
        <div className="p-6 sm:p-8 bg-[#0A0A0A] text-[#FEFEFE] border border-[#262626] mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-[#F59E0B]">
                <Compass className="w-3.5 h-3.5" />
                <span>Feature 4 • Architectural Vector Engine</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black font-mono tracking-tight uppercase">
                Interactive Society Master Plan & Sector Explorer
              </h3>
              <p className="text-xs sm:text-sm text-[#AAAAAA] font-sans max-w-2xl leading-relaxed">
                Move beyond static images. Inspect actual rate-per-marla heatmaps, 100% on-ground physical possession percentages, underground utilities checklists, and landmark distance rings for Kohistan Enclave, New City Phase 2, and Multi Gardens B-17.
              </p>
            </div>

            <Link
              href="/societies/map-explorer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#FEFEFE] text-[#0A0A0A] hover:bg-[#F59E0B] font-mono text-xs uppercase font-bold tracking-wider transition-colors shrink-0"
            >
              <span>Launch Fullscreen Explorer</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Embedded Interactive Map Explorer */}
        <SocietyMapExplorer />
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* FEATURED SPOTLIGHTS: DEDICATED WAH CANTT PORTALS                   */}
      {/* ------------------------------------------------------------------ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
        <div className="p-6 sm:p-8 bg-gradient-to-br from-[#0B0F19] to-slate-900 text-white rounded-lg border border-amber-500/50 shadow-xl flex flex-col justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              <span>Wah Cantt Benchmark • Dedicated Portal</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black font-mono tracking-tight uppercase text-white">
              Kohistan Enclave — Official Portal & 2026 Rate Sheet
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
              Block A Executive Mansions, Block B family plots, Overseas Block, 100% underground utilities, and real transacted rate benchmarks with instant lead booking.
            </p>
          </div>

          <div>
            <Link
              href="/kohistan-enclave"
              className="px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-black font-mono text-xs uppercase font-black tracking-wider transition-colors inline-flex items-center gap-2 rounded"
            >
              <span>Explore Kohistan Enclave Portal</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="p-6 sm:p-8 bg-gradient-to-br from-[#0B0F19] to-slate-900 text-white rounded-lg border border-emerald-500/50 shadow-xl flex flex-col justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>M-1 Corridor Mega Township • Dedicated Portal</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black font-mono tracking-tight uppercase text-white">
              New City Phase 2 — Official Portal & 2026 Rate Sheet
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
              Executive & Overseas Blocks, Commercial Arcade 1 & 2, 3-minute M-1 Motorway access, block-by-block guides, and real transacted pricing with instant lead capture.
            </p>
          </div>

          <div>
            <Link
              href="/new-city-phase-2"
              className="px-6 py-3.5 bg-emerald-400 hover:bg-emerald-300 text-black font-mono text-xs uppercase font-black tracking-wider transition-colors inline-flex items-center gap-2 rounded"
            >
              <span>Explore New City Phase 2 Portal</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* SOCIETIES DIRECTORY LIST                                           */}
      {/* ------------------------------------------------------------------ */}
      <div className="pt-8 border-t border-[#E5E5E5]">
        <h3 className="text-sm font-bold uppercase text-[#000000] font-mono mb-6 flex items-center gap-2">
          <Layers className="w-4 h-4 text-[#000000]" /> All Approved Societies & Detailed Reports
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {SOCIETIES_DATA.map((society) => (
            <SocietyCard key={society.id} society={society} />
          ))}
        </div>
      </div>
    </div>
  );
}

