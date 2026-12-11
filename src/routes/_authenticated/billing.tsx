import { createFileRoute } from '@tanstack/react-router';
import { ModulePage } from '@/components/hostel/module-page';
import { pageHead } from '@/lib/hostel';
export const Route = createFileRoute('/_authenticated/billing')({
  head: () => pageHead('Billing & Invoices'),
  component: () => <ModulePage slug="billing" />,
});
