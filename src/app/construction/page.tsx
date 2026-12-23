import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  HardHat,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Compass,
  Calculator,
  ArrowRight,
  MessageSquare,
  Phone,
  Layers,
  Building2,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/website/Breadcrumbs';
import { ConstructionPackageBuilder } from '@/components/website/ConstructionPackageBuilder';
import { ConstructionSeriesSection } from '@/components/website/ConstructionSeriesSection';
import { ConstructionLeadForm } from '@/components/website/ConstructionLeadForm';
import { FloorPlanCard } from '@/components/website/FloorPlanCard';
import { FLOOR_PLANS_DATA } from '@/lib/floor-plans-data';

export const metadata: Metadata = {
  title: 'Construction & Engineering Division | A+ & A++ Grey Structure | Asad Land Holdings',
  description:
    'With-material turnkey grey structure and luxury villa construction across Kohistan Enclave, New City Phase 2, Multi Gardens B-17, and Faisal Hills. A+ Semi-Frame (PKR 3,100/sq. ft.) and A++ Full-Frame Seismic 2B (PKR 4,500/sq. ft.).',
};

const COMPARISON_ROWS = [
  {
    spec: 'Estimated Total (2,650 sq. ft.)*',
    aplus: 'PKR 8,215,000 (82.15 Lakh)',
    aplusplus: 'PKR 11,925,000 (1.1925 Crore)',
    highlight: true,
  },
  {
    spec: 'Structural System',
    aplus: 'Semi-frame RCC columns & plinth beams',
    aplusplus: 'Full RCC frame structure (Seismic Zone 2B compliant)',
  },
  {
    spec: 'Steel Reinforcement (Saria)',
    aplus: 'Grade 60 (Mughal / FF / Pak Steel)',
    aplusplus: 'Grade 60 Deformed (Amreli / Agha / Mughal Supreme)',
  },
  {
    spec: 'Cement (OPC & SRC)',
    aplus: 'Bestway / Fauji OPC + SRC in foundations',
    aplusplus: 'Maple Leaf / Bestway / Fauji OPC + SRC in foundations & DPC',
  },
  {
    spec: 'Bricks (Masonry)',
    aplus: 'Awwal Special (hand-sorted, low-salt)',
    aplusplus: '4G Hand-made A+ bricks',
  },
  {
    spec: 'Crush (Coarse Aggregate)',
    aplus: '100% Washed Crush (3/4" & 1/2" mix)',
    aplusplus: '100% Lab-tested Washed Crush (Water bond)',
  },
  {
    spec: 'Sand (Fine Aggregate)',
    aplus: '100% Lawrencepur (plaster & RCC) + Chenab',
    aplusplus: '100% Washed Lawrencepur Sand throughout',
  },
  {
    spec: 'Plumbing (PPRC & uPVC)',
    aplus: 'MasterFit PPRC (PN-20) & uPVC',
    aplusplus: 'Dadex / Popular Heavy-Duty PPRC (PN-20) + uPVC',
  },
  {
    spec: 'Electrical Conduits',
    aplus: 'Adamjee / Dura-Duct PVC conduits & 16-gauge boxes',
    aplusplus: 'Dura-Duct / Popular Heavy PVC + 16-gauge GI boxes & earthing',
  },
  {
    spec: 'DPC & Waterproofing',
    aplus: 'Bitumen / Marble slab DPC barrier',
    aplusplus: 'Bitumen + polythene + Marble DPC + Dr. Fixit / Sika chemical',
  },
  {
    spec: 'Anti-Termite Treatment',
    aplus: 'Dual-stage spray (excavation + floor bed)',
    aplusplus: '3-stage certified treatment (excavation, plinth, soil bed)',
  },
  {
    spec: 'Shuttering & Spacers',
    aplus: 'Precision ply shuttering',
    aplusplus: 'Laser-leveled ply shuttering + mechanical vibrator + spacers',
  },
  {
    spec: 'Main Gate & Safety Grills',
    aplus: '16-gauge MS main gate frame & 18-gauge safety grills',
    aplusplus: '14-gauge MS main gate + staircase railing & safety grills',
  },
];

const MILESTONES = [
  { stage: '1. Advance / Mobilization', share: 20, aplus: 1643000, aplusplus: 2385000 },
  { stage: '2. Plinth Beam & DPC Completion', share: 25, aplus: 2053750, aplusplus: 2981250 },
  { stage: '3. Ground / First Roof Slab Pouring', share: 20, aplus: 1643000, aplusplus: 2385000 },
  { stage: '4. Second Roof Slab & Masonry', share: 20, aplus: 1643000, aplusplus: 2385000 },
  { stage: '5. Plaster & Grey Structure Handover', share: 15, aplus: 1232250, aplusplus: 1788750 },
];

const QUALITY_STANDARDS = [
  {
    title: 'Steel Reinforcement (Grade 60)',
    desc: 'Verified for mill markings and weight-per-foot accuracy; tied with concrete cover spacers so steel never contacts shuttering or corrodes.',
  },
  {
    title: 'Cement (OPC & SRC)',
    desc: 'Freshly manufactured 50 kg bags of Bestway, Fauji, or Maple Leaf OPC for superstructure, with Sulphate Resistant Cement (SRC) below plinth level in both tiers.',
  },
  {
    title: 'First-Class Red Clay Bricks',
    desc: 'Uniformly kiln-baked, low-salt Awwal Special / 4G bricks soaked prior to chunai to maximize mortar bond strength and prevent shrinkage cracks.',
  },
  {
    title: 'Margalla Crush & Lawrencepur Sand',
    desc: 'Angular 3/4" and 1/2" washed Margalla aggregate paired with silt-free Lawrencepur sand for 3,000–4,000 PSI concrete pours and smooth plaster.',
  },
  {
    title: 'Plumbing & Electrical Rough-Ins',
    desc: 'Heat-fused PN-20 PPRC supply lines pressure-tested before wall closure, thick-walled uPVC drainage, and heavy-duty PVC conduits with 16-gauge GI boxes.',
  },
  {
    title: 'Damp Proof Course (DPC)',
    desc: 'Continuous hot-bitumen coat and polythene membrane at plinth level, reinforced with marble slab barriers and chemical waterproofing against rising damp (saim).',
  },
];

const EXCLUSIONS = [
  'Plot soil testing fees and society, CDA, or RDA architectural/structural drawing approval charges.',
  'Deep excavation beyond 4 feet (rocky strata, retaining walls, or deep backfilling on depressed plots).',
  'Basement construction (typically priced 25%–40% higher per sq. ft. depending on waterproofing and retaining wall design).',
  'Utility meter connections, demand notices, and external boring (WAPDA, SNGPL, and water bore).',
];

export default function ConstructionPage() {
  const featuredPlans = FLOOR_PLANS_DATA.slice(0, 3);
  const whatsappUrl = `https://wa.me/923218004186?text=${encodeURIComponent(
    'Hello Asad Land Holdings Construction Division, I would like to discuss Grey Structure (A+ / A++) or Turnkey Villa construction rates and schedule a site review.'
  )}`;

  return (
    <div className="bg-[#FEFEFE] text-[#000000] min-h-screen">
      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
        <Breadcrumbs items={[{ label: 'Construction & Engineering Division' }]} />
      </div>

      {/* 1. HERO */}
      <section className="relative bg-[#0A0D14] text-white border-b border-[#222222] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#d09a40]/20 border border-[#d09a40]/50 text-amber-400 font-mono text-[11px] uppercase tracking-widest">
                <HardHat className="w-4 h-4" />
                <span>With-Material Turnkey Construction Division</span>
              </div>

              <div>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-mono uppercase tracking-tight leading-[1.08] text-white">
                  GREY STRUCTURE <span className="text-[#d09a40]">&amp; TURNKEY</span> VILLAS
                </h1>
                <p className="mt-4 text-sm sm:text-base text-slate-300 font-sans max-w-2xl leading-relaxed">
                  In-house civil engineering execution for <strong className="text-white">Kohistan Enclave</strong>,{' '}
                  <strong className="text-white">New City Phase 2</strong>, <strong className="text-white">Multi Gardens B-17</strong>, and{' '}
                  <strong className="text-white">Faisal Hills</strong>. Transparent per-square-foot material tiers backed by authorized-dealer procurement and on-site supervision.
                </p>
              </div>

              {/* Dual Tier Summary Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-slate-900/90 border border-slate-700 rounded">
                  <div className="text-[10px] font-mono uppercase text-slate-400">A+ Package • Semi-Frame RCC</div>
                  <div className="text-2xl font-black font-mono text-white mt-1">
                    PKR 3,100 <span className="text-xs font-normal text-slate-400">/ sq. ft.</span>
                  </div>
                  <div className="text-[11px] font-mono text-emerald-400 mt-1">
                    ~PKR 82.15 Lakh (2,650 sq. ft. 5 Marla)*
                  </div>
                </div>
                <div className="p-4 bg-[#d09a40]/10 border border-[#d09a40]/60 rounded">
                  <div className="text-[10px] font-mono uppercase text-amber-400 font-bold">
                    A++ Package • Full-Frame RCC (Seismic 2B)
                  </div>
                  <div className="text-2xl font-black font-mono text-amber-400 mt-1">
                    PKR 4,500 <span className="text-xs font-normal text-slate-300">/ sq. ft.</span>
                  </div>
                  <div className="text-[11px] font-mono text-white mt-1">
                    ~PKR 1.1925 Crore (2,650 sq. ft. 5 Marla)*
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#boq-inquiry"
                  className="px-6 py-3.5 bg-[#d09a40] hover:bg-[#b8822e] text-black font-mono font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
                >
                  <span>Request Final BOQ</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#boq-builder"
                  className="px-5 py-3.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-mono text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
                >
                  <Calculator className="w-4 h-4 text-amber-400" />
                  <span>Open BOQ Builder</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3.5 bg-emerald-600/20 hover:bg-emerald-600 border border-emerald-500/40 text-emerald-400 hover:text-white font-mono text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp Engineer</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-slate-700 rounded-xl overflow-hidden bg-slate-950 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80"
                  alt="Asad Land Holdings Civil Engineering & Construction"
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="p-4 border-t border-slate-800 grid grid-cols-3 gap-3 text-center font-mono text-xs">
                  <div>
                    <div className="font-black text-amber-400 text-base">20+</div>
                    <div className="text-[10px] text-slate-400 uppercase">Video Episodes</div>
                  </div>
                  <div>
                    <div className="font-black text-emerald-400 text-base">Grade 60</div>
                    <div className="text-[10px] text-slate-400 uppercase">Certified Steel</div>
                  </div>
                  <div>
                    <div className="font-black text-white text-base">BOQ</div>
                    <div className="text-[10px] text-slate-400 uppercase">Milestone Billing</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BROCHURE DISCLAIMER STRIP */}
      <div className="bg-[#FDF8EC] border-b border-[#E5D3A1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-start gap-3 text-xs text-[#5B4514] font-sans">
          <AlertCircle className="w-4 h-4 text-[#B7821D] shrink-0 mt-0.5" />
          <p>
            <strong>*Pricing &amp; BOQ Disclaimer:</strong> All per-square-foot rates and total figures are indicative estimates based on a standard 5 Marla covered area of <strong>2,650 sq. ft.</strong> Prices may vary depending on prevailing steel, cement, and brick market rates, soil and excavation conditions, and design complexity, and are finalized strictly on the <strong>final approved Bill of Quantities (BOQ)</strong> prior to contract execution.
          </p>
        </div>
      </div>

      {/* 3. A+ vs A++ COMPARISON TABLE */}
      <section className="py-16 sm:py-20 bg-[#FEFEFE] border-b border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#666666] block mb-1">
              Official Brochure Specifications
            </span>
            <h2 className="text-2xl sm:text-4xl font-black font-mono uppercase text-[#000000] tracking-tight">
              Grey Structure Package Comparison
            </h2>
            <p className="text-xs sm:text-sm text-[#555555] mt-2 font-sans">
              Both packages include complete labor, site supervision, and verified A+ grade construction materials procured directly from authorized dealers.
            </p>
          </div>

          <div className="overflow-x-auto border border-[#000000] shadow-sm">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="font-mono text-xs uppercase">
                  <th className="p-4 bg-[#111111] text-white border-r border-[#333333] w-1/4">Specification</th>
                  <th className="p-4 bg-[#111111] text-white border-r border-[#333333] w-[37.5%]">
                    A+ Package (PKR 3,100 / sq. ft.)
                  </th>
                  <th className="p-4 bg-[#9B6E24] text-white w-[37.5%]">
                    A++ Package — As Seen in Videos (PKR 4,500 / sq. ft.)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E5E5] font-sans">
                {COMPARISON_ROWS.map((row, idx) => (
                  <tr
                    key={idx}
                    className={row.highlight ? 'bg-[#F7F7F7] font-bold text-[#000000]' : 'bg-white hover:bg-[#FAFAFA]'}
                  >
                    <td className="p-4 font-mono text-xs font-bold text-[#000000] border-r border-[#E5E5E5]">
                      {row.spec}
                    </td>
                    <td className="p-4 text-[#333333] border-r border-[#E5E5E5]">{row.aplus}</td>
                    <td className="p-4 text-[#111111] bg-[#FDFBF5]">{row.aplusplus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. CORE QUALITY STANDARDS & EXCLUSIONS */}
      <section className="py-16 sm:py-20 bg-[#F4F4F4] border-b border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#666666] block mb-1">
              Engineering Execution
            </span>
            <h2 className="text-2xl sm:text-3xl font-black font-mono uppercase text-[#000000] tracking-tight mb-8">
              Core Material Quality &amp; Site Standards
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {QUALITY_STANDARDS.map((item, idx) => (
                <div key={idx} className="p-6 bg-white border border-[#E5E5E5]">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-[#000000] mb-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{item.title}</span>
                  </div>
                  <p className="text-xs text-[#555555] font-sans leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 sm:p-8 bg-white border border-[#000000]">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-[#000000] mb-4 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-[#d09a40]" />
              <span>Standard Exclusions (Subject to Final BOQ)</span>
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-[#444444] font-sans">
              {EXCLUSIONS.map((ex, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#d09a40] font-bold">•</span>
                  <span>{ex}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. MILESTONE PAYMENT SCHEDULE */}
      <section className="py-16 sm:py-20 bg-[#FEFEFE] border-b border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#666666] block mb-1">
              Transparent Stage Billing
            </span>
            <h2 className="text-2xl sm:text-3xl font-black font-mono uppercase text-[#000000] tracking-tight">
              Milestone Payment Schedule (2,650 Sq. Ft.)
            </h2>
            <p className="text-xs sm:text-sm text-[#555555] mt-2 font-sans">
              Payments are released against verified on-site construction stages and adjust proportionally with your final signed BOQ.
            </p>
          </div>

          <div className="overflow-x-auto border border-[#000000]">
            <table className="w-full text-left border-collapse font-mono text-xs sm:text-sm">
              <thead>
                <tr className="uppercase text-xs">
                  <th className="p-4 bg-[#111111] text-white border-r border-[#333333]">Construction Milestone</th>
                  <th className="p-4 bg-[#111111] text-white border-r border-[#333333] text-center">Share</th>
                  <th className="p-4 bg-[#111111] text-white border-r border-[#333333] text-right">A+ Package (PKR)</th>
                  <th className="p-4 bg-[#9B6E24] text-white text-right">A++ Package (PKR)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E5E5]">
                {MILESTONES.map((m, idx) => (
                  <tr key={idx} className="bg-white hover:bg-[#FAFAFA]">
                    <td className="p-4 font-bold text-[#000000] border-r border-[#E5E5E5]">{m.stage}</td>
                    <td className="p-4 text-center text-[#555555] border-r border-[#E5E5E5]">{m.share}%</td>
                    <td className="p-4 text-right text-[#222222] border-r border-[#E5E5E5]">
                      {m.aplus.toLocaleString()}
                    </td>
                    <td className="p-4 text-right text-[#000000] bg-[#FDFBF5] font-semibold">
                      {m.aplusplus.toLocaleString()}
                    </td>
                  </tr>
                ))}
                <tr className="bg-[#F4F4F4] font-black text-[#000000] border-t-2 border-[#000000]">
                  <td className="p-4 border-r border-[#E5E5E5]">Total Estimated Investment*</td>
                  <td className="p-4 text-center border-r border-[#E5E5E5]">100%</td>
                  <td className="p-4 text-right border-r border-[#E5E5E5]">8,215,000</td>
                  <td className="p-4 text-right bg-[#F9F1DF]">11,925,000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE BOQ & PACKAGE BUILDER */}
      <div id="boq-builder" className="scroll-mt-20">
        <ConstructionPackageBuilder />
      </div>

      {/* 7. FLOOR PLANS PREVIEW */}
      <section className="py-16 sm:py-20 bg-[#FEFEFE] border-b border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#666666] block mb-1">
                Architecture Studio
              </span>
              <h2 className="text-2xl sm:text-3xl font-black font-mono uppercase text-[#000000] tracking-tight">
                Standardized 2D / 3D Floor Plans
              </h2>
              <p className="text-xs sm:text-sm text-[#555555] mt-1 font-sans">
                Cantonment Board &amp; RDA bylaw-compliant designs ready to pair with your grey structure or turnkey contract.
              </p>
            </div>
            <Link
              href="/floor-plans"
              className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#000000] hover:underline"
            >
              <span>View Full Floor Plans Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredPlans.map((plan) => (
              <FloorPlanCard key={plan.id} plan={plan} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. PLOT SAY GHAR TAK 20-EPISODE MASTERCLASS */}
      <ConstructionSeriesSection />

      {/* 9. DEDICATED CONSTRUCTION LEAD CAPTURE */}
      <section id="boq-inquiry" className="py-20 bg-[#0B0F19] text-white scroll-mt-20 border-b border-[#222222]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/20 border border-amber-500/40 rounded text-amber-400 font-mono text-[11px] uppercase tracking-widest mb-3">
              <Building2 className="w-3.5 h-3.5" />
              <span>3-Step Execution Process</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black font-mono uppercase tracking-tight text-white">
              Request Your Customized Final BOQ
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-300 font-sans max-w-xl mx-auto">
              Share your plot location, size, and drawing status to receive an itemized real-rate Bill of Quantities tailored to A+ or A++.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8 text-xs font-mono">
            <div className="p-3.5 bg-slate-900/80 border border-slate-800 rounded">
              <span className="text-amber-400 font-bold block">01. Site &amp; Drawing Review</span>
              <span className="text-slate-400 font-sans text-[11px]">Share plot location &amp; drawings</span>
            </div>
            <div className="p-3.5 bg-slate-900/80 border border-slate-800 rounded">
              <span className="text-amber-400 font-bold block">02. Final Itemized BOQ</span>
              <span className="text-slate-400 font-sans text-[11px]">Real-rate A+ or A++ schedule</span>
            </div>
            <div className="p-3.5 bg-slate-900/80 border border-slate-800 rounded">
              <span className="text-amber-400 font-bold block">03. Supervised Execution</span>
              <span className="text-slate-400 font-sans text-[11px]">Milestone billing &amp; QA oversight</span>
            </div>
          </div>

          <ConstructionLeadForm />
        </div>
      </section>

      {/* 10. BOTTOM BAR */}
      <section className="py-10 bg-[#0A0D14] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#d09a40]">
              Wah Cantt • Taxila • Islamabad Zone-2
            </div>
            <div className="text-lg font-bold font-mono mt-0.5">
              Speak Directly With Our Civil Engineering Desk
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="tel:+923218004186"
              className="px-5 py-3 border border-slate-700 text-white font-mono text-xs uppercase font-bold tracking-wider hover:bg-slate-800 inline-flex items-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Call Hotline</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-[#d09a40] text-black font-mono text-xs uppercase font-black tracking-wider hover:bg-amber-400 inline-flex items-center gap-2 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
