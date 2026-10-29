import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';
import { AppLayout } from '@/components/layout/AppLayout';
import { PlannerSidebar } from '@/components/planner/sidebar/PlannerSidebar';
import { PlannerToolbar } from '@/components/planner/toolbar/PlannerToolbar';
import { PlannerShell } from '@/components/planner/shell/PlannerShell';
import { PlannerCanvas } from '@/components/planner/canvas/PlannerCanvas';
import { PlannerMapPanel } from '@/components/planner/map/PlannerMapPanel';
import { PlannerContextPanel } from '@/components/planner/context/PlannerContextPanel';
import { PlannerStatusBar } from '@/components/planner/status/PlannerStatusBar';

export default async function PlannerPage({
  searchParams,
}: {
  searchParams?: Promise<{ tripId?: string }>;
}) {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    redirect('/login');
  }

  const resolvedParams = searchParams ? await searchParams : {};
  const tripId = resolvedParams.tripId || 't-1';

  return (
    <div className="w-full h-full flex flex-col flex-1 overflow-hidden -m-4 md:-m-8 min-h-[calc(100vh-3.5rem)]">
      <PlannerToolbar />
      <div className="flex flex-1 min-h-0 overflow-hidden">
        <PlannerSidebar />
        <PlannerShell
          canvas={<PlannerCanvas tripId={tripId} />}
          map={<PlannerMapPanel />}
          contextPanel={<PlannerContextPanel />}
          statusBar={<PlannerStatusBar />}
        />
      </div>
    </div>
  );
}
