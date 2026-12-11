import { Link, useNavigate, useRouterState } from '@tanstack/react-router';
import { useQueryClient } from '@tanstack/react-query';
import { useState, type ReactNode } from 'react';
import { Building2, ChevronDown, ChevronLeft, MapPin, Menu, X, ArrowUpRight, LogOut, ShieldCheck } from 'lucide-react';
import { modules, modulePaths, type ModuleSlug } from '@/lib/hostel';
import { useLanguage } from './language';
import { supabase } from '@/integrations/supabase/client';
export function Brand({ compact = false }: { compact?: boolean }) { return <div className="brand"><span className="brand-mark"><Building2 size={25} strokeWidth={1.7} /></span>{!compact && <span>Mero<span className="brand-soft">Hostel</span><small>YOUR HOSTEL, ORGANISED.</small></span>}</div>; }
export function Shell({ children, active = 'dashboard', preview = false }: { children: ReactNode; active?: ModuleSlug; preview?: boolean }) {
  const { language, setLanguage, t } = useLanguage();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  useRouterState({ select: s => s.location.pathname });
  async function logout() { await queryClient.cancelQueries(); queryClient.clear(); await supabase.auth.signOut(); await navigate({ to: '/auth', replace: true }); }
  const item = modules.find(m => m.slug === active) ?? modules[0];
  return <div className={`app-shell ${collapsed ? 'is-collapsed' : ''}`}>
    {mobileOpen && <button className="sidebar-backdrop" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
    <aside className={`app-sidebar ${mobileOpen ? 'mobile-open' : ''}`}>
      <div className="sidebar-brand"><Brand compact={collapsed} /><button className="mobile-close icon-button" aria-label="Close menu" onClick={() => setMobileOpen(false)}><X size={20} /></button></div>
      <div className="hostel-selector"><span className="hostel-avatar"><Building2 size={19} /></span>{!collapsed && <div><strong>{t('My Hostel', 'मेरो होस्टल')}</strong><span><MapPin size={10} /> Kathmandu, Nepal</span></div>}{!collapsed && <ChevronDown size={14} />}</div>
      <nav aria-label="Main navigation">{['Overview', 'Management', 'Finance', 'Operations', 'Insights', 'Settings'].map(group => <div className="nav-group" key={group}>{!collapsed && group !== 'Settings' && <p>{t(group, ({ Overview: 'अवलोकन', Management: 'व्यवस्थापन', Finance: 'वित्त', Operations: 'सञ्चालन', Insights: 'विश्लेषण' } as Record<string, string>)[group] ?? group)}</p>}{modules.filter(m => m.group === group).map(m => <Link key={m.slug} title={collapsed ? m[language] : undefined} className={`nav-link ${active === m.slug ? 'active' : ''}`} {...(preview ? m.slug === 'dashboard' ? { to: '/' as const } : { to: '/preview/$module' as const, params: { module: m.slug } } : { to: modulePaths[m.slug] })} onClick={() => setMobileOpen(false)}><m.icon size={18} strokeWidth={1.7} />{!collapsed && <span>{m[language]}</span>}{m.slug === 'ai-assistant' && !collapsed && <span className="soon-badge">{t('SOON', 'छिट्टै')}</span>}</Link>)}</div>)}</nav>
      <div className="sidebar-bottom">{!collapsed && <div className="private-note"><ShieldCheck size={16} /><div>{t('A little less work.', 'कम काम।')}<br/><span>{t('A lot more peace of mind.', 'बढी मनको शान्ति।')}</span></div></div>}<button className="collapse-control" onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}><ChevronLeft className={collapsed ? 'rotate-180' : ''} size={17} />{!collapsed && t('Collapse sidebar', 'साइडबार सानो बनाउनुहोस्')}</button></div>
    </aside>
    <div className="app-main"><header className="app-header"><div className="header-breadcrumb"><button className="mobile-menu icon-button" aria-label="Open menu" onClick={() => setMobileOpen(true)}><Menu size={22} /></button><Building2 size={17} /><span className="breadcrumb-hostel">{t('My Hostel', 'मेरो होस्टल')}</span><span className="breadcrumb-divider">/</span><strong>{item[language]}</strong></div><div className="header-tools"><div className="language-switch" aria-label="Interface language"><button aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button><button aria-pressed={language === 'ne'} onClick={() => setLanguage('ne')}>नेपाली</button></div><span className="header-separator"/>{preview ? <Link className="admin-profile" to="/auth"><span className="admin-avatar">A</span><span className="profile-text"><strong>{t('Administrator', 'प्रशासक')}</strong><small>{t('Sign in to manage', 'व्यवस्थापन गर्न लगइन')}</small></span><ArrowUpRight size={16} /></Link> : <button className="admin-profile" onClick={logout}><span className="admin-avatar">A</span><span className="profile-text"><strong>{t('Administrator', 'प्रशासक')}</strong><small>{t('Sign out', 'लगआउट')}</small></span><LogOut size={16} /></button>}</div></header>
      <main className="page-content">{children}</main><footer className="app-footer"><span>© {new Date().getFullYear()} MeroHostel</span><span>{t('Made for a well-managed home.', 'व्यवस्थित घरका लागि।')}<span className="footer-dot"/> Kathmandu, Nepal</span></footer>
    </div>
  </div>;
}
