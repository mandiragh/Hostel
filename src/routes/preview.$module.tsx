import { createFileRoute, notFound } from '@tanstack/react-router';
import { modules, pageHead } from '@/lib/hostel';
import { ModulePage } from '@/components/hostel/module-page';
export const Route = createFileRoute('/preview/$module')({
  beforeLoad: ({ params }) => { if (!modules.some(m => m.slug === params.module && m.slug !== 'dashboard')) throw notFound(); },
  head: ({ params }) => pageHead(`${modules.find(m => m.slug === params.module)?.en ?? 'Module'} preview`),
  component: Preview,
});
function Preview() { const { module } = Route.useParams(); const found = modules.find(m => m.slug === module); return found ? <ModulePage slug={found.slug} preview /> : null; }
