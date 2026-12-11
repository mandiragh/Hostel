import { queryOptions } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
export const profileOptions = (userId: string) => queryOptions({ queryKey: ['profile', userId], queryFn: async () => { const { data, error } = await supabase.from('profiles').select('id, display_name, language').eq('id', userId).single(); if (error) throw error; return data; } });
export const blocksOptions = queryOptions({ queryKey: ['blocks'], queryFn: async () => { const { data, error } = await supabase.from('blocks').select('id, name, designation').order('name'); if (error) throw error; return data; } });
