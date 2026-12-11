import { createFileRoute } from '@tanstack/react-router';
import { BlocksPage } from '@/components/hostel/blocks-page';
import { pageHead } from '@/lib/hostel';
import { blocksOptions } from '@/lib/profile';
export const Route = createFileRoute('/_authenticated/rooms')({
  loader: ({ context }) => context.queryClient.ensureQueryData(blocksOptions),
  errorComponent: () => <div className="auth-form-side min-h-screen"><p>We couldn’t load this page. Please refresh and try again.</p></div>,
  notFoundComponent: () => <p>Page not found.</p>,
  head: () => pageHead('Blocks, Rooms & Beds'),
  component: BlocksPage,
});
