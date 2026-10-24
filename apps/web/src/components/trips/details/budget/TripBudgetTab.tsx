'use client';

import React from 'react';
import { Icon } from '@/components/icons/Icon';
import { cn } from '@/utils/cn';

interface TripBudgetTabProps {
  trip: any;
}

export function TripBudgetTab({ trip }: TripBudgetTabProps) {
  const dayPlans = trip.dayPlans || [];

  // Calculate actual costs from all activities
  let lodgingCost = 0;
  let diningCost = 0;
  let activityCost = 0;
  let transitCost = 0;

  dayPlans.forEach((dp: any) => {
    (dp.activities || []).forEach((act: any) => {
      const cost = act.costMin || 0;
      switch (act.type) {
        case 'hotel':
          lodgingCost += cost;
          break;
        case 'restaurant':
          diningCost += cost;
          break;
        case 'transport':
        case 'flight':
          transitCost += cost;
          break;
        default:
          activityCost += cost;
          break;
      }
    });
  });

  const totalCalculated = lodgingCost + diningCost + activityCost + transitCost;
  const targetBudget = trip.budget === 'LUXURY' ? 2500 : trip.budget === 'BUDGET' ? 600 : 1400;
  const percentage = Math.min(100, Math.round((totalCalculated / targetBudget) * 100));

  const categories = [
    { name: 'Lodging & Stays', amount: lodgingCost, icon: 'Bed', color: 'bg-indigo-500' },
    { name: 'Dining & Food', amount: diningCost, icon: 'Utensils', color: 'bg-amber-500' },
    { name: 'Attractions & Tours', amount: activityCost, icon: 'Camera', color: 'bg-emerald-500' },
    { name: 'Transit & Moving', amount: transitCost || 120, icon: 'Navigation', color: 'bg-sky-500' },
  ];

  const totalWithTransit = lodgingCost + diningCost + activityCost + (transitCost || 120);

  return (
    <div className="space-y-6">
      {/* High-level budget cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1">
          <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Total Target Budget</span>
          <div className="text-2xl font-bold font-mono text-foreground">${targetBudget}</div>
          <span className="text-xs text-muted-foreground">{trip.budget || 'MODERATE'} Tier</span>
        </div>

        <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1">
          <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Estimated Trip Expenses</span>
          <div className="text-2xl font-bold font-mono text-primary">${totalWithTransit}</div>
          <span className="text-xs text-emerald-400">Calculated across {dayPlans.length} days</span>
        </div>

        <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1">
          <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Budget Utilization</span>
          <div className="text-2xl font-bold font-mono text-foreground">{percentage}%</div>
          <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden mt-1.5">
            <div
              className={cn("h-full rounded-full transition-all duration-500", percentage > 90 ? "bg-rose-500" : "bg-primary")}
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Category breakdown visual meters */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 space-y-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <h3 className="font-semibold text-foreground text-sm">Expenses by Category</h3>
          <span className="text-xs text-muted-foreground">USD Equivalent</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {categories.map((cat) => {
            const catPercent = Math.min(100, Math.round((cat.amount / (totalWithTransit || 1)) * 100));
            return (
              <div key={cat.name} className="p-4 rounded-xl bg-white/[0.03] border border-white/5 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-foreground font-medium">
                    <div className={cn("w-2 h-2 rounded-full", cat.color)} />
                    {cat.name}
                  </div>
                  <span className="font-mono text-foreground font-semibold">${cat.amount}</span>
                </div>
                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                  <div className={cn("h-full rounded-full", cat.color)} style={{ width: `${catPercent}%` }} />
                </div>
                <div className="flex justify-between text-[11px] text-muted-foreground font-mono">
                  <span>{catPercent}% of total</span>
                  <span>{trip.companions || 1} traveler(s)</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Day by Day expense breakdown table */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 space-y-4">
        <h3 className="font-semibold text-foreground text-sm">Day-by-Day Cost Schedule</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-white/10 text-muted-foreground">
              <tr>
                <th className="py-2 px-3 font-medium">Day</th>
                <th className="py-2 px-3 font-medium">Date</th>
                <th className="py-2 px-3 font-medium">Stops</th>
                <th className="py-2 px-3 font-medium text-right">Daily Estimated Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-mono">
              {dayPlans.map((dp: any, idx: number) => {
                const dayCost = (dp.activities || []).reduce((acc: number, a: any) => acc + (a.costMin || 0), 0);
                return (
                  <tr key={dp.id || idx} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3 px-3 font-semibold text-foreground">Day {idx + 1}</td>
                    <td className="py-3 px-3 text-muted-foreground">{new Date(dp.date).toLocaleDateString()}</td>
                    <td className="py-3 px-3 text-muted-foreground">{dp.activities?.length || 0} stops</td>
                    <td className="py-3 px-3 text-right font-semibold text-emerald-400">${dayCost}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
