'use client';

import React, { useState } from 'react';
import { Send, MessageSquare, Lock, Sparkles } from 'lucide-react';

export function ConstructionLeadForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('Kohistan Enclave, Wah Cantt');
  const [plotSize, setPlotSize] = useState('5 Marla (2,650 Sq. Ft. Covered)');
  const [selectedPackage, setSelectedPackage] = useState('A+ Grey Structure (PKR 3,100 / Sq. Ft.)');
  const [drawingStatus, setDrawingStatus] = useState('Need Architectural Drawings');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedLead, setSubmittedLead] = useState<{ leadId: string; name: string } | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setErrorMsg('Please enter your name and WhatsApp / phone number.');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');

    try {
      const response = await fetch('/api/website/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          whatsapp: phone.trim(),
          email: email.trim() || undefined,
          societyId: 'construction-division',
          propertyType: 'CONSTRUCTION',
          size: plotSize,
          block: location,
          purpose: selectedPackage,
          paymentPreference: drawingStatus,
          requirement: `Construction BOQ Request: ${selectedPackage} — ${plotSize} in ${location}`,
          notes:
            notes.trim() ||
            `Drawing status: ${drawingStatus}. Submitted via Construction Division portal.`,
          leadSource: 'CONSTRUCTION_LANDING_PAGE',
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Unable to submit request.');
      }

      setSubmittedLead({ leadId: data.leadId || `CONST-${Date.now()}`, name: name.trim() });
    } catch (err: any) {
      console.error('Construction lead submission error:', err);
      setErrorMsg(err.message || 'Submission failed. Please connect directly via WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-900/95 border border-slate-700/80 rounded-xl p-6 sm:p-10 shadow-2xl">
      {submittedLead ? (
        <div className="text-center py-8 space-y-4">
          <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-500 text-emerald-400 rounded-full flex items-center justify-center mx-auto text-2xl">
            ✓
          </div>
          <h3 className="text-2xl font-bold font-mono uppercase text-white">
            BOQ Request Received
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 font-sans max-w-md mx-auto">
            Thank you, <strong className="text-white">{submittedLead.name}</strong>. Your construction inquiry is logged under reference{' '}
            <span className="font-mono text-amber-400">{submittedLead.leadId}</span> and assigned to our civil engineering desk.
          </p>
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={`https://wa.me/923218004186?text=${encodeURIComponent(
                `Hello Asad Land Holdings Construction Desk, I just requested a custom BOQ (Ref: ${submittedLead.leadId}) for ${selectedPackage}, ${plotSize} in ${location}. My name is ${submittedLead.name}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-mono font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 rounded transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Share Drawings on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setSubmittedLead(null);
                setName('');
                setPhone('');
                setEmail('');
                setNotes('');
              }}
              className="px-5 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono text-xs uppercase tracking-wider rounded transition-colors"
            >
              Submit Another Request
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="flex items-center gap-2 text-amber-400 font-mono text-[11px] uppercase tracking-widest mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Step 1 — Site & Drawing Review</span>
          </div>

          {errorMsg && (
            <div className="p-3 bg-red-950/80 border border-red-500/60 rounded text-red-200 text-xs font-mono">
              {errorMsg}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono uppercase text-slate-300 mb-1.5 font-bold">
                Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Tariq Mahmood"
                value={name}
                onChange={(e) => setName(e.target.value)}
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono uppercase text-slate-300 mb-1.5">
                Email Address (Optional)
              </label>
              <input
                type="email"
                placeholder="for finalized BOQ PDF delivery"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-700 text-white text-xs font-sans rounded focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-slate-300 mb-1.5 font-bold">
                Plot Location / Society
              </label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-3 bg-slate-950 border border-slate-700 text-white text-xs font-sans rounded focus:outline-none focus:border-amber-400"
              >
                <option value="Kohistan Enclave, Wah Cantt">Kohistan Enclave, Wah Cantt</option>
                <option value="New City Phase 2, Wah Cantt">New City Phase 2, Wah Cantt</option>
                <option value="Multi Gardens B-17, Islamabad">Multi Gardens B-17, Islamabad</option>
                <option value="Faisal Hills, Taxila">Faisal Hills, Taxila</option>
                <option value="Wah Cantt / Taxila (Other)">Wah Cantt / Taxila (Other)</option>
                <option value="Islamabad Zone-2 (Other)">Islamabad Zone-2 (Other)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-mono uppercase text-slate-300 mb-1.5">
                Plot Size
              </label>
              <select
                value={plotSize}
                onChange={(e) => setPlotSize(e.target.value)}
                className="w-full px-3 py-3 bg-slate-950 border border-slate-700 text-white text-xs font-sans rounded focus:outline-none focus:border-amber-400"
              >
                <option value="5 Marla (2,650 Sq. Ft. Covered)">5 Marla (2,650 Sq. Ft.)</option>
                <option value="7 / 8 Marla (Double Storey)">7 / 8 Marla</option>
                <option value="10 Marla (Double Storey)">10 Marla</option>
                <option value="1 Kanal (Luxury Villa)">1 Kanal</option>
                <option value="Custom / Commercial">Custom / Commercial</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-slate-300 mb-1.5">
                Construction Tier
              </label>
              <select
                value={selectedPackage}
                onChange={(e) => setSelectedPackage(e.target.value)}
                className="w-full px-3 py-3 bg-slate-950 border border-slate-700 text-white text-xs font-sans rounded focus:outline-none focus:border-amber-400"
              >
                <option value="A+ Grey Structure (PKR 3,100 / Sq. Ft.)">A+ Grey (PKR 3,100/sqft)</option>
                <option value="A++ Grey Structure (PKR 4,500 / Sq. Ft.)">A++ Grey (PKR 4,500/sqft)</option>
                <option value="A+ Luxury Turnkey Finishing">A+ Luxury Turnkey</option>
                <option value="Ultra-Executive Smart Villa">Ultra-Executive Villa</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-slate-300 mb-1.5">
                Drawings Status
              </label>
              <select
                value={drawingStatus}
                onChange={(e) => setDrawingStatus(e.target.value)}
                className="w-full px-3 py-3 bg-slate-950 border border-slate-700 text-white text-xs font-sans rounded focus:outline-none focus:border-amber-400"
              >
                <option value="Need Architectural Drawings">Need Drawings</option>
                <option value="Have Drawings Ready">Have Drawings Ready</option>
                <option value="Society Approval In Progress">Approval In Progress</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-slate-300 mb-1.5">
              Project Notes (Basement, Timeline, Plot Status)
            </label>
            <textarea
              rows={3}
              placeholder="e.g. Possessed 5 Marla plot in Block B, planning double storey + mumty, targeting start next month."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-4 py-3 bg-slate-950 border border-slate-700 text-white text-xs font-sans rounded focus:outline-none focus:border-amber-400"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 bg-[#d09a40] hover:bg-[#b8822e] text-[#000000] font-mono font-black text-sm uppercase tracking-wider rounded transition-all flex items-center justify-center gap-2 shadow-xl disabled:opacity-60"
          >
            {submitting ? (
              <>
                <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                <span>Submitting BOQ Request...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Request Itemized Final BOQ</span>
              </>
            )}
          </button>

          <div className="flex items-center justify-center gap-2 text-[11px] font-mono text-slate-400">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span>Free initial review. Final pricing strictly on signed BOQ.</span>
          </div>
        </form>
      )}
    </div>
  );
}
