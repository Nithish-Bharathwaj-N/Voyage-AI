import React from 'react';
import Link from 'next/link';
import { Sparkles, Compass, ShieldCheck } from 'lucide-react';

interface AuthLayoutProps {
  children: React.ReactNode;
  quote?: string;
  author?: string;
}

export function AuthLayout({
  children,
  quote = 'ROAMIQ completely replaced my 20-tab spreadsheets. The spatial awareness when organizing days is mind-blowing.',
  author = 'Sarah Jenkins, Travel Blogger',
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen w-full grid lg:grid-cols-2 bg-slate-950 text-white relative overflow-hidden">
      {/* Subtle cosmic background glow */}
      <div className="pointer-events-none absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-indigo-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 right-1/3 w-[400px] h-[400px] rounded-full bg-sky-500/15 blur-[120px]" />

      {/* Left Column: Glassmorphic Auth Card */}
      <div className="relative z-10 flex flex-col justify-between p-6 sm:p-10 lg:p-14">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-sky-500 flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-black text-lg tracking-widest uppercase text-white">ROAMIQ</span>
          </Link>
          <Link
            href="/"
            className="text-xs font-medium text-slate-400 hover:text-white transition-colors"
          >
            ← Back to Home
          </Link>
        </div>

        <div className="my-auto w-full max-w-md mx-auto py-8">
          <div className="rounded-3xl bg-white/95 backdrop-blur-xl border border-white/20 p-6 sm:p-8 shadow-2xl text-slate-900">
            {children}
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            Isolated per-user workspace
          </span>
          <span>ROAMIQ AI · India</span>
        </div>
      </div>

      {/* Right Column: Cinematic Scenic Showcase */}
      <div className="hidden lg:flex relative overflow-hidden bg-slate-900 items-end p-12">
        <img
          src="/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fd%2Fdb%2FOoty_lake.jpg"
          alt="Scenic India"
          className="absolute inset-0 w-full h-full object-cover opacity-65 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-indigo-950/30" />

        <div className="relative z-10 max-w-lg space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-sky-300">
            <Compass className="w-3.5 h-3.5" />
            AI-Powered Travel Intelligence
          </div>
          <blockquote className="text-2xl font-medium leading-relaxed text-white/95">
            &ldquo;{quote}&rdquo;
          </blockquote>
          <p className="text-sm font-semibold tracking-wider uppercase text-sky-300/90">
            {author}
          </p>
        </div>
      </div>
    </div>
  );
}
