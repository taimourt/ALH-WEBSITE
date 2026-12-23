import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { EditorialHeading } from '@/components/website/EditorialHeading';
import { SectionHeading } from '@/components/website/SectionHeading';
import { FlowLines } from '@/components/website/FlowLines';
import { ArchitecturalLine } from '@/components/website/ArchitecturalLine';
import { Button, OutlineButton } from '@/components/website/Button';
import { PropertyCard } from '@/components/website/PropertyCard';
import { StatBlock } from '@/components/website/StatBlock';
import { SignatureAccent } from '@/components/website/SignatureAccent';
import { HeroQuickLeadForm } from '@/components/website/HeroQuickLeadForm';
import { RealRateTicker } from '@/components/website/RealRateTicker';
import { HistoricalRateChart } from '@/components/website/HistoricalRateChart';
import { MediaShowcaseSection } from '@/components/website/MediaShowcaseSection';
import { PROPERTIES_DATA, SOCIETIES_DATA } from '@/lib/website-data';
import { generateOrganizationSchema } from '@/lib/seo';
import {
  Compass,
  HardHat,
  ArrowRight,
  Globe,
  CheckCircle2,
  MessageSquare,
  Calculator,
  Layers,
  ShieldCheck,
  Building2,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Asad Land Holdings — Real Estate Marketing & Construction | Wah Cantt & Islamabad',
  description:
    'Premier real estate marketing company and turnkey construction division serving Kohistan Enclave, New City Phase 2, Multi Gardens B-17, and Faisal Hills. Real rates, verified titles, and A+/A++ grey structure execution.',
  openGraph: {
    title: 'Asad Land Holdings — Real Estate Marketing & Construction',
    description:
      'Authorized project marketing, verified plot inventory, and turnkey house construction across Wah Cantt, Taxila, and Islamabad Zone-2.',
    url: 'https://asadlandholdings.com',
    siteName: 'Asad Land Holdings',
  },
};

const FLAGSHIP_PROJECTS = SOCIETIES_DATA.slice(0, 4).map((soc) => {
  if (soc.slug === 'kohistan-enclave-wah') {
    return {
      ...soc,
      href: '/kohistan-enclave',
      badge: 'Flagship • Possession Ready',
      badgeTone: 'bg-amber-400 text-black',
    };
  }
  if (soc.slug === 'new-city-phase-2-wah') {
    return {
      ...soc,
      href: '/new-city-phase-2',
      badge: 'Active Sales • M-1 Access',
      badgeTone: 'bg-emerald-400 text-black',
    };
  }
  if (soc.slug === 'multi-gardens-b17-islamabad') {
    return {
      ...soc,
      href: `/societies/${soc.slug}`,
      badge: 'CDA Zone-2 • High Demand',
      badgeTone: 'bg-white text-black',
    };
  }
  return {
    ...soc,
    href: `/societies/${soc.slug}`,
    badge: 'High Growth • GT Road',
    badgeTone: 'bg-white text-black',
  };
});

export default function HomePage() {
  const orgSchema = generateOrganizationSchema();
  const featuredProperties = PROPERTIES_DATA.filter((p) => p.isFeatured).slice(0, 3);
  const whatsappUrl = `https://wa.me/923218004186?text=${encodeURIComponent(
    'Hello Asad Land Holdings, I would like to schedule a site visit or consultation.'
  )}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />

      {/* ------------------------------------------------------------------ */}
      {/* 1. HERO: REAL ESTATE MARKETING + BUY / BUILD LEAD FORM             */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative bg-[#FEFEFE] pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden border-b border-[#E5E5E5]">
        <FlowLines opacity={0.35} variant="hero" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Left */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#000000] text-[#FEFEFE] text-[10px] font-mono uppercase tracking-[0.25em] mb-6">
                <span>Real Estate Marketing &amp; Construction • Wah Cantt &amp; Islamabad</span>
              </div>

              <EditorialHeading size="2xl" className="mb-6">
                REAL ESTATE
                <br />
                ON REAL RATES.
              </EditorialHeading>

              <p className="text-base sm:text-lg text-[#444444] leading-relaxed max-w-2xl font-normal mb-8">
                A full-service real estate marketing firm and in-house construction company connecting buyers, families, and overseas Pakistanis with verified housing projects and turnkey home building across Wah Cantt, Taxila, and Islamabad Zone-2.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Button href="/societies" variant="primary" size="lg">
                  EXPLORE PROJECTS
                </Button>
                <OutlineButton href="/construction" size="lg">
                  <HardHat className="w-4 h-4 mr-2 inline" />
                  CONSTRUCTION DIVISION
                </OutlineButton>
              </div>

              <div className="mt-12 pt-8 border-t border-[#E5E5E5] grid grid-cols-2 sm:grid-cols-4 gap-6 font-mono text-xs">
                <div>
                  <span className="block text-[10px] text-[#666666] uppercase">Track Record</span>
                  <span className="text-lg font-black text-[#000000]">14+ Years</span>
                </div>
                <div>
                  <span className="block text-[10px] text-[#666666] uppercase">Marketed Hubs</span>
                  <span className="text-lg font-black text-[#000000]">4+ Townships</span>
                </div>
                <div>
                  <span className="block text-[10px] text-[#666666] uppercase">Title Standard</span>
                  <span className="text-lg font-black text-[#000000]">CDA / RDA Clear</span>
                </div>
                <div>
                  <span className="block text-[10px] text-[#666666] uppercase">Build Division</span>
                  <span className="text-lg font-black text-[#000000]">Grey &amp; Turnkey</span>
                </div>
              </div>
            </div>

            {/* Hero Right: Buy / Build Quick Form */}
            <div className="lg:col-span-5 relative">
              <HeroQuickLeadForm />
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 2. LIVE REAL-RATE TICKER                                           */}
      {/* ------------------------------------------------------------------ */}
      <RealRateTicker />

      {/* ------------------------------------------------------------------ */}
      {/* 3. FLAGSHIP MARKETED PROJECTS (ARC-STYLE PORTFOLIO SHOWCASE)       */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-20 bg-[#F4F4F4] border-b border-[#E5E5E5] relative overflow-hidden">
        <FlowLines opacity={0.18} variant="subtle" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <SectionHeading
              eyebrow="Marketing Portfolio"
              title="Flagship Marketed Projects"
              subtitle="Verified residential and commercial communities we actively market with on-ground possession, direct transfers, and transparent real-rate sheets."
              className="mb-0 max-w-2xl"
            />
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/societies/map-explorer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#000000] text-white font-mono text-[11px] font-bold uppercase tracking-wider hover:bg-[#d09a40] hover:text-black transition-colors"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Sector Map Explorer</span>
              </Link>
              <Link
                href="/societies"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-[#000000] hover:underline"
              >
                <span>All Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {FLAGSHIP_PROJECTS.map((project) => (
              <Link
                key={project.id}
                href={project.href}
                className="group bg-[#FEFEFE] border border-[#000000] overflow-hidden flex flex-col justify-between hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative aspect-[16/9] bg-[#0A0D14] overflow-hidden">
                  <img
                    src={project.heroImage}
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <span
                    className={`absolute top-4 left-4 px-3 py-1 text-[10px] font-mono font-black uppercase tracking-wider ${project.badgeTone}`}
                  >
                    {project.badge}
                  </span>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-slate-300">
                      {project.city} • {project.nocStatus}
                    </div>
                    <h3 className="text-2xl font-black font-mono uppercase tracking-tight mt-0.5">
                      {project.name}
                    </h3>
                  </div>
                </div>

                <div className="p-6 flex flex-col justify-between flex-1 gap-5">
                  <p className="text-xs sm:text-sm text-[#444444] font-sans leading-relaxed">
                    {project.tagline}
                  </p>

                  <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#E5E5E5] font-mono text-xs">
                    <div>
                      <span className="text-[9px] uppercase text-[#777777] block">Est. Yield</span>
                      <span className="font-bold text-[#000000]">{project.rentalYield}</span>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase text-[#777777] block">Annual Growth</span>
                      <span className="font-bold text-emerald-700">{project.annualAppreciation}</span>
                    </div>
                    <div className="text-right self-center">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase text-[#000000] group-hover:text-[#9B6E24]">
                        <span>View Project</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 4. FEATURED VERIFIED INVENTORY                                     */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-20 bg-[#FEFEFE] border-b border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <SectionHeading
              eyebrow="Ready-to-Buy Inventory"
              title="Featured Verified Properties"
              subtitle="Direct owner and authorized listings audited for clear title, on-ground possession, and genuine market demand."
              className="mb-0 max-w-2xl"
            />
            <Link
              href="/properties"
              className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#000000] hover:underline"
            >
              <span>Browse All Properties</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((prop) => (
              <PropertyCard key={prop.id} property={prop} />
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 5. WHY INVEST WITH US + LIVE MARKET PROOF                          */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-20 bg-[#FAFAFA] border-b border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Why Asad Land Holdings"
                title="Marketing Backed by Real Data"
                subtitle="We replace speculative paper hype with verified registry closings, transparent approvals, and direct principal accountability."
                className="mb-6"
              />

              <div className="space-y-3 text-xs text-[#444444] font-sans mb-6">
                {[
                  {
                    title: '01. Truth in Valuation',
                    desc: 'Every rate sheet reflects actual closed transfers—never inflated portal paper asks.',
                  },
                  {
                    title: '02. Full Title Verification',
                    desc: 'RDA, CDA, and Cantt Board checks completed before any plot is recommended.',
                  },
                  {
                    title: '03. Direct Principal Desk',
                    desc: 'Work directly with leadership and dedicated project leads through transfer and handover.',
                  },
                ].map((pillar) => (
                  <div key={pillar.title} className="p-4 border border-[#E5E5E5] bg-[#FEFEFE]">
                    <div className="font-mono font-bold uppercase text-[#000000] mb-1 flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{pillar.title}</span>
                    </div>
                    <p className="text-[#666666] leading-relaxed">{pillar.desc}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <Button href="/investment" variant="primary" size="sm">
                  Investment Hub
                </Button>
                <OutlineButton href="/investment/rate-index" size="sm">
                  Real Rate Index
                </OutlineButton>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <StatBlock
                value="18.4%"
                label="Kohistan Enclave CAGR"
                sublabel="5-Year compound annual growth for Block A residential plots."
              />
              <StatBlock
                value="8.2%"
                label="Peak Rental Yield"
                sublabel="Achieved on modern turnkey villas and Arcade commercial units."
              />
              <StatBlock
                value="100%"
                label="Title Verification"
                sublabel="CDA, RDA, and Cantt Board clearance protocols."
              />
              <StatBlock
                value="14+ Yrs"
                label="Market Presence"
                sublabel="Direct execution across Wah Cantt, Taxila & Islamabad."
              />
            </div>
          </div>

          <div className="pt-8 border-t border-[#E5E5E5]">
            <HistoricalRateChart />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 6. DEDICATED CONSTRUCTION & ENGINEERING DIVISION BAND              */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-20 md:py-24 bg-[#0A0D14] text-[#FEFEFE] border-y border-[#262626] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#FFF_1px,transparent_1px)] [background-size:26px_26px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#d09a40]/15 border border-[#d09a40]/50 text-amber-400 text-[10px] font-mono uppercase tracking-[0.25em] mb-4">
                <HardHat className="w-3.5 h-3.5" />
                <span>Separate Division • Construction &amp; Engineering</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white font-mono">
                Already Own a Plot?
                <br />
                <span className="text-[#d09a40]">Build It With Us.</span>
              </h2>
              <p className="mt-4 text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                Alongside real estate marketing, our dedicated civil engineering division executes with-material grey structures and lock-and-key turnkey villas with milestone billing and verified Grade 60 materials.
              </p>
            </div>

            <Link
              href="/construction"
              className="px-6 py-3.5 bg-[#d09a40] hover:bg-amber-400 text-black font-mono font-black text-xs uppercase tracking-wider inline-flex items-center gap-2 self-start lg:self-auto transition-colors"
            >
              <span>Explore Construction Division</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 3 Clean Package Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="p-6 bg-[#111520] border border-slate-800 hover:border-slate-600 transition-colors flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                  Grey Structure • Tier 1
                </span>
                <h3 className="text-xl font-bold font-mono uppercase text-white mt-2">
                  A+ Package
                </h3>
                <div className="text-3xl font-black font-mono text-white mt-3">
                  PKR 3,100 <span className="text-xs font-normal text-slate-400">/ sq. ft.</span>
                </div>
                <p className="text-[11px] font-mono text-emerald-400 mt-1">
                  Est. PKR 82.15 Lakh (2,650 sq. ft. 5 Marla)*
                </p>
                <p className="text-xs text-slate-300 font-sans leading-relaxed mt-4">
                  Executive semi-frame RCC columns &amp; plinth beams, Grade 60 steel, Awwal Special bricks, marble DPC barrier, and dual-stage termite proofing.
                </p>
              </div>
              <Link
                href="/construction"
                className="mt-6 pt-4 border-t border-slate-800 inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-amber-400 hover:underline"
              >
                <span>View Full Spec Table</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="p-6 bg-[#16130C] border-2 border-[#d09a40] flex flex-col justify-between relative">
              <span className="absolute -top-3 right-4 px-2.5 py-0.5 bg-[#d09a40] text-black text-[9px] font-mono font-black uppercase tracking-wider">
                As Seen in Videos
              </span>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400">
                  Grey Structure • Tier 2
                </span>
                <h3 className="text-xl font-bold font-mono uppercase text-white mt-2">
                  A++ Package
                </h3>
                <div className="text-3xl font-black font-mono text-[#d09a40] mt-3">
                  PKR 4,500 <span className="text-xs font-normal text-slate-300">/ sq. ft.</span>
                </div>
                <p className="text-[11px] font-mono text-white mt-1">
                  Est. PKR 1.1925 Crore (2,650 sq. ft. 5 Marla)*
                </p>
                <p className="text-xs text-slate-300 font-sans leading-relaxed mt-4">
                  Signature full-frame RCC (Seismic Zone 2B), Amreli/Agha/Mughal Supreme steel, 4G hand-made bricks, Sika/Dr. Fixit waterproofing, and 3-stage termite spray.
                </p>
              </div>
              <Link
                href="/construction"
                className="mt-6 pt-4 border-t border-[#d09a40]/30 inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-amber-400 hover:underline"
              >
                <span>Compare A+ vs A++</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="p-6 bg-[#111520] border border-slate-800 hover:border-slate-600 transition-colors flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                  Complete Lock-and-Key
                </span>
                <h3 className="text-xl font-bold font-mono uppercase text-white mt-2">
                  Turnkey Luxury Villas
                </h3>
                <div className="text-3xl font-black font-mono text-white mt-3">
                  From PKR 5,900 <span className="text-xs font-normal text-slate-400">/ sq. ft.</span>
                </div>
                <p className="text-[11px] font-mono text-sky-400 mt-1">
                  A+ Finishing &amp; Ultra-Executive Smart Villa
                </p>
                <p className="text-xs text-slate-300 font-sans leading-relaxed mt-4">
                  End-to-end architectural drawings, imported porcelain tiles, solid ash wood doors, modular kitchens, Grohe/RAK sanitary, and optional solar &amp; automation.
                </p>
              </div>
              <Link
                href="/construction#boq-builder"
                className="mt-6 pt-4 border-t border-slate-800 inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-amber-400 hover:underline"
              >
                <span>Configure Turnkey BOQ</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* 3 Clean Division Links */}
          <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs">
            <Link
              href="/construction#boq-builder"
              className="px-5 py-3 bg-white text-black font-bold uppercase tracking-wider inline-flex items-center gap-2 hover:bg-amber-400 transition-colors"
            >
              <Calculator className="w-4 h-4" />
              <span>Interactive BOQ Builder</span>
            </Link>
            <Link
              href="/floor-plans"
              className="px-5 py-3 bg-transparent border border-slate-600 text-white font-bold uppercase tracking-wider inline-flex items-center gap-2 hover:border-white transition-colors"
            >
              <Layers className="w-4 h-4 text-amber-400" />
              <span>2D / 3D Floor Plans</span>
            </Link>
            <Link
              href="/construction#plot-say-ghar-tak"
              className="px-5 py-3 bg-transparent border border-slate-600 text-white font-bold uppercase tracking-wider inline-flex items-center gap-2 hover:border-white transition-colors"
            >
              <Building2 className="w-4 h-4 text-amber-400" />
              <span>Plot Say Ghar Tak Series</span>
            </Link>
            <span className="text-[10px] text-slate-400 font-sans ml-auto">
              *Indicative estimates subject to final approved BOQ.
            </span>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 7. CONSOLIDATED SITE PROGRESS & MEDIA HUB                          */}
      {/* ------------------------------------------------------------------ */}
      <MediaShowcaseSection />

      {/* ------------------------------------------------------------------ */}
      {/* 8. OVERSEAS INVESTORS STRIP + FOUNDER LEADERSHIP                   */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-20 bg-[#FEFEFE] border-b border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Overseas Investor Callout */}
          <div className="p-8 md:p-10 bg-[#0A0D14] text-white border border-[#000000] flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.25em] text-amber-400 font-bold">
                <Globe className="w-4 h-4" />
                <span>UK • UAE • Saudi Arabia • USA • Canada</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black font-mono uppercase tracking-tight">
                Dedicated Overseas Pakistani Desk
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                Buy plots or oversee house construction remotely with live video site inspections, consular Power of Attorney (PoA) transfer handling, verified title deeds, and milestone progress reports.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/overseas"
                className="px-6 py-3.5 bg-[#d09a40] hover:bg-amber-400 text-black font-mono text-xs uppercase font-black tracking-wider inline-flex items-center gap-2 transition-colors"
              >
                <span>Open Overseas Desk</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Founder Leadership Card */}
          <div className="border border-[#000000] p-8 md:p-12 bg-[#FAFAFA]">
            <ArchitecturalLine className="max-w-xs mb-8" size="sm" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#666666] block mb-2">
                  Leadership Philosophy
                </span>

                <h3 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#000000] mb-6 font-sans">
                  &ldquo;Real estate must be treated as an architectural asset, not a paper lottery.&rdquo;
                </h3>

                <p className="text-xs sm:text-sm text-[#444444] leading-relaxed font-sans mb-8">
                  Over the past 14 years in Wah Cantt and Islamabad, Asad Land Holdings has built its reputation on honest project marketing, verified titles, and disciplined construction engineering. Whether acquiring land or building your home, you work directly with accountable leadership.
                </p>

                <SignatureAccent name="Asad Ali" title="Founder & Managing Director" />
              </div>

              <div className="lg:col-span-4 flex justify-center">
                <div className="w-60 sm:w-64 aspect-[3/4] border-2 border-[#000000] p-2 bg-[#FEFEFE] shadow-xl">
                  <div className="relative w-full h-full overflow-hidden bg-[#1A1A1A]">
                    <img
                      src="/images/founder-asad-ali.jpg"
                      alt="Asad Ali — Founder & Managing Director"
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-[#000000]/85 text-white p-3 font-mono border-t border-[#333333] backdrop-blur-sm">
                      <p className="font-bold text-xs uppercase tracking-tight">Asad Ali</p>
                      <p className="text-[#BDBDBD] text-[9px] uppercase tracking-wider">Founder &amp; Managing Director</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 9. FINAL DUAL CTA (MARKETING VS CONSTRUCTION)                      */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative bg-[#000000] text-[#FEFEFE] py-20 px-6 overflow-hidden">
        <FlowLines opacity={0.15} variant="hero" />

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#d09a40] block mb-4 font-bold">
            Choose Your Desk • Wah Cantt &amp; Islamabad
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white leading-tight mb-6">
            READY TO INVEST OR BUILD?
          </h2>

          <p className="text-sm sm:text-base text-[#BDBDBD] max-w-2xl mx-auto leading-relaxed mb-10">
            Book an on-ground site visit with our project marketing team or request an itemized BOQ from our civil engineering division.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 bg-white text-black hover:bg-neutral-200 font-mono text-xs font-black uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Book a Site Visit</span>
            </a>
            <Link
              href="/construction#boq-inquiry"
              className="px-7 py-4 bg-[#d09a40] text-black hover:bg-amber-400 font-mono text-xs font-black uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
            >
              <HardHat className="w-4 h-4" />
              <span>Request Construction BOQ</span>
            </Link>
            <Link
              href="/contact"
              className="px-7 py-4 border border-white/60 text-white hover:bg-white hover:text-black font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Visit Head Office</span>
            </Link>
          </div>

          <div className="pt-8 border-t border-[#222222] inline-block">
            <SignatureAccent name="Asad Ali" title="Real Estate on Real Rates" className="text-[#FEFEFE]" />
          </div>
        </div>
      </section>
    </>
  );
}
