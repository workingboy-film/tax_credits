import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "https://sztfgpwmzbgbhvshowvq.supabase.co";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN6dGZncHdtemJnYmh2c2hvd3ZxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIyMjk0NTQsImV4cCI6MjA4NzgwNTQ1NH0.0nlZSDRCz9SKlBj1rFb7SZAxdhDz3k2yPHGFD-Kkco0";

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl as string, supabaseAnonKey as string)
  : null;
