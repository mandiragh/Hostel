import { createFileRoute } from '@tanstack/react-router';
import { Dashboard } from '@/components/hostel/dashboard';
import { pageHead } from '@/lib/hostel';
export const Route = createFileRoute('/_authenticated/dashboard')({
  validateSearch: (s: Record<string, unknown>): { block?: string } => typeof s['block'] === 'string' ? { block: s['block'] } : {},
  head: () => pageHead('Dashboard'),
  component: () => <Dashboard />,
});
