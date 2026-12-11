import { useMutation, useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { useState, type FormEvent } from 'react';
import { getRouteApi } from '@tanstack/react-router';
import { Shell } from './shell';
import { useLanguage } from './language';
import { profileOptions } from '@/lib/profile';
import { supabase } from '@/integrations/supabase/client';
export function SettingsPage() {
  const { user } = getRouteApi('/_authenticated').useRouteContext();
  const { data } = useSuspenseQuery(profileOptions(user.id));
  const { t, setLanguage } = useLanguage(); const queryClient = useQueryClient();
  const [name, setName] = useState(data.display_name); const [language, setPreferred] = useState(data.language);
  const mutation = useMutation({ mutationFn: async () => { const { error } = await supabase.from('profiles').update({ display_name: name.trim(), language }).eq('id', user.id); if (error) throw error; }, onSuccess: () => { setLanguage(language === 'ne' ? 'ne' : 'en'); queryClient.invalidateQueries({ queryKey: ['profile', user.id] }); } });
  function submit(e: FormEvent) { e.preventDefault(); mutation.mutate(); }
  return <Shell active="settings"><section className="page-heading"><div><div className="eyebrow">MEROHOSTEL</div><h1>{t('Settings', 'सेटिङहरू')}</h1><p>{t('A little more personal. Your administrator profile.', 'तपाईंको प्रशासक प्रोफाइल।')}</p></div></section><form className="panel profile-form" onSubmit={submit}><h2>{t('Administrator profile', 'प्रशासक प्रोफाइल')}</h2><label>{t('Display name', 'देखाउने नाम')}<input value={name} maxLength={80} onChange={e => setName(e.target.value)}/></label><label>{t('Preferred language', 'रुचाइएको भाषा')}<select value={language} onChange={e => setPreferred(e.target.value)}><option value="en">English</option><option value="ne">नेपाली</option></select></label><button disabled={mutation.isPending} className="primary-button">{mutation.isPending ? t('Saving…', 'सुरक्षित गर्दै…') : t('Save preferences', 'रुचिहरू सुरक्षित गर्नुहोस्')}</button>{mutation.isSuccess && <p role="status" className="auth-message">{t('Your profile and language preference have been saved.', 'प्रोफाइल र भाषा सुरक्षित भयो।')}</p>}{mutation.isError && <p role="alert" className="auth-message auth-error">{t('We couldn’t save your profile. Please try again.', 'प्रोफाइल सुरक्षित भएन। फेरि प्रयास गर्नुहोस्।')}</p>}</form></Shell>;
}
