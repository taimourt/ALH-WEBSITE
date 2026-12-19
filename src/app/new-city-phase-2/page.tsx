'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  MapPin,
  ShieldCheck,
  ArrowRight,
  FileText,
  Sparkles,
  Phone,
  MessageSquare,
  Compass,
  Check,
  ExternalLink,
  ChevronDown,
  Car,
  Send,
  Lock,
  Layers,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/website/Breadcrumbs';

interface PlotTier {
  id: string;
  name: string;
  size: string;
  category: 'Residential' | 'Commercial' | 'Executive';
  block: string;
  priceRange: string;
  estimatedDownPayment: string;
  quarterlyInstallment: string;
  possession: string;
  features: string[];
  popular?: boolean;
}

const PLOT_TIERS: PlotTier[] = [
  {
    id: '5-marla',
    name: '5 Marla Residential Plot',
    size: '25 × 50 (125 Sq. Yds)',
    category: 'Residential',
    block: 'Block B, C & Extension Sectors',
    priceRange: 'PKR 48 Lakh – 62 Lakh',
    estimatedDownPayment: 'PKR 12 Lakh – 15 Lakh',
    quarterlyInstallment: 'PKR 3.2 Lakh / Qtr',
    possession: 'On-Ground Ready / Active Construction',
    popular: true,
    features: [
      'Ideal starter family home cutting (3–4 Bed double-storey)',
      'Strong end-user demand from Wah & Taxila professionals',
      'Underground electricity, paved 40ft streets & sewerage',
      'High liquidity & steady 17.5% 5-year CAGR track record',
    ],
  },
  {
    id: '7-marla',
    name: '7 Marla Residential Plot',
    size: '30 × 52.5 (175 Sq. Yds)',
    category: 'Residential',
    block: 'Block A, B & C',
    priceRange: 'PKR 68 Lakh – 85 Lakh',
    estimatedDownPayment: 'PKR 17 Lakh – 21 Lakh',
    quarterlyInstallment: 'PKR 4.5 Lakh / Qtr',
    possession: '100% Physical Possession Ready',
    features: [
      'Balanced double-unit layout potential (4 Bed + drawing)',
      'Walking distance to sector parks, mosques & schools',
      'Wide 50ft sector roads with underground fiber readiness',
      'Fast biometric transfer at New City Head Office',
    ],
  },
  {
    id: '8-marla',
    name: '8 Marla Residential Plot',
    size: '30 × 60 (200 Sq. Yds)',
    category: 'Residential',
    block: 'Block B & Select Residential Pockets',
    priceRange: 'PKR 78 Lakh – 96 Lakh',
    estimatedDownPayment: 'PKR 20 Lakh – 24 Lakh',
    quarterlyInstallment: 'PKR 5.2 Lakh / Qtr',
    possession: 'Possession Ready in Developed Blocks',
    features: [
      'Comfortable 2-car porch & dirty-kitchen villa footprint',
      'Proximity to neighborhood commercial pockets & clinics',
      'Clean developed streets with active family living',
      'Strong mid-tier resale absorption across Wah Cantt',
    ],
  },
  {
    id: '10-marla',
    name: '10 Marla Executive Plot',
    size: '35 × 70 (250 Sq. Yds)',
    category: 'Executive',
    block: 'Block A, Executive Block & Overseas Block',
    priceRange: 'PKR 1.05 Crore – 1.35 Crore',
    estimatedDownPayment: 'PKR 26 Lakh – 34 Lakh',
    quarterlyInstallment: 'PKR 7.0 Lakh / Qtr',
    possession: 'Immediate Construction & Possession',
    popular: true,
    features: [
      'Flagship Executive & Overseas Block avenues (70ft–80ft roads)',
      '3 minutes to Brahma Bahtar M-1 Motorway Interchange',
      'Active Sui gas, underground power & backup grid in Block A/Exec',
      'Preferred choice for overseas Pakistani designer villas',
    ],
  },
  {
    id: '1-kanal',
    name: '1 Kanal Luxury Estate Plot',
    size: '50 × 90 (500 Sq. Yds)',
    category: 'Executive',
    block: 'Executive Block & Overseas Block',
    priceRange: 'PKR 2.10 Crore – 2.85 Crore',
    estimatedDownPayment: 'PKR 52 Lakh – 70 Lakh',
    quarterlyInstallment: 'PKR 12.5 Lakh / Qtr',
    possession: 'Immediate Possession / Villa Ready',
    features: [
      'Spacious mansion plots with 70ft–100ft boulevard approaches',
      'Ideal for luxury basements, lawns & multi-car porticos',
      'High-security gated blocks with N-Tag RFID barrier entry',
      'Consistent long-term capital preservation near M-1',
    ],
  },
  {
    id: 'commercial',
    name: '4 & 8 Marla Commercial Arcade Plots',
    size: '30 × 30 & 40 × 45',
    category: 'Commercial',
    block: 'Commercial Arcade 1 & 2 / Main Boulevard',
    priceRange: 'PKR 1.85 Crore – 3.80 Crore',
    estimatedDownPayment: 'PKR 45 Lakh – 95 Lakh',
    quarterlyInstallment: 'PKR 11 Lakh – 22 Lakh / Qtr',
    possession: 'Operational Commercial Hubs / Construction Ready',
    features: [
      'Direct frontage on 120ft main M-1 approach boulevard',
      'Major retail brands, supermarkets, banks & food outlets active',
      'Targeted ~8.2% annual commercial rental yield',
      'Ideal for corporate offices, pharmacies, diagnostics & plazas',
    ],
  },
];

const SECTORS_OVERVIEW = [
  {
    block: 'Executive Block (Luxury Villas)',
    plots: '10 Marla & 1 Kanal Designer Villas',
    possession: '100% Fully Possessed',
    highlights:
      'Premium flagship sector with 80ft wide avenues, gated security, underground utilities with backup grid, and high concentration of overseas Pakistani luxury residences.',
    statusColor: 'bg-emerald-500',
  },
  {
    block: 'Block A (Main Boulevard)',
    plots: '7 Marla & 10 Marla Plots',
    possession: '100% Fully Possessed',
    highlights:
      'Immediate house construction rights with 100% Sui gas network installed, 60ft arterial roads, and walking distance to Central Park and City School campus.',
    statusColor: 'bg-emerald-500',
  },
  {
    block: 'Block B (Sector Hub)',
    plots: '5 Marla, 8 Marla & 10 Marla',
    possession: '95% Developed / Active Building',
    highlights:
      'Most sought-after hub for 5 & 8 Marla starter family homes. Features operational grocery, pharmacy, and commercial pockets with strong demand from Wah & Taxila professionals.',
    statusColor: 'bg-emerald-500',
  },
  {
    block: 'Overseas Block',
    plots: '10 Marla, 1 Kanal & 2 Kanal',
    possession: '90% Rapid Construction',
    highlights:
      'Engineered specifically for non-resident Pakistanis in the UK, UAE, USA, and Canada. Lush central theme park, sporting facilities, 70ft roads, and strict elevation bylaws.',
    statusColor: 'bg-blue-500',
  },
  {
    block: 'Block C & Extension Sectors',
    plots: '5 Marla, 7 Marla & 10 Marla',
    possession: '80% Balloted & Developing',
    highlights:
      'Low entry-ticket investment sector with underground electricity and sewerage already in place. Strong upside as gas extensions and remaining infrastructure wrap up.',
    statusColor: 'bg-amber-500',
  },
  {
    block: 'Commercial Arcade 1 & 2',
    plots: '4 Marla & 8 Marla Commercial Plazas',
    possession: '100% Operational Hub',
    highlights:
      'High-density commercial heartbeat directly on the 120ft M-1 approach road. Home to supermarkets, retail brands, dining outlets, and banking branches delivering ~8.2% annual yield.',
    statusColor: 'bg-purple-500',
  },
];

const AMENITIES_LIST = [
  {
    title: 'Direct M-1 Motorway Access',
    desc: 'Positioned right off the Brahma Bahtar / Jhang Bahtar M-1 Interchange for signal-free travel to Islamabad and the Airport.',
    icon: '🛣️',
  },
  {
    title: 'Commercial Arcade 1 & 2',
    desc: 'Fully operational multi-brand shopping, dining, supermarket, and banking corridor serving tens of thousands of residents.',
    icon: '🏢',
  },
  {
    title: 'Underground Electricity & Gas',
    desc: 'Modern underground power network across developed sectors, Sui gas in mature blocks, and dedicated water filtration plants.',
    icon: '⚡',
  },
  {
    title: 'N-Tag RFID Smart Security',
    desc: '24/7 gated perimeter, CCTV surveillance, roving patrols, and automated RFID N-Tag boom-barrier access linked to the resident app.',
    icon: '🛡️',
  },
  {
    title: 'Top Schools & Healthcare',
    desc: 'Dedicated academic campuses including City School & Roots alongside operational pharmacies, diagnostic labs, and clinics.',
    icon: '🎓',
  },
  {
    title: 'Grand Jamia Mosques',
    desc: 'Sector-level and central Jamia mosques engineered with spacious climate-controlled prayer halls and clean ablution zones.',
    icon: '🕌',
  },
  {
    title: 'Family Parks & Green Belts',
    desc: 'Lush landscaped parks, jogging tracks, children play areas, and wide tree-lined 60ft–120ft boulevards across the township.',
    icon: '🌳',
  },
  {
    title: 'Digital Resident E-Services',
    desc: 'Official New City mobile app for digital file tracking, maintenance requests, utility billing, and community management.',
    icon: '📱',
  },
];

const CONNECTIVITY_ITEMS = [
  { destination: 'New City Commercial Arcade 1 & 2', time: '1 Min', dist: '0.2 km (On-Site Hub)' },
  { destination: 'Brahma Bahtar M-1 Motorway Toll Plaza', time: '3 Mins', dist: '1.2 km Direct Link' },
  { destination: 'Wah Cantt Railway Station', time: '10 Mins', dist: '6.5 km' },
  { destination: 'UET Taxila / Wah Engineering University', time: '8 Mins', dist: '4.5 km' },
  { destination: 'Main GT Road (N-5) Junction', time: '8 Mins', dist: '5.0 km' },
  { destination: 'POF Hospital & Wah Cantt Markets', time: '12 Mins', dist: '8.0 km' },
  { destination: 'New Islamabad International Airport', time: '25–30 Mins', dist: '28 km via M-1' },
  { destination: 'Islamabad Zero Point (Kashmir Hwy)', time: '30–35 Mins', dist: '34 km via M-1' },
];

const FAQS = [
  {
    q: 'Is New City Phase 2 Wah Cantt RDA approved?',
    a: 'Yes. New City Phase 2 is listed under approved housing schemes with initial approvals through TMA Hassan Abdal / Rawalpindi Development Authority (RDA) framework. Before purchasing any specific plot or extension block, Asad Land Holdings verifies the exact block layout approval, allotment letter, and NDC status for complete buyer protection.',
  },
  {
    q: 'Who are the developers behind New City Phase 2?',
    a: 'New City Phase 2 is developed by New City Developers, led by Ch. Qamar Zaman and family. They also delivered New City Phase 1 and New City Paradise, establishing one of the strongest multi-phase residential delivery track records in the Wah Cantt and Hassan Abdal corridor.',
  },
  {
    q: 'Which blocks in New City Phase 2 have immediate plot possession?',
    a: 'Executive Block, Block A, and Block B offer immediate on-ground possession for house construction with active utility networks. Overseas Block is ~90% constructed/ready, while Block C and select extension sectors offer lower entry pricing as remaining development completes.',
  },
  {
    q: 'What is the difference between portal asking prices and real transacted rates?',
    a: 'Based on Asad Land Holdings verified closing records for 2026, 5 Marla starter plots (Block B & C) transact around PKR 52 Lakh versus ~PKR 63 Lakh portal asking averages. 10 Marla plots (Executive & Block A) transact around PKR 1.18 Crore versus ~PKR 1.42 Crore online asking prices — letting genuine buyers save PKR 11–24 Lakh.',
  },
  {
    q: 'Can Overseas Pakistanis buy, transfer, or build remotely?',
    a: 'Yes. Through our Overseas Advisory Desk, we arrange live video plot inspections, title and NDC verification, consular Power of Attorney (PoA) transfer execution at New City Head Office, and turnkey house construction with milestone reporting.',
  },
  {
    q: 'What are the current house construction rates in New City Phase 2?',
    a: 'Per Asad Land Holdings 2026 Grey Structure brochure (subject to final approved BOQ), our A+ Package (Executive Semi-Frame RCC) is PKR 3,100/sq. ft. and our A++ Package (Signature Full-Frame RCC, Seismic Zone 2B) is PKR 4,500/sq. ft. Complete turnkey A+ finishing packages start from PKR 5,900/sq. ft.',
  },
];

export default function NewCityPhase2Page() {
  const [selectedPlot, setSelectedPlot] = useState<PlotTier>(PLOT_TIERS[0]);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Form State
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [plotCategory, setPlotCategory] = useState(PLOT_TIERS[0].name);
  const [preferredBlock, setPreferredBlock] = useState('Block B (Sector Hub)');
  const [purpose, setPurpose] = useState('Immediate House Construction');
  const [paymentPref, setPaymentPref] = useState('Lump-Sum Cash (Possession)');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedLead, setSubmittedLead] = useState<{ leadId: string; name: string } | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSelectPlot = (tier: PlotTier) => {
    setSelectedPlot(tier);
    setPlotCategory(tier.name);
    const formEl = document.getElementById('lead-capture-section');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmitLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) {
      setErrorMsg('Please enter your Name and WhatsApp / Mobile number.');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');

    try {
      const response = await fetch('/api/website/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fullName,
          phone,
          whatsapp: phone,
          email: email || undefined,
          societyId: 'new-city-phase-2-wah',
          size: plotCategory,
          block: preferredBlock,
          purpose,
          paymentPreference: paymentPref,
          requirement: `New City Phase 2 Inquiry: ${plotCategory} in ${preferredBlock}`,
          notes:
            notes ||
            'Direct inquiry from New City Phase 2 dedicated portal. Target lead receiver: taimour.one@gmail.com',
          leadSource: 'NEW_CITY_PHASE_2_LANDING_PAGE',
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Error submitting lead');
      }

      setSubmittedLead({ leadId: data.leadId || `NC2-${Date.now()}`, name: fullName });
    } catch (err: any) {
      console.error('Lead submission failure:', err);
      setErrorMsg(err.message || 'Submission error. Please connect directly via WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappDirectUrl = `https://wa.me/923218004186?text=${encodeURIComponent(
    `Hello Asad Land Holdings, I am inquiring about New City Phase 2 Wah Cantt (${selectedPlot.name}). Please share the latest verified rate sheet and available inventory.`
  )}`;

  return (
    <div className="bg-[#FEFEFE] text-[#000000] min-h-screen">
      {/* ------------------------------------------------------------- */}
      {/* 1. TOP BREADCRUMBS                                            */}
      {/* ------------------------------------------------------------- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
        <Breadcrumbs
          items={[
            { label: 'Housing Societies', href: '/societies' },
            { label: 'Wah Cantt' },
            { label: 'New City Phase 2' },
          ]}
        />
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 2. HERO SHOWCASE                                              */}
      {/* ------------------------------------------------------------- */}
      <section className="relative bg-[#0A0D14] text-[#FEFEFE] border-b border-[#222222] overflow-hidden">
        <div className="absolute inset-0 opacity-25 mix-blend-luminosity pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80"
            alt="New City Phase 2 Wah Cantt Modern Township"
            className="w-full h-full object-cover object-center filter brightness-50"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D14] via-[#0A0D14]/85 to-transparent pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#d09a40]/20 border border-[#d09a40]/50 rounded text-amber-400 font-mono text-[11px] uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span>RDA Approved Framework • Direct M-1 Motorway Access</span>
              </div>

              <div>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-mono tracking-tight uppercase leading-[1.1] text-white">
                  NEW CITY <span className="text-[#d09a40]">PHASE 2</span>
                </h1>
                <p className="mt-3 text-lg sm:text-xl font-sans text-slate-300 font-medium">
                  Wah Cantt&apos;s Largest Self-Sustained Mega Township.
                </p>
                <p className="mt-2 text-xs sm:text-sm text-slate-400 font-sans max-w-xl leading-relaxed">
                  Spanning 950+ acres and 8,500+ plots right off the Brahma Bahtar M-1 Motorway Interchange. Developed by{' '}
                  <strong className="text-slate-200">New City Developers (Ch. Qamar Zaman & Family)</strong> featuring
                  operational Commercial Arcade 1 & 2, Executive & Overseas Blocks, top schools, and real transacted
                  pricing audited by Asad Land Holdings.
                </p>
              </div>

              {/* Fast Facts Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-2 border-y border-slate-800">
                <div className="p-3 bg-slate-900/60 rounded border border-slate-800/80">
                  <div className="text-[10px] font-mono uppercase text-slate-400">NOC Status</div>
                  <div className="text-sm font-bold font-mono text-emerald-400 mt-0.5">RDA Approved</div>
                </div>
                <div className="p-3 bg-slate-900/60 rounded border border-slate-800/80">
                  <div className="text-[10px] font-mono uppercase text-slate-400">Connectivity</div>
                  <div className="text-sm font-bold font-mono text-white mt-0.5">3 Min to M-1</div>
                </div>
                <div className="p-3 bg-slate-900/60 rounded border border-slate-800/80">
                  <div className="text-[10px] font-mono uppercase text-slate-400">Rental Yield</div>
                  <div className="text-sm font-bold font-mono text-amber-400 mt-0.5">8.2% p.a.</div>
                </div>
                <div className="p-3 bg-slate-900/60 rounded border border-slate-800/80">
                  <div className="text-[10px] font-mono uppercase text-slate-400">Development</div>
                  <div className="text-sm font-bold font-mono text-emerald-400 mt-0.5">90%+ Complete</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#lead-capture-section"
                  className="px-6 py-3.5 bg-[#d09a40] hover:bg-[#b8822e] text-[#000000] font-mono font-bold text-xs uppercase tracking-wider transition-colors inline-flex items-center gap-2 shadow-lg"
                >
                  <Send className="w-4 h-4" />
                  <span>Request Verified Rate Sheet</span>
                </a>

                <Link
                  href="/societies/map-explorer"
                  className="px-5 py-3.5 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-mono text-xs uppercase tracking-wider transition-colors inline-flex items-center gap-2"
                >
                  <Layers className="w-4 h-4 text-amber-400" />
                  <span>Explore Sector Map</span>
                </Link>

                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3.5 bg-emerald-600/20 hover:bg-emerald-600 text-emerald-400 hover:text-white border border-emerald-500/40 font-mono text-xs uppercase tracking-wider transition-all inline-flex items-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Instant WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Column: Hero Visual Card */}
            <div className="lg:col-span-5">
              <div className="relative p-2 bg-gradient-to-br from-[#d09a40]/40 to-slate-800/40 rounded-xl border border-slate-700/80 shadow-2xl backdrop-blur-sm">
                <div className="relative rounded-lg overflow-hidden aspect-[4/3] bg-slate-950">
                  <img
                    src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80"
                    alt="New City Phase 2 Executive Block & Modern Living"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#000000]/80 backdrop-blur-md px-3 py-1 rounded text-[11px] font-mono text-amber-400 border border-amber-500/30 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>8,500+ Planned Plots • Active Community</span>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 bg-[#000000]/85 backdrop-blur-md p-3 rounded border border-slate-800 text-xs">
                    <div className="text-white font-bold font-mono uppercase">120ft Main Boulevard & Arcade Hub</div>
                    <div className="text-slate-400 text-[11px] mt-0.5">
                      Operational Commercial Arcade 1 & 2, underground power & 3-min M-1 access
                    </div>
                  </div>
                </div>

                <div className="mt-3 p-3 bg-slate-950/80 rounded border border-slate-800 flex items-center justify-between text-xs font-mono">
                  <div className="text-slate-400">Official Society Portal:</div>
                  <a
                    href="https://newcitywah.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-400 hover:underline inline-flex items-center gap-1 font-bold"
                  >
                    <span>newcitywah.com</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 3. PLOT PRICING MATRIX & REAL-RATE BENCHMARK                  */}
      {/* ------------------------------------------------------------- */}
      <section className="py-16 sm:py-20 border-b border-[#E5E5E5] bg-[#FBFBFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#666666] block mb-1">
                2026 Real Transaction Rate Sheet
              </span>
              <h2 className="text-2xl sm:text-4xl font-black font-mono uppercase text-[#000000] tracking-tight">
                Plot Cuts, Market Brackets & Real Rates
              </h2>
              <p className="text-xs sm:text-sm text-[#555555] max-w-2xl mt-1">
                Verified price brackets based on actual on-ground closings in New City Phase 2 Wah Cantt — avoiding
                inflated portal paper rates. Select a plot cut to inquire directly with our advisory desk.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-[#666666]">Avg. Per Marla:</span>
              <span className="px-2.5 py-1 bg-[#000000] text-white text-xs font-mono font-bold">
                PKR 8.2 – 12.0 Lakh
              </span>
            </div>
          </div>

          {/* Plot Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PLOT_TIERS.map((tier) => {
              const isSelected = selectedPlot.id === tier.id;
              return (
                <div
                  key={tier.id}
                  onClick={() => setSelectedPlot(tier)}
                  className={`p-6 bg-white border transition-all duration-200 cursor-pointer relative flex flex-col justify-between ${
                    isSelected
                      ? 'border-[#000000] ring-2 ring-[#000000] shadow-xl'
                      : 'border-[#E0E0E0] hover:border-[#999999] hover:shadow-md'
                  }`}
                >
                  {tier.popular && (
                    <div className="absolute -top-3 right-4 px-2.5 py-0.5 bg-[#d09a40] text-[#000000] text-[10px] font-mono font-black uppercase tracking-wider rounded">
                      Most In-Demand
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 bg-slate-100 text-slate-700 font-bold rounded shrink-0">
                        {tier.category}
                      </span>
                      <span className="text-[11px] font-mono text-[#777777] text-right truncate">{tier.block}</span>
                    </div>

                    <h3 className="text-lg font-bold font-mono text-[#000000] mt-3">{tier.name}</h3>
                    <div className="text-xs font-mono text-[#666666] mt-0.5">Dimensions: {tier.size}</div>

                    <div className="mt-4 p-3 bg-slate-50 border border-slate-200 rounded">
                      <div className="text-[10px] font-mono uppercase text-[#777777]">Market Rate Bracket</div>
                      <div className="text-lg font-black font-mono text-[#000000] mt-0.5">{tier.priceRange}</div>
                      <div className="text-[11px] font-mono text-emerald-700 font-bold mt-1">
                        Est. Down Payment: {tier.estimatedDownPayment}
                      </div>
                      <div className="text-[10px] font-mono text-[#666666] mt-0.5">
                        Ref. Installment: {tier.quarterlyInstallment}
                      </div>
                    </div>

                    <ul className="mt-4 space-y-2 text-xs text-[#444444]">
                      {tier.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectPlot(tier);
                      }}
                      className="w-full py-2.5 px-4 bg-[#000000] hover:bg-[#d09a40] hover:text-[#000000] text-white text-xs font-mono uppercase font-bold tracking-wider transition-colors text-center"
                    >
                      Inquire About {tier.name}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Real vs Portal Ask Savings Banner */}
          <div className="mt-10 p-6 bg-[#0B0F19] text-white rounded-lg border border-slate-800 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-amber-400 font-mono text-xs uppercase tracking-wider">
                <FileText className="w-4 h-4" />
                <span>ALH Verified Closing Data vs. Portal Asking Prices (2026)</span>
              </div>
              <h4 className="text-lg sm:text-xl font-bold font-mono">
                Save PKR 11 Lakh – 24 Lakh by Buying on Verified Rates
              </h4>
              <p className="text-xs text-slate-400 max-w-2xl font-sans">
                10 Marla (Executive / Block A) closes around <strong className="text-white">PKR 1.18 Cr</strong> vs.
                ~PKR 1.42 Cr online asking. 5 Marla (Block B & C) closes around{' '}
                <strong className="text-white">PKR 52 Lac</strong> vs. ~PKR 63 Lac asking.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/investment/rate-index"
                className="px-5 py-3 bg-[#d09a40] hover:bg-[#b8822e] text-[#000000] font-mono font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors rounded"
              >
                <span>View Full Rate Index</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 4. SECTOR & BLOCK BLUEPRINT GUIDE                             */}
      {/* ------------------------------------------------------------- */}
      <section className="py-16 sm:py-20 border-b border-[#E5E5E5] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#666666] block mb-1">
              Master Plan Architecture
            </span>
            <h2 className="text-2xl sm:text-4xl font-black font-mono uppercase text-[#000000] tracking-tight">
              Sector & Block Blueprint Guide
            </h2>
            <p className="text-xs sm:text-sm text-[#555555] mt-2 leading-relaxed">
              New City Phase 2 spans blocks A through Y alongside Executive, Overseas, and Extension sectors anchored
              around Commercial Arcade 1 & 2 and a 120ft main boulevard leading straight to the M-1 Motorway.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SECTORS_OVERVIEW.map((sec, idx) => (
              <div
                key={idx}
                className="p-6 border border-[#E5E5E5] bg-[#FEFEFE] hover:border-[#000000] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold text-[#000000] uppercase">{sec.block}</span>
                    <span className="flex items-center gap-1.5 text-[10px] font-mono text-[#555555] shrink-0">
                      <span className={`w-2 h-2 rounded-full ${sec.statusColor}`} />
                      <span>{sec.possession}</span>
                    </span>
                  </div>

                  <div className="mt-3 text-xs font-mono text-[#d09a40] font-bold">Cuts: {sec.plots}</div>

                  <p className="mt-3 text-xs text-[#555555] font-sans leading-relaxed">{sec.highlights}</p>
                </div>

                <div className="mt-6 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-[#888888]">Status: Audited</span>
                  <a
                    href="#lead-capture-section"
                    onClick={() => setPreferredBlock(sec.block)}
                    className="text-[#000000] font-bold hover:underline inline-flex items-center gap-1"
                  >
                    <span>Check Inventory</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Map Callout */}
          <div className="mt-12 p-6 sm:p-8 bg-[#0B0F19] text-white rounded-xl border border-slate-800">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#d09a40]">
                  Interactive Vector Map & Rate Heatmap
                </span>
                <h3 className="text-xl sm:text-3xl font-black font-mono tracking-tight uppercase">
                  Inspect Live Sector Rates & Possession Overlay
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                  Explore New City Phase 2&apos;s interactive vector sector map covering Executive Block, Block A, B,
                  C, Overseas Block, and Commercial Arcade 1 & 2 — complete with road widths (50ft–120ft), utility
                  checklists, and per-marla rate comparisons.
                </p>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/societies/map-explorer"
                    className="px-5 py-2.5 bg-[#d09a40] text-black font-mono font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 hover:bg-amber-400 transition-colors"
                  >
                    <span>Launch Map Explorer</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <a
                    href={`https://wa.me/923218004186?text=${encodeURIComponent(
                      'Please send the official high-res New City Phase 2 Wah Cantt master plan PDF and current block-wise plot availability.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 bg-slate-800 text-white font-mono text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 hover:bg-slate-700 transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Request Map PDF on WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-3 font-mono text-xs">
                <div className="p-4 bg-slate-900/90 border border-slate-700 rounded">
                  <div className="text-[10px] uppercase text-slate-400">Main Boulevard</div>
                  <div className="text-2xl font-black text-amber-400 mt-1">120 ft</div>
                  <div className="text-[10px] text-slate-400 mt-1">Direct M-1 Approach</div>
                </div>
                <div className="p-4 bg-slate-900/90 border border-slate-700 rounded">
                  <div className="text-[10px] uppercase text-slate-400">Total Footprint</div>
                  <div className="text-2xl font-black text-emerald-400 mt-1">950+ ac</div>
                  <div className="text-[10px] text-slate-400 mt-1">8,500+ Planned Plots</div>
                </div>
                <div className="p-4 bg-slate-900/90 border border-slate-700 rounded">
                  <div className="text-[10px] uppercase text-slate-400">5-Year Growth</div>
                  <div className="text-2xl font-black text-blue-400 mt-1">16.8%</div>
                  <div className="text-[10px] text-slate-400 mt-1">10 Marla CAGR</div>
                </div>
                <div className="p-4 bg-slate-900/90 border border-slate-700 rounded">
                  <div className="text-[10px] uppercase text-slate-400">Commercial Yield</div>
                  <div className="text-2xl font-black text-purple-400 mt-1">8.2%</div>
                  <div className="text-[10px] text-slate-400 mt-1">Arcade 1 & 2 Annual</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 5. STRATEGIC CONNECTIVITY & DISTANCES                         */}
      {/* ------------------------------------------------------------- */}
      <section className="py-16 sm:py-20 border-b border-[#E5E5E5] bg-[#F4F4F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#666666] block">
                Geographic Advantage
              </span>
              <h2 className="text-2xl sm:text-4xl font-black font-mono uppercase text-[#000000] tracking-tight">
                M-1 Connectivity & Key Distances
              </h2>
              <p className="text-xs sm:text-sm text-[#444444] font-sans leading-relaxed">
                Positioned immediately adjacent to the Brahma Bahtar / Jhang Bahtar M-1 Motorway Interchange, New City
                Phase 2 connects Wah Cantt directly to Islamabad International Airport, Zero Point, and the Peshawar–
                Islamabad motorway corridor.
              </p>

              <div className="p-4 bg-white border border-[#E0E0E0] rounded space-y-2 text-xs">
                <div className="font-bold font-mono text-[#000000] flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-red-600" />
                  <span>Physical Location:</span>
                </div>
                <div className="text-[#555555] font-sans pl-6">
                  Near Brahma Bahtar M-1 Motorway Interchange, Main GT Road Link, Wah Cantt / Hassan Abdal Corridor,
                  Punjab.
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="https://maps.google.com/?q=New+City+Phase+2+Wah+Cantt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#000000] text-white font-mono text-xs uppercase font-bold tracking-wider hover:bg-[#d09a40] hover:text-black transition-colors"
                >
                  <Compass className="w-4 h-4" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white border border-[#E0E0E0] rounded-lg overflow-hidden shadow-sm">
                <div className="p-4 bg-[#0A0D14] text-white font-mono text-xs uppercase font-bold tracking-wider flex items-center justify-between">
                  <span>Destination / Landmark</span>
                  <span>Drive Time & Distance</span>
                </div>

                <div className="divide-y divide-[#EAEAEA]">
                  {CONNECTIVITY_ITEMS.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 flex items-center justify-between text-xs hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <Car className="w-4 h-4 text-slate-400 shrink-0" />
                        <span className="font-semibold text-slate-800">{item.destination}</span>
                      </div>
                      <div className="text-right font-mono shrink-0 ml-3">
                        <span className="font-bold text-emerald-700">{item.time}</span>
                        <span className="text-[#777777] text-[11px] block">{item.dist}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 6. AMENITIES & LIFESTYLE INFRASTRUCTURE                       */}
      {/* ------------------------------------------------------------- */}
      <section className="py-16 sm:py-20 border-b border-[#E5E5E5] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#666666] block mb-1">
              Self-Sustained Urban Living
            </span>
            <h2 className="text-2xl sm:text-4xl font-black font-mono uppercase text-[#000000] tracking-tight">
              Community Features & Amenities
            </h2>
            <p className="text-xs sm:text-sm text-[#555555] mt-2">
              Designed as a complete township with operational commercial arcades, smart security, schools, and
              utilities already serving active families.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {AMENITIES_LIST.map((amenity, idx) => (
              <div
                key={idx}
                className="p-6 bg-[#FBFBFA] border border-[#E5E5E5] hover:border-[#000000] transition-colors rounded"
              >
                <div className="text-3xl mb-3">{amenity.icon}</div>
                <h3 className="text-sm font-bold font-mono text-[#000000] uppercase mb-2">{amenity.title}</h3>
                <p className="text-xs text-[#555555] font-sans leading-relaxed">{amenity.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 7. DEVELOPER PROFILE: NEW CITY DEVELOPERS                     */}
      {/* ------------------------------------------------------------- */}
      <section className="py-16 sm:py-20 border-b border-[#E5E5E5] bg-[#0A0D14] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-amber-400 block">
                Development Heritage
              </span>
              <h2 className="text-2xl sm:text-4xl font-black font-mono uppercase tracking-tight text-white">
                New City Developers
              </h2>
              <div className="text-sm font-sans text-slate-300 font-medium">
                Led by <strong className="text-amber-400">Ch. Qamar Zaman & Family</strong> — pioneers of modern
                master-planned housing in the Wah Cantt & Hassan Abdal belt.
              </div>

              <p className="text-xs sm:text-sm text-slate-400 font-sans leading-relaxed">
                With the proven success of New City Phase 1, the mega-scale delivery of New City Phase 2, and the
                rapid expansion of New City Paradise, New City Developers have earned regional trust through organized
                town planning, commercial ecosystem activation (Arcade 1 & 2), and resident-first digital management.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-800">
                <div>
                  <div className="text-2xl font-black font-mono text-amber-400">3+</div>
                  <div className="text-[11px] font-mono text-slate-400 uppercase">Flagship Townships</div>
                </div>
                <div>
                  <div className="text-2xl font-black font-mono text-emerald-400">8,500+</div>
                  <div className="text-[11px] font-mono text-slate-400 uppercase">Plots in Phase 2</div>
                </div>
                <div>
                  <div className="text-2xl font-black font-mono text-blue-400">90%+</div>
                  <div className="text-[11px] font-mono text-slate-400 uppercase">Developed Footprint</div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="https://newcitywah.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-black font-mono text-xs uppercase font-bold tracking-wider hover:bg-amber-400 transition-colors"
                >
                  <span>Visit Official New City Website</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative border border-slate-700 rounded-lg overflow-hidden bg-slate-900 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1000&q=80"
                  alt="New City Phase 2 Modern Residential Villas"
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="p-4 bg-slate-950/95 border-t border-slate-800 text-xs">
                  <div className="font-mono text-white font-bold uppercase">New City Phase 2 • Wah Cantt</div>
                  <div className="text-slate-400 text-[11px] mt-0.5">
                    Phase 1, Phase 2, Executive & Overseas Blocks • M-1 Corridor
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 8. ALH PROPRIETARY REAL-RATE INVESTMENT AUDIT                 */}
      {/* ------------------------------------------------------------- */}
      <section className="py-16 sm:py-20 border-b border-[#E5E5E5] bg-[#FBFBFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-[#000000] p-8 md:p-12 bg-white shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#d09a40] block font-bold">
                  Asad Land Holdings Advisory Audit
                </span>
                <h3 className="text-2xl sm:text-3xl font-black font-mono uppercase text-[#000000] tracking-tight">
                  “Best-Value Motorway Entry for Families & Investors”
                </h3>

                <p className="text-xs sm:text-sm text-[#444444] leading-relaxed font-sans">
                  <em>
                    “New City Phase 2 gives buyers the rare combination of lower per-marla entry prices than main GT
                    Road executive societies and immediate 3-minute access to the M-1 Motorway. With Commercial Arcade
                    1 & 2 buzzing daily, established schools, and high liquidity on 5 & 10 Marla plots, it remains one
                    of our top picks for both first-time homebuilders and balanced rental/appreciation portfolios.”
                  </em>
                </p>

                <div className="pt-2 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-black bg-slate-200">
                    <img src="/images/founder-asad-headshot.jpg" alt="Asad Ali" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="text-xs font-bold font-mono uppercase text-[#000000]">Asad Ali</div>
                    <div className="text-[10px] font-mono text-[#666666] uppercase">
                      Founder & Managing Director • Asad Land Holdings
                    </div>
                  </div>
                </div>
              </div>

              {/* Scorecard (matches website-data.ts overallScore 9.1/10) */}
              <div className="lg:col-span-4 bg-[#0A0D14] text-white p-6 rounded border border-slate-800">
                <div className="text-[10px] font-mono uppercase text-amber-400 tracking-widest mb-4">
                  ALH Investment Scorecard (9.1 / 10)
                </div>

                <div className="space-y-3 font-mono text-xs">
                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-slate-300">M-1 Accessibility:</span>
                      <span className="text-emerald-400 font-bold">9.5 / 10</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded">
                      <div className="bg-emerald-400 h-1.5 rounded" style={{ width: '95%' }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-slate-300">Rental Potential:</span>
                      <span className="text-emerald-400 font-bold">9.5 / 10</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded">
                      <div className="bg-emerald-400 h-1.5 rounded" style={{ width: '95%' }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-slate-300">Market Liquidity:</span>
                      <span className="text-emerald-400 font-bold">9.2 / 10</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded">
                      <div className="bg-emerald-400 h-1.5 rounded" style={{ width: '92%' }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-slate-300">Buyer Entry Value:</span>
                      <span className="text-amber-400 font-bold">8.8 / 10</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded">
                      <div className="bg-amber-400 h-1.5 rounded" style={{ width: '88%' }} />
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-800 text-[10px] text-slate-400 font-sans text-center">
                  Audited directly by Asad Land Holdings Wah Cantt desk.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 9. HIGH-CONVERTING LEAD CAPTURE FORM                          */}
      {/* ------------------------------------------------------------- */}
      <section id="lead-capture-section" className="py-20 bg-[#0B0F19] text-white border-b border-[#222222]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/20 border border-amber-500/40 rounded text-amber-400 font-mono text-[11px] uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Priority New City Phase 2 Advisory Desk</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-mono uppercase tracking-tight text-white">
              Reserve Plot or Request Rate Sheet
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-300 font-sans max-w-xl mx-auto">
              Submit your preferred block, plot size, or investment budget. Inquiries are routed immediately to our Wah
              Cantt desk at <strong className="text-amber-400">taimour.one@gmail.com</strong> for real-rate inventory
              matching.
            </p>
          </div>

          <div className="bg-slate-900/95 border border-slate-700/80 rounded-xl p-6 sm:p-10 shadow-2xl backdrop-blur-md">
            {submittedLead ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-500 text-emerald-400 rounded-full flex items-center justify-center mx-auto text-2xl">
                  ✓
                </div>
                <h3 className="text-2xl font-bold font-mono uppercase text-white">
                  Inquiry Dispatched Successfully!
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 font-sans max-w-md mx-auto">
                  Thank you, <strong className="text-white">{submittedLead.name}</strong>. Your New City Phase 2
                  inquiry is registered under reference{' '}
                  <span className="font-mono text-amber-400">{submittedLead.leadId}</span> and forwarded to{' '}
                  <strong className="text-white">taimour.one@gmail.com</strong>.
                </p>
                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={`https://wa.me/923218004186?text=${encodeURIComponent(
                      `Hello, I just submitted an inquiry on New City Phase 2 Wah Cantt (Ref: ${submittedLead.leadId}). My name is ${submittedLead.name}. Please connect with me.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-mono font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 rounded transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Chat Directly on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedLead(null);
                      setFullName('');
                      setPhone('');
                      setEmail('');
                      setNotes('');
                    }}
                    className="px-5 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono text-xs uppercase tracking-wider rounded transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitLead} className="space-y-6">
                {errorMsg && (
                  <div className="p-3 bg-red-950/80 border border-red-500/60 rounded text-red-200 text-xs font-mono">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-300 mb-1.5 font-bold">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Kamran Qureshi"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-950 border border-slate-700 text-white text-xs font-sans rounded focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-300 mb-1.5 font-bold">
                      WhatsApp / Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +92 300 1234567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-950 border border-slate-700 text-white text-xs font-sans rounded focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-300 mb-1.5">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      placeholder="for PDF rate sheet delivery"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-950 border border-slate-700 text-white text-xs font-sans rounded focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-300 mb-1.5 font-bold">
                      Plot Category & Size *
                    </label>
                    <select
                      value={plotCategory}
                      onChange={(e) => setPlotCategory(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-950 border border-slate-700 text-white text-xs font-sans rounded focus:outline-none focus:border-amber-400"
                    >
                      {PLOT_TIERS.map((tier) => (
                        <option key={tier.id} value={tier.name}>
                          {tier.name} — {tier.priceRange}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-300 mb-1.5">
                      Preferred Block
                    </label>
                    <select
                      value={preferredBlock}
                      onChange={(e) => setPreferredBlock(e.target.value)}
                      className="w-full px-3 py-3 bg-slate-950 border border-slate-700 text-white text-xs font-sans rounded focus:outline-none focus:border-amber-400"
                    >
                      <option value="Executive Block (Luxury Villas)">Executive Block (Luxury Villas)</option>
                      <option value="Block A (Main Boulevard)">Block A (Main Boulevard)</option>
                      <option value="Block B (Sector Hub)">Block B (Sector Hub)</option>
                      <option value="Overseas Block">Overseas Block</option>
                      <option value="Block C & Extension Sectors">Block C & Extension Sectors</option>
                      <option value="Commercial Arcade 1 & 2">Commercial Arcade 1 & 2</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-300 mb-1.5">
                      Purchase Intent
                    </label>
                    <select
                      value={purpose}
                      onChange={(e) => setPurpose(e.target.value)}
                      className="w-full px-3 py-3 bg-slate-950 border border-slate-700 text-white text-xs font-sans rounded focus:outline-none focus:border-amber-400"
                    >
                      <option value="Immediate House Construction">Immediate House Construction</option>
                      <option value="Medium-Term Capital Appreciation">Medium-Term Capital Appreciation</option>
                      <option value="Rental Income Property">Rental Income Property</option>
                      <option value="Overseas Retirement Home">Overseas Retirement Home</option>
                      <option value="Commercial Plaza / Business">Commercial Plaza / Business</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-300 mb-1.5">
                      Payment Mode
                    </label>
                    <select
                      value={paymentPref}
                      onChange={(e) => setPaymentPref(e.target.value)}
                      className="w-full px-3 py-3 bg-slate-950 border border-slate-700 text-white text-xs font-sans rounded focus:outline-none focus:border-amber-400"
                    >
                      <option value="Lump-Sum Cash (Possession)">Lump-Sum Cash (Instant Possession)</option>
                      <option value="1-Year Installment Plan">1-Year Installment Plan</option>
                      <option value="3-Year Installment Plan">3-Year Installment Plan</option>
                      <option value="Open to Advisory">Open to Advisory</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-slate-300 mb-1.5">
                    Specific Requirement or Plot Preferences
                  </label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Seeking a park-facing 10 Marla plot in Executive Block or Block A, ready for immediate transfer and construction."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-950 border border-slate-700 text-white text-xs font-sans rounded focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 bg-[#d09a40] hover:bg-[#b8822e] text-[#000000] font-mono font-black text-sm uppercase tracking-wider rounded transition-all duration-200 flex items-center justify-center gap-2 shadow-xl disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        <span>Transmitting to Advisory Desk...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit New City Phase 2 Inquiry</span>
                      </>
                    )}
                  </button>

                  <div className="mt-3 flex items-center justify-center gap-2 text-[11px] font-mono text-slate-400">
                    <Lock className="w-3.5 h-3.5 text-emerald-400" />
                    <span>
                      Zero spam. Direct dispatch to <strong className="text-slate-300">taimour.one@gmail.com</strong>.
                    </span>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 10. FAQS ACCORDION                                            */}
      {/* ------------------------------------------------------------- */}
      <section className="py-16 sm:py-20 border-b border-[#E5E5E5] bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#666666] block mb-1">
              Investor Clarity
            </span>
            <h2 className="text-2xl sm:text-4xl font-black font-mono uppercase text-[#000000] tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-[#555555] mt-1">
              Verified answers on RDA status, possession blocks, real transacted rates, and construction costs.
            </p>
          </div>

          <div className="divide-y divide-[#E5E5E5] border-y border-[#E5E5E5]">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between text-left font-mono font-bold text-sm text-[#000000] hover:text-[#d09a40] transition-colors gap-4"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#888888] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#d09a40]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-xs sm:text-sm text-[#444444] font-sans leading-relaxed pl-2 border-l-2 border-[#d09a40]">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 11. BOTTOM CTA BAR                                            */}
      {/* ------------------------------------------------------------- */}
      <section className="py-12 bg-[#0A0D14] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-[#d09a40]">
                Asad Land Holdings • Wah Cantt Principal Desk
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-mono text-white mt-1">
                Schedule a New City Phase 2 Site Visit Today
              </h3>
              <p className="text-xs text-slate-400 font-sans mt-0.5">
                Walk the blocks on-ground with our plot verification and construction engineering team 7 days a week.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="tel:+923218004186"
                className="px-5 py-3 border border-slate-700 text-white font-mono text-xs uppercase font-bold tracking-wider hover:bg-slate-800 transition-colors inline-flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Call Hotline</span>
              </a>
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#d09a40] text-black font-mono text-xs uppercase font-black tracking-wider hover:bg-amber-400 transition-colors inline-flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
