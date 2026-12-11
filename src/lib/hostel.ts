import { LayoutDashboard, Users, BedDouble, FileText, Wallet, HandCoins, Receipt, ScanLine, UserRoundCheck, Wrench, Package, ChartNoAxesCombined, Sparkles, Settings } from 'lucide-react';

export type Language = 'en' | 'ne';
export const modules = [
  { slug: 'dashboard', en: 'Dashboard', ne: 'ड्यासबोर्ड', icon: LayoutDashboard, group: 'Overview' },
  { slug: 'residents', en: 'Residents', ne: 'बासिन्दाहरू', icon: Users, group: 'Management' },
  { slug: 'rooms', en: 'Blocks, Rooms & Beds', ne: 'ब्लक, कोठा र बेड', icon: BedDouble, group: 'Management' },
  { slug: 'billing', en: 'Billing & Invoices', ne: 'बिल र इनभ्वाइस', icon: FileText, group: 'Finance' },
  { slug: 'payments', en: 'Payments', ne: 'भुक्तानीहरू', icon: Wallet, group: 'Finance' },
  { slug: 'borrowed-money', en: 'Borrowed Money', ne: 'सापटी रकम', icon: HandCoins, group: 'Finance' },
  { slug: 'expenses', en: 'Expenses', ne: 'खर्चहरू', icon: Receipt, group: 'Finance' },
  { slug: 'receipt-scanner', en: 'Receipt Scanner', ne: 'रसिद स्क्यानर', icon: ScanLine, group: 'Finance' },
  { slug: 'staff', en: 'Staff & Salary', ne: 'कर्मचारी र तलब', icon: UserRoundCheck, group: 'Operations' },
  { slug: 'maintenance', en: 'Maintenance', ne: 'मर्मत सम्भार', icon: Wrench, group: 'Operations' },
  { slug: 'inventory', en: 'Inventory', ne: 'सामग्री', icon: Package, group: 'Operations' },
  { slug: 'reports', en: 'Reports', ne: 'प्रतिवेदनहरू', icon: ChartNoAxesCombined, group: 'Insights' },
  { slug: 'ai-assistant', en: 'AI Assistant', ne: 'एआई सहायक', icon: Sparkles, group: 'Insights' },
  { slug: 'settings', en: 'Settings', ne: 'सेटिङहरू', icon: Settings, group: 'Settings' },
] as const;
export type ModuleSlug = (typeof modules)[number]['slug'];
export const modulePaths = { dashboard: '/dashboard', residents: '/residents', rooms: '/rooms', billing: '/billing', payments: '/payments', 'borrowed-money': '/borrowed-money', expenses: '/expenses', 'receipt-scanner': '/receipt-scanner', staff: '/staff', maintenance: '/maintenance', inventory: '/inventory', reports: '/reports', 'ai-assistant': '/ai-assistant', settings: '/settings' } as const;
export const sampleBlocks = [
  { name: 'Block A', rooms: 12, beds: 48, occupied: 42, residents: 42, income: 336000, outstanding: 24000, expenses: 145000, salaries: 18000 },
  { name: 'Block B', rooms: 10, beds: 40, occupied: 30, residents: 30, income: 240000, outstanding: 16000, expenses: 117000, salaries: 12000 },
];
export function dashboardSample(block: string) {
  const selected = sampleBlocks.filter(b => block === 'all' || b.name === block);
  return selected.reduce((a, b) => ({ residents: a.residents + b.residents, beds: a.beds + b.beds, occupied: a.occupied + b.occupied, available: a.available + b.beds - b.occupied, income: a.income + b.income, outstanding: a.outstanding + b.outstanding, expenses: a.expenses + b.expenses, salaries: a.salaries + b.salaries }), { residents: 0, beds: 0, occupied: 0, available: 0, income: 0, outstanding: 0, expenses: 0, salaries: 0 });
}
export function pageHead(title: string) { return { meta: [{ title: `${title} | MeroHostel` }, { name: 'description', content: 'A simpler way to manage your hostel. Internal hostel management for owners and administrators in Kathmandu.' }, { property: 'og:title', content: `${title} | MeroHostel` }, { property: 'og:description', content: 'Your hostel, thoughtfully organised.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }] }; }
