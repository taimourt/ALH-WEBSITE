import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Scale, AlertCircle, Mail, Phone, MapPin, ShieldCheck, ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/website/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Terms of Service & Advisory | Asad Land Holdings',
  description:
    'Terms of Service and Advisory governing use of the Asad Land Holdings website, real estate listings, construction BOQ estimates, calculators, and brokerage engagements.',
};

const LAST_UPDATED = 'December 23, 2026';

const SECTIONS = [
  { id: 'acceptance', title: '1. Acceptance of Terms' },
  { id: 'scope', title: '2. Scope of Services' },
  { id: 'pricing-disclaimer', title: '3. Listings, Rates & Availability' },
  { id: 'construction-boq', title: '4. Construction Packages & BOQ Estimates' },
  { id: 'calculators-ai', title: '5. Calculators, Taxes & AI Assistant' },
  { id: 'due-diligence', title: '6. Client Verification & Agreements' },
  { id: 'intellectual-property', title: '7. Intellectual Property' },
  { id: 'acceptable-use', title: '8. Acceptable Website Use' },
  { id: 'third-party-links', title: '9. Third-Party Links & External Content' },
  { id: 'liability', title: '10. Limitation of Liability' },
  { id: 'governing-law', title: '11. Governing Law & Jurisdiction' },
  { id: 'updates-contact', title: '12. Changes & Contact Details' },
];

export default function TermsOfServicePage() {
  return (
    <div className="bg-[#FEFEFE] text-[#000000] min-h-screen">
      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
        <Breadcrumbs items={[{ label: 'Terms of Service' }]} />
      </div>

      {/* Header Banner */}
      <section className="bg-[#0A0D14] text-[#FEFEFE] border-b border-[#222222]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#d09a40]/20 border border-[#d09a40]/50 text-amber-400 font-mono text-[11px] uppercase tracking-widest">
              <Scale className="w-4 h-4" />
              <span>Advisory & Website Terms</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black font-mono uppercase tracking-tight text-white">
              Terms of Service & Advisory
            </h1>

            <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed">
              These Terms of Service & Advisory (&ldquo;Terms&rdquo;) govern your access to and use of{' '}
              <span className="font-mono text-amber-400">asadlandholdings.com</span>, operated by{' '}
              <strong className="text-white">Asad Land Holdings</strong>, including all property listings, rate benchmarks, architectural floor plans, construction calculators, and advisory inquiries.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-[11px] font-mono text-slate-400 uppercase tracking-wider">
              <span>Last Updated: {LAST_UPDATED}</span>
              <span>•</span>
              <span>Wah Cantt • Taxila • Islamabad</span>
            </div>
          </div>
        </div>
      </section>

      {/* Body Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Table of Contents */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="border border-[#000000] bg-[#FAFAFA] p-6">
              <h2 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#000000] mb-4 pb-2 border-b border-[#E5E5E5]">
                Contents
              </h2>
              <nav aria-label="Terms of service sections" className="space-y-2 text-xs font-mono">
                {SECTIONS.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="block py-1 text-[#555555] hover:text-[#000000] hover:translate-x-0.5 transition-all"
                  >
                    {s.title}
                  </a>
                ))}
              </nav>
            </div>

            <div className="border border-[#E5E5E5] bg-[#F4F4F4] p-5 text-xs space-y-3">
              <div className="font-mono font-bold uppercase text-[#000000] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#d09a40]" />
                <span>Data Protection</span>
              </div>
              <p className="text-[#555555] font-sans leading-relaxed">
                Read how we handle inquiry data, cookies, and analytics on our platform.
              </p>
              <Link
                href="/privacy"
                className="inline-flex items-center gap-1.5 font-mono font-bold uppercase text-[11px] text-[#000000] hover:underline"
              >
                <span>Read Privacy Policy</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </aside>

          {/* Main Legal Content */}
          <div className="lg:col-span-8 space-y-10 text-sm text-[#333333] font-sans leading-relaxed">
            <section id="acceptance" className="scroll-mt-28 space-y-3 pb-8 border-b border-[#E5E5E5]">
              <h2 className="text-xl font-bold font-mono uppercase text-[#000000]">
                1. Acceptance of Terms
              </h2>
              <p>
                By browsing, accessing, or submitting any inquiry through this website, you confirm that you are legally capable of entering into a binding agreement and agree to comply with these Terms and our{' '}
                <Link href="/privacy" className="underline font-semibold text-[#000000]">
                  Privacy Policy
                </Link>
                . If you do not agree with any part of these Terms, please discontinue use of the website.
              </p>
            </section>

            <section id="scope" className="scroll-mt-28 space-y-3 pb-8 border-b border-[#E5E5E5]">
              <h2 className="text-xl font-bold font-mono uppercase text-[#000000]">
                2. Scope of Services
              </h2>
              <p>
                Asad Land Holdings provides real estate brokerage, market rate intelligence, site inspection coordination, overseas client facilitation, architectural planning, and residential/commercial construction advisory across Wah Cantt, Taxila, and Islamabad Zone-2 (including Kohistan Enclave, New City Phase 2, Multi Gardens B-17, and Faisal Hills).
              </p>
              <p>
                Content published on this website is provided for general informational and planning purposes only and does <strong>not</strong> constitute a binding offer, legal opinion, tax advice, or guaranteed financial return.
              </p>
            </section>

            <section id="pricing-disclaimer" className="scroll-mt-28 space-y-3 pb-8 border-b border-[#E5E5E5]">
              <h2 className="text-xl font-bold font-mono uppercase text-[#000000]">
                3. Listings, Market Rates & Availability
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Dynamic Inventory:</strong> Real estate plots, files, houses, and commercial units listed on the website are subject to prior sale, price revision, or withdrawal without advance notice.
                </li>
                <li>
                  <strong>Indicative Rate Indices:</strong> Transacted rate ranges, historical CAGR figures, rental yields, and internal ALH investment scorecards reflect proprietary advisory observations and past market conditions—they do not guarantee future appreciation or rental income.
                </li>
                <li>
                  <strong>Media & Renderings:</strong> Images, 3D elevations, floor plans, and vector sector maps are illustrative representations. Exact dimensions, boundaries, road widths, and on-ground conditions must be confirmed through physical demarcation and official society records.
                </li>
              </ul>
            </section>

            <section id="construction-boq" className="scroll-mt-28 space-y-3 pb-8 border-b border-[#E5E5E5]">
              <h2 className="text-xl font-bold font-mono uppercase text-[#000000]">
                4. Construction Packages & BOQ Estimates
              </h2>
              <div className="flex items-start gap-3 p-4 bg-[#FAFAFA] border border-[#E5E5E5] border-l-4 border-l-[#d09a40]">
                <AlertCircle className="w-5 h-5 text-[#d09a40] shrink-0 mt-0.5" />
                <p className="text-xs text-[#444444]">
                  All per-square-foot construction rates (including grey structure A+ and A++ packages, finishing tiers, and material quantity breakdowns) displayed on the website are <strong>indicative estimates</strong> only.
                </p>
              </div>
              <ul className="list-disc pl-5 space-y-2">
                <li>Final project pricing depends on prevailing market rates for steel, cement, bricks, and finishing materials, site-specific soil and excavation conditions, covered area calculations, and structural design complexity.</li>
                <li>Standard exclusions—such as soil testing fees, RDA/CDA/Cantt Board drawing approval charges, deep excavation beyond standard depth, basements, utility demand notices, and external water boring—apply unless expressly included in a signed contract.</li>
                <li>Binding scope, material brand schedules, milestone billing, and timelines are governed <strong>strictly by the final approved Bill of Quantities (BOQ) and executed written construction agreement</strong>.</li>
              </ul>
            </section>

            <section id="calculators-ai" className="scroll-mt-28 space-y-3 pb-8 border-b border-[#E5E5E5]">
              <h2 className="text-xl font-bold font-mono uppercase text-[#000000]">
                5. Calculators, Tax Estimates & AI Assistant
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Financial & Tax Tools:</strong> Our ROI, installment, appreciation, plot-size conversion, and Pakistan property transfer tax estimators (including FBR Advance Tax, Stamp Duty, TMA/Cantt Board fees, and CVT) are configurable planning aids. Actual government duties vary by prevailing federal/provincial Finance Acts, filer status, and official valuation tables.
                </li>
                <li>
                  <strong>Automated AI Assistant:</strong> Responses generated by our on-site chat assistant are automated informational summaries. Always confirm plot availability, final demand, NOC status, and legal terms directly with an authorized Asad Land Holdings advisor before making financial decisions.
                </li>
              </ul>
            </section>

            <section id="due-diligence" className="scroll-mt-28 space-y-3 pb-8 border-b border-[#E5E5E5]">
              <h2 className="text-xl font-bold font-mono uppercase text-[#000000]">
                6. Client Verification & Formal Agreements
              </h2>
              <p>
                Submitting a lead form or chatting on WhatsApp does not create a brokerage contract, reserve a plot, or lock in a price. No property sale, purchase, Power of Attorney (PoA) transfer, or construction mandate is binding until documented in writing and signed by the relevant parties.
              </p>
              <p>
                Clients are encouraged to independently verify original title deeds, Fard-e-Malkiat, allotment letters, No Demand Certificates (NDC), and relevant RDA/CDA/PHATA/Cantonment Board approvals prior to making payments. Payments should be executed exclusively through traceable banking instruments against official receipts—Asad Land Holdings is not liable for unauthorized cash payments made to unverified individuals.
              </p>
            </section>

            <section id="intellectual-property" className="scroll-mt-28 space-y-3 pb-8 border-b border-[#E5E5E5]">
              <h2 className="text-xl font-bold font-mono uppercase text-[#000000]">
                7. Intellectual Property
              </h2>
              <p>
                All original content on this website—including the Asad Land Holdings name, logo, &ldquo;Real Estate on Real Rates&rdquo; branding, editorial articles, proprietary rate indices, interactive layout designs, floor plan graphics, and video commentary—is owned by or licensed to Asad Land Holdings and protected under applicable intellectual property laws. You may not copy, scrape, republish, or commercially exploit website materials without prior written consent.
              </p>
            </section>

            <section id="acceptable-use" className="scroll-mt-28 space-y-3 pb-8 border-b border-[#E5E5E5]">
              <h2 className="text-xl font-bold font-mono uppercase text-[#000000]">
                8. Acceptable Website Use
              </h2>
              <p>When using our platform, you agree not to:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Submit false, fraudulent, or misleading contact information or impersonate another person.</li>
                <li>Use automated bots, scrapers, or scripts to extract listings, rate data, or contact details.</li>
                <li>Attempt to interfere with, probe, breach, or disrupt website security, APIs, or administrative portals.</li>
                <li>Post or transmit unlawful, defamatory, or malicious content through forms or chat tools.</li>
              </ul>
            </section>

            <section id="third-party-links" className="scroll-mt-28 space-y-3 pb-8 border-b border-[#E5E5E5]">
              <h2 className="text-xl font-bold font-mono uppercase text-[#000000]">
                9. Third-Party Links & External Content
              </h2>
              <p>
                This website links to third-party portals such as official housing society websites, developer websites, Google Maps, YouTube, and WhatsApp. Asad Land Holdings does not control, endorse, or assume responsibility for the accuracy, availability, or policies of external third-party platforms.
              </p>
            </section>

            <section id="liability" className="scroll-mt-28 space-y-3 pb-8 border-b border-[#E5E5E5]">
              <h2 className="text-xl font-bold font-mono uppercase text-[#000000]">
                10. Limitation of Liability
              </h2>
              <p>
                To the fullest extent permitted by applicable law, this website and its content are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of any kind. Asad Land Holdings, its founder, directors, employees, and advisors shall not be liable for any indirect, incidental, special, or consequential losses—including investment losses, market fluctuations, third-party developer delays, or temporary site unavailability—arising from reliance on website information or calculator outputs.
              </p>
            </section>

            <section id="governing-law" className="scroll-mt-28 space-y-3 pb-8 border-b border-[#E5E5E5]">
              <h2 className="text-xl font-bold font-mono uppercase text-[#000000]">
                11. Governing Law & Jurisdiction
              </h2>
              <p>
                These Terms are governed by and construed in accordance with the laws of the Islamic Republic of Pakistan. Any dispute arising out of or relating to the use of this website or these Terms shall be subject to the exclusive jurisdiction of the competent courts in Wah Cantt / Rawalpindi, Punjab, Pakistan, unless otherwise specified in a signed written contract between the parties.
              </p>
            </section>

            <section id="updates-contact" className="scroll-mt-28 space-y-4">
              <h2 className="text-xl font-bold font-mono uppercase text-[#000000]">
                12. Changes to Terms & Contact Details
              </h2>
              <p>
                We reserve the right to update or modify these Terms at any time by posting the revised version on this page with an updated &ldquo;Last Updated&rdquo; date. Continued use of the website signifies acceptance of the updated Terms.
              </p>
              <p>For questions regarding these Terms or any formal advisory agreement, please contact us:</p>

              <div className="border border-[#000000] bg-[#0A0D14] text-white p-6 space-y-3 font-mono text-xs">
                <div className="text-amber-400 uppercase tracking-widest font-bold">
                  Asad Land Holdings — Head Office
                </div>
                <div className="flex items-start gap-2.5 text-slate-300">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>Shop no 3, Hassan Heights, F Block, Wah Cantt, 47040, Pakistan</span>
                </div>
                <div className="flex items-center gap-2.5 text-slate-300">
                  <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                  <a href="mailto:info@asadlandholdings.com" className="hover:text-white underline">
                    info@asadlandholdings.com
                  </a>
                </div>
                <div className="flex items-center gap-2.5 text-slate-300">
                  <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                  <a href="tel:+923218004186" className="hover:text-white">
                    +92 321 8004186
                  </a>
                </div>
              </div>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
