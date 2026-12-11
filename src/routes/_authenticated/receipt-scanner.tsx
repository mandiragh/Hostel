import { createFileRoute } from '@tanstack/react-router';
import { ModulePage } from '@/components/hostel/module-page';
import { pageHead } from '@/lib/hostel';
export const Route = createFileRoute('/_authenticated/receipt-scanner')({
  head: () => pageHead('Receipt Scanner'),
  component: () => <ModulePage slug="receipt-scanner" />,
});
