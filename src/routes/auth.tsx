import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useState, type FormEvent } from 'react';
import { ArrowRight, ArrowLeft, ShieldCheck, LockKeyhole } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { pageHead } from '@/lib/hostel';
import { Brand } from '@/components/hostel/shell';
import { useLanguage } from '@/components/hostel/language';
export const Route = createFileRoute('/auth')({ head: () => pageHead('Administrator sign in'), component: Auth });
function Auth() {
  const { t, language, setLanguage } = useLanguage();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [forgot, setForgot] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState(false);
  async function submit(e: FormEvent) {
    e.preventDefault(); setBusy(true); setMessage(''); setError(false);
    try {
      if (forgot) {
        const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
        if (error) throw error;
        setMessage(t('If this email belongs to an administrator, a password reset link will arrive shortly. Check your inbox and spam folder.', 'यो इमेल प्रशासकको भए पासवर्ड परिवर्तन गर्ने लिङ्क आउनेछ। इनबक्स र स्पाम हेर्नुहोस्।'));
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        await navigate({ to: '/dashboard' });
      }
    } catch { setError(true); setMessage(forgot ? t('We couldn’t send the reset link. Please try again later.', 'लिङ्क पठाउन सकिएन। पछि फेरि प्रयास गर्नुहोस्।') : t('We couldn’t sign you in. Check your email and password, and make sure your administrator account has been created.', 'लगइन भएन। इमेल र पासवर्ड जाँच गर्नुहोस् र प्रशासक खाता बनेको सुनिश्चित गर्नुहोस्।')); }
    finally { setBusy(false); }
  }
  return <div className="auth-layout"><section className="auth-story"><Brand/><div><div className="eyebrow">MERO HOSTEL. MERO GHAR.</div><h1>{t('A little less work. A lot more home.', 'कम काम। घरजस्तै आराम।')}</h1><p>{t('Your residents, rooms and everyday tasks — thoughtfully organised in one place.', 'बासिन्दा, कोठा र दैनिक कामहरू — एकै ठाउँमा व्यवस्थित।')}</p></div><footer>Kathmandu, Nepal · {t('For hostel owners and administrators', 'होस्टल मालिक र प्रशासकका लागि')}</footer></section><section className="auth-form-side"><div className="auth-language language-switch"><button aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button><button aria-pressed={language === 'ne'} onClick={() => setLanguage('ne')}>नेपाली</button></div><div className="auth-card"><span className="stat-icon tone-teal"><LockKeyhole size={21}/></span><h2>{forgot ? t('Forgot your password?', 'पासवर्ड बिर्सनुभयो?') : t('Welcome home.', 'स्वागत छ।')}</h2><p>{forgot ? t('We’ll send a secure link to your administrator email.', 'प्रशासक इमेलमा सुरक्षित लिङ्क पठाउनेछौँ।') : t('Sign in to take care of your hostel.', 'होस्टल व्यवस्थापन गर्न लगइन गर्नुहोस्।')}</p><form onSubmit={submit}><label>{t('Email address', 'इमेल ठेगाना')}<input type="email" autoComplete="email" placeholder="you@example.com" required value={email} onChange={e => setEmail(e.target.value)}/></label>{!forgot && <label>{t('Password', 'पासवर्ड')}<input type="password" autoComplete="current-password" placeholder={t('Enter your password', 'पासवर्ड लेख्नुहोस्')} required value={password} onChange={e => setPassword(e.target.value)}/></label>}<button className="auth-inline-link" type="button" onClick={() => { setForgot(!forgot); setMessage(''); }}>{forgot ? t('Back to sign in', 'लगइनमा फर्कनुहोस्') : t('Forgot password?', 'पासवर्ड बिर्सनुभयो?')}</button>{message && <div role={error ? 'alert' : 'status'} className={`auth-message ${error ? 'auth-error' : ''}`}>{message}</div>}<button type="submit" disabled={busy} className="primary-button">{busy ? t('Please wait…', 'पर्खनुहोस्…') : forgot ? t('Send reset link', 'लिङ्क पठाउनुहोस्') : t('Sign in', 'लगइन गर्नुहोस्')}<ArrowRight size={17}/></button></form><div className="auth-restriction"><ShieldCheck size={18}/><span>{t('Administrator access only. Accounts are created by the hostel owner; public registration is disabled.', 'प्रशासकलाई मात्र पहुँच। खाता होस्टल मालिकले बनाउनुहुन्छ; सार्वजनिक दर्ता बन्द छ।')}</span></div><Link className="auth-back" to="/"><ArrowLeft size={15}/>{t('Explore the sample dashboard', 'नमुना ड्यासबोर्ड हेर्नुहोस्')}</Link></div></section></div>;
}
