import { createClient } from '@supabase/supabase-js';

// These should be set in the .env.local file.
// For now, we mock them to avoid throwing errors if they are missing during build,
// but they must be updated for actual functionality.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://mock-project.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'mock-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
