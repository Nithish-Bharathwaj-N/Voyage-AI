import { redirect } from 'next/navigation';

export default function LegacyPlannerRedirect() {
  redirect('/ai/planner');
}
