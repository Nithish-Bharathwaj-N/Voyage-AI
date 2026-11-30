'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { PlannerLayout } from '@/components/ai/planner/PlannerLayout';
import { PlannerLoading } from '@/components/ai/planner/PlannerLoading';
import { PlannerError, PlannerEmpty } from '@/components/ai/planner/PlannerEmpty';
import { PlannerSummary } from '@/components/ai/planner/PlannerSummary';
import { PlannerTimeline } from '@/components/ai/planner/PlannerTimeline';
import { PlannerInput } from '@/components/ai/planner/PlannerInput';
import { plannerRepository } from '@/lib/ai/planner/PlannerRepository';
import type { AITripPlan } from '@/lib/ai/planner/types';
import type { WorkflowState } from '@/lib/ai/workflows/types';

import { useTripStore } from '@/store/useTripStore';
import { toast } from 'sonner';
import Link from 'next/link';
import { Bookmark, Check, ArrowRight, ArrowLeft } from 'lucide-react';

export default function ActivePlannerPage() {
  const pathname = usePathname();
  const sessionId = pathname?.split('/').pop() || '';
  
  const [plan, setPlan] = useState<Partial<AITripPlan> | null>(null);
  const [status, setStatus] = useState<WorkflowState>('IDLE');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (!sessionId) return;
    
    const session = plannerRepository.getSession(sessionId);
    
    setTimeout(() => {
      setStatus(session.state);
      if (session.currentPlan) {
        setPlan(session.currentPlan);
      }
      if (session.state === 'FAILED') {
        setErrorMsg(session.error || 'Unknown error');
      }
    }, 0);

    const interval = setInterval(() => {
      setStatus(session.state);
      if (session.currentPlan) {
        setPlan({ ...session.currentPlan });
      }
      if (session.state === 'COMPLETED' || session.state === 'FAILED') {
        if (session.state === 'FAILED') setErrorMsg(session.error || 'Unknown error');
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [sessionId]);

  const handleSaveToTrips = () => {
    if (!plan) return;
    const newTripId = `trip_ai_${Date.now()}`;
    const destinationName = plan.tripName?.split(':')[0]?.replace('Roam ', '') || 'India';
    
    useTripStore.getState().addTrip({
      id: newTripId,
      title: plan.tripName || `${destinationName} AI Adventure`,
      destinationSlug: destinationName.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      coverImage: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fthumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F7%2F74%2FShore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg%2F1920px-Shore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg',
      status: 'upcoming',
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + (plan.days?.length || 3) * 86400000).toISOString(),
      budget: plan.estimatedCost || 12000,
      travelers: 2,
      lastEdited: new Date().toISOString(),
      notes: plan.summary || `AI Generated ${destinationName} itinerary.`,
      tags: ['AI Generated', 'India', plan.travelStyle || 'Cultural']
    });

    setIsSaved(true);
    toast.success('Itinerary saved to My Trips!', {
      description: `Your ${destinationName} journey is now live in your workspace.`,
      action: {
        label: 'View in Trips',
        onClick: () => window.location.href = '/trips'
      }
    });
  };

  const handleRefine = (query: string) => {
    console.log('Refining with query:', query);
    toast.info('Refining itinerary based on your preferences...');
  };

  const isGenerating = !['IDLE', 'COMPLETED', 'FAILED'].includes(status);

  return (
    <PlannerLayout sessionId={sessionId}>
      <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-6">
        {/* Navigation & Actions Top Bar */}
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10">
          <Link
            href="/ai/planner"
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>New AI Plan</span>
          </Link>

          {plan && (
            <div className="flex items-center gap-3">
              <button
                onClick={handleSaveToTrips}
                disabled={isSaved}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm shadow-md transition-all ${
                  isSaved
                    ? 'bg-emerald-600 text-white cursor-default'
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white active:scale-95'
                }`}
              >
                {isSaved ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                <span>{isSaved ? 'Saved to My Trips' : 'Save to My Trips'}</span>
              </button>

              <Link
                href="/trips"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition-colors"
              >
                <span>My Trips</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>

        {isGenerating && !plan && (
          <PlannerLoading />
        )}
        
        {status === 'FAILED' && (
          <PlannerError message={errorMsg} />
        )}
        
        {plan && (
          <div className="animate-in fade-in duration-500 space-y-6">
            <PlannerSummary plan={plan} />
            <PlannerTimeline plan={plan} />
            <PlannerInput onRefine={handleRefine} />
          </div>
        )}
      </div>
    </PlannerLayout>
  );
}
