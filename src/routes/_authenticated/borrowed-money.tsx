import { createFileRoute } from '@tanstack/react-router';
import { ModulePage } from '@/components/hostel/module-page';
import { pageHead } from '@/lib/hostel';
export const Route = createFileRoute('/_authenticated/borrowed-money')({
  head: () => pageHead('Borrowed Money'),
  component: () => <ModulePage slug="borrowed-money" />,
});
