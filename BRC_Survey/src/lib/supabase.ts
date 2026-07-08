import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Make Supabase optional - only create client if credentials are provided
export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export const isSupabaseConfigured = Boolean(supabase);

export interface SurveyResponse {
  id?: string;
  created_at?: string;
  name: string;
  email: string;
  organization: string;
  role: string;
  question_1_text: string;
  question_1_audio_url: string | null;
  question_2_text: string;
  question_2_audio_url: string | null;
  question_3_text: string;
  question_3_audio_url: string | null;
  question_4_text: string;
  question_4_audio_url: string | null;
}