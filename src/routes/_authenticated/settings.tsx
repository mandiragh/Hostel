import { createFileRoute } from '@tanstack/react-router';
import { SettingsPage } from '@/components/hostel/settings-page';
import { pageHead } from '@/lib/hostel';
import { profileOptions } from '@/lib/profile';
export const Route = createFileRoute('/_authenticated/settings')({
  loader: ({ context }) => context.queryClient.ensureQueryData(profileOptions(context.user.id)),
  errorComponent: () => <div className="auth-form-side min-h-screen"><p>We couldn’t load this page. Please refresh and try again.</p></div>,
  notFoundComponent: () => <p>Page not found.</p>,
  head: () => pageHead('Settings'),
  component: SettingsPage,
});
