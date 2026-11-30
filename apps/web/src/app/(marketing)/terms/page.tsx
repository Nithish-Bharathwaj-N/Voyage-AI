import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Terms of Service | ROAMIQ',
  description: 'ROAMIQ Terms of Service for India-wide travel planning and group collaboration.',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xs space-y-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-blue-600 hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to ROAMIQ</span>
        </Link>

        <div className="space-y-2 border-b border-slate-100 pb-6">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600">
            <ShieldCheck className="w-4 h-4" />
            <span>Legal &amp; Compliance</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900">Terms of Service</h1>
          <p className="text-xs text-slate-500">Last updated: November 2026 • ROAMIQ Travel Platform</p>
        </div>

        <div className="space-y-6 text-sm text-slate-600 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">1. Acceptance of Terms</h2>
            <p>
              By accessing or using ROAMIQ, you agree to be bound by these Terms of Service. ROAMIQ provides AI-assisted travel planning, destination guides across India, group expense splitting, and itinerary management tools.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">2. Travel Information &amp; Estimates</h2>
            <p>
              Destination timings, temple darshan hours, transit fares, weather forecasts (via Open-Meteo), and highway routing estimates (via OSRM) are provided for planning convenience. Travelers should verify seasonal permits (such as forest entry passes, Himalayan trek permits, or coastal zone clearances) directly with official state and central authorities prior to departure.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">3. Group Expense Splitting &amp; Settlements</h2>
            <p>
              ROAMIQ&apos;s Split the Amount calculator and UPI deep-links help groups calculate and initiate peer-to-peer settlements. ROAMIQ does not hold funds or act as a payment intermediary; all UPI transfers occur directly between participants&apos; banking apps.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">4. Contact</h2>
            <p>
              For business inquiries or support, contact <span className="font-semibold text-slate-900">support@roamiq.ai</span>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
