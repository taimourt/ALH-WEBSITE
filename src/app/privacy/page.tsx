import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, Lock, Mail, Phone, MapPin, FileText, ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/website/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Privacy Policy | Asad Land Holdings',
  description:
    'Learn how Asad Land Holdings collects, uses, stores, and protects your personal information when you use our real estate portal, calculators, and advisory services.',
};

const LAST_UPDATED = 'December 23, 2026';

const SECTIONS = [
  { id: 'overview', title: '1. Overview & Commitment' },
  { id: 'information-collected', title: '2. Information We Collect' },
  { id: 'how-we-use', title: '3. How We Use Your Information' },
  { id: 'cookies-analytics', title: '4. Cookies, Local Storage & Analytics' },
  { id: 'third-parties', title: '5. Third-Party Services & Links' },
  { id: 'data-security', title: '6. Data Retention & Security' },
  { id: 'overseas-clients', title: '7. Overseas Clients & Transfers' },
  { id: 'your-rights', title: '8. Your Privacy Rights & Choices' },
  { id: 'policy-updates', title: '9. Changes to This Policy' },
  { id: 'contact', title: '10. Contact Our Privacy Desk' },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#FEFEFE] text-[#000000] min-h-screen">
      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
        <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />
      </div>

      {/* Header Banner */}
      <section className="bg-[#0A0D14] text-[#FEFEFE] border-b border-[#222222]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#d09a40]/20 border border-[#d09a40]/50 text-amber-400 font-mono text-[11px] uppercase tracking-widest">
              <ShieldCheck className="w-4 h-4" />
              <span>Legal & Data Protection</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black font-mono uppercase tracking-tight text-white">
              Privacy Policy
            </h1>

            <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed">
              This Privacy Policy explains how <strong className="text-white">Asad Land Holdings</strong> (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) collects, uses, stores, and protects personal information submitted through{' '}
              <span className="font-mono text-amber-400">asadlandholdings.com</span> and our related property advisory, construction, and communication channels.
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
              <nav aria-label="Privacy policy sections" className="space-y-2 text-xs font-mono">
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
                <FileText className="w-4 h-4 text-[#d09a40]" />
                <span>Related Legal Document</span>
              </div>
              <p className="text-[#555555] font-sans leading-relaxed">
                Please also review our Terms of Service & Advisory governing website use, pricing estimates, and brokerage/construction engagements.
              </p>
              <Link
                href="/terms"
                className="inline-flex items-center gap-1.5 font-mono font-bold uppercase text-[11px] text-[#000000] hover:underline"
              >
                <span>Read Terms of Service</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </aside>

          {/* Main Legal Content */}
          <div className="lg:col-span-8 space-y-10 text-sm text-[#333333] font-sans leading-relaxed">
            <section id="overview" className="scroll-mt-28 space-y-3 pb-8 border-b border-[#E5E5E5]">
              <h2 className="text-xl font-bold font-mono uppercase text-[#000000]">
                1. Overview & Commitment
              </h2>
              <p>
                Asad Land Holdings respects your privacy and is committed to handling your personal information responsibly and transparently. We collect only the information needed to respond to property inquiries, prepare construction estimates, arrange site visits, deliver advisory services, and improve our website.
              </p>
              <p>
                By accessing or using our website, submitting an inquiry form, using our calculators, or messaging us through linked channels (such as WhatsApp or email), you agree to the practices described in this Privacy Policy.
              </p>
            </section>

            <section id="information-collected" className="scroll-mt-28 space-y-3 pb-8 border-b border-[#E5E5E5]">
              <h2 className="text-xl font-bold font-mono uppercase text-[#000000]">
                2. Information We Collect
              </h2>
              <p>Depending on how you interact with our platform, we may collect:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Contact & Inquiry Details:</strong> Your full name, phone number, WhatsApp number, email address, and any message or notes you enter in our lead capture, contact, price-alert, valuation, or blueprint-download forms.
                </li>
                <li>
                  <strong>Property & Project Preferences:</strong> Preferred housing society (e.g., Kohistan Enclave, New City Phase 2, Multi Gardens B-17, Faisal Hills), block, plot size, budget range, purchase purpose, payment preference, and construction package selections.
                </li>
                <li>
                  <strong>Interactive Tool & Chat Inputs:</strong> Parameters entered into our ROI, installment, tax, or construction BOQ calculators, as well as messages submitted through our on-site AI assistant widget.
                </li>
                <li>
                  <strong>Technical & Usage Data:</strong> Browser type, device category, pages visited, referral source (including UTM campaign tags), approximate geographic region, and session interaction metrics collected via standard server logs and analytics tools.
                </li>
              </ul>
              <p className="text-xs text-[#666666] bg-[#FAFAFA] border-l-2 border-[#d09a40] p-3">
                We do <strong>not</strong> request or process credit card numbers, online banking passwords, or sensitive payment credentials through this website.
              </p>
            </section>

            <section id="how-we-use" className="scroll-mt-28 space-y-3 pb-8 border-b border-[#E5E5E5]">
              <h2 className="text-xl font-bold font-mono uppercase text-[#000000]">
                3. How We Use Your Information
              </h2>
              <p>We use the information we collect to:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Respond to inquiries and assign your request to our Wah Cantt, Taxila, Islamabad, or Overseas advisory desk.</li>
                <li>Send requested rate sheets, floor plans, architectural drawings, BOQ estimates, and property availability updates.</li>
                <li>Coordinate on-ground plot inspections, video walkthroughs, office meetings, and legal documentation reviews.</li>
                <li>Deliver price alerts or market insights you explicitly opted to receive.</li>
                <li>Maintain internal CRM records, prevent spam or misuse, and improve website performance and content relevance.</li>
                <li>Comply with applicable legal, tax, or regulatory obligations in Pakistan.</li>
              </ul>
              <p>
                <strong>We do not sell or rent your personal contact information</strong> to unrelated third-party data brokers or spam marketers.
              </p>
            </section>

            <section id="cookies-analytics" className="scroll-mt-28 space-y-3 pb-8 border-b border-[#E5E5E5]">
              <h2 className="text-xl font-bold font-mono uppercase text-[#000000]">
                4. Cookies, Local Storage & Analytics
              </h2>
              <p>Our website uses cookies and browser local storage to deliver core functionality and understand site traffic:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Google Analytics (GA4):</strong> We use Google Analytics (<code className="text-xs bg-[#F4F4F4] px-1.5 py-0.5 border border-[#E5E5E5]">G-CCCJ6MZW6C</code>) to measure aggregate site traffic, popular listings, and tool engagement. Google Analytics uses cookies and anonymized usage telemetry in accordance with Google&apos;s Privacy Policy.
                </li>
                <li>
                  <strong>Functional Local Storage:</strong> We store non-sensitive preferences locally in your browser—such as your selected display currency, property comparison list, and cached content settings—so the website loads smoothly across visits.
                </li>
              </ul>
              <p>
                You can disable cookies or clear local storage at any time through your browser settings, though some interactive features (such as saved comparisons or currency selection) may reset between visits.
              </p>
            </section>

            <section id="third-parties" className="scroll-mt-28 space-y-3 pb-8 border-b border-[#E5E5E5]">
              <h2 className="text-xl font-bold font-mono uppercase text-[#000000]">
                5. Third-Party Services & Links
              </h2>
              <p>
                We rely on trusted infrastructure providers to operate the website and communicate with clients:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Email & Notification Delivery:</strong> Inquiry details submitted through our forms are forwarded internally to our designated advisory mailboxes using transactional email delivery providers (such as Resend) and stored in our CRM/lead records.
                </li>
                <li>
                  <strong>WhatsApp & External Communication:</strong> Clicking WhatsApp buttons redirects you to WhatsApp (operated by Meta Platforms, Inc.), where communications are subject to WhatsApp&apos;s own privacy terms.
                </li>
                <li>
                  <strong>Embedded Media & Maps:</strong> Video walkthroughs (YouTube embeds) and external links (Google Maps, official housing society portals, or developer websites) operate independently and maintain their own privacy policies.
                </li>
              </ul>
            </section>

            <section id="data-security" className="scroll-mt-28 space-y-3 pb-8 border-b border-[#E5E5E5]">
              <h2 className="text-xl font-bold font-mono uppercase text-[#000000]">
                6. Data Retention & Security
              </h2>
              <div className="flex items-start gap-3 p-4 bg-[#F4F4F4] border border-[#E5E5E5]">
                <Lock className="w-5 h-5 text-[#000000] shrink-0 mt-0.5" />
                <p className="text-xs text-[#444444]">
                  We implement reasonable administrative and technical safeguards—including encrypted HTTPS connections and restricted internal access—to protect submitted data against unauthorized access, disclosure, or loss.
                </p>
              </div>
              <p>
                We retain inquiry and advisory records only for as long as necessary to fulfill the purpose for which they were collected, maintain ongoing client service, or satisfy legal, accounting, and dispute-resolution requirements. Note that no method of internet transmission or electronic storage is 100% secure.
              </p>
            </section>

            <section id="overseas-clients" className="scroll-mt-28 space-y-3 pb-8 border-b border-[#E5E5E5]">
              <h2 className="text-xl font-bold font-mono uppercase text-[#000000]">
                7. Overseas Clients & International Transfers
              </h2>
              <p>
                If you contact us from outside Pakistan (including the United Kingdom, United Arab Emirates, Saudi Arabia, United States, Canada, or Europe), please note that your inquiry information may be transferred to, stored in, and processed by our team in Pakistan and by our cloud service providers in other jurisdictions. By submitting your information, you consent to this transfer for the purpose of responding to your request.
              </p>
            </section>

            <section id="your-rights" className="scroll-mt-28 space-y-3 pb-8 border-b border-[#E5E5E5]">
              <h2 className="text-xl font-bold font-mono uppercase text-[#000000]">
                8. Your Privacy Rights & Choices
              </h2>
              <p>You may contact us at any time to:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Request access to the personal contact information we hold about you.</li>
                <li>Ask us to correct inaccurate or outdated details.</li>
                <li>Request deletion of your inquiry record (subject to any legal or transactional record-keeping obligations).</li>
                <li>Opt out of follow-up marketing messages, WhatsApp broadcasts, or price alerts.</li>
              </ul>
            </section>

            <section id="policy-updates" className="scroll-mt-28 space-y-3 pb-8 border-b border-[#E5E5E5]">
              <h2 className="text-xl font-bold font-mono uppercase text-[#000000]">
                9. Changes to This Policy
              </h2>
              <p>
                We may update this Privacy Policy periodically to reflect operational, technical, or regulatory changes. Any updates will be published on this page with an updated &ldquo;Last Updated&rdquo; date. Continued use of our website after changes are posted constitutes acceptance of the revised policy.
              </p>
            </section>

            <section id="contact" className="scroll-mt-28 space-y-4">
              <h2 className="text-xl font-bold font-mono uppercase text-[#000000]">
                10. Contact Our Privacy Desk
              </h2>
              <p>
                If you have questions about this Privacy Policy or wish to exercise any data request, please reach out directly:
              </p>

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
