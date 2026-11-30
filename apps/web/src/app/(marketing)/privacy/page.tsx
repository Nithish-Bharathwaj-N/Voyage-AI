import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Lock } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy | ROAMIQ',
  description: 'ROAMIQ Privacy Policy describing how travel plans and preferences are handled.',
};

export default function PrivacyPage() {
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
            <Lock className="w-4 h-4" />
            <span>Data Protection</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900">Privacy Policy</h1>
          <p className="text-xs text-slate-500">Last updated: November 2026 • ROAMIQ Travel Platform</p>
        </div>

        <div className="space-y-6 text-sm text-slate-600 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">1. Information We Collect</h2>
            <p>
              When you create an account on ROAMIQ, we store your email address, display name, and travel preferences to personalize itineraries, save trips, and sync your collections.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">2. Third-Party Open Services</h2>
            <p>
              ROAMIQ queries open meteorological and routing services (Open-Meteo and OSRM) using destination coordinates only—your personal identity is never transmitted to these services. Audio guides run locally on your device using your browser&apos;s Web Speech API.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">3. Your Controls</h2>
            <p>
              You can export your travel history, group expense statements, and calendar files anytime, or clear your local history from the History and Settings pages.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
