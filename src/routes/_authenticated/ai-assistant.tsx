import { createFileRoute } from '@tanstack/react-router';
import { ModulePage } from '@/components/hostel/module-page';
import { pageHead } from '@/lib/hostel';
export const Route = createFileRoute('/_authenticated/ai-assistant')({
  head: () => pageHead('AI Assistant'),
  component: () => <ModulePage slug="ai-assistant" />,
});
