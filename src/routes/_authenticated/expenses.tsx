import { createFileRoute } from '@tanstack/react-router';
import { ModulePage } from '@/components/hostel/module-page';
import { pageHead } from '@/lib/hostel';
export const Route = createFileRoute('/_authenticated/expenses')({
  head: () => pageHead('Expenses'),
  component: () => <ModulePage slug="expenses" />,
});
