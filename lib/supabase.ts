import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    '⚠️ Missing Supabase credentials!\n\n' +
    'Please follow these steps:\n' +
    '1. Copy .env.example to .env.local\n' +
    '2. Add your Supabase URL and anon key from your Supabase dashboard\n' +
    '3. Restart the dev server\n\n' +
    'See SETUP.md for detailed instructions.'
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
