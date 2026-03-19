import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://fdkhzkkqgorzqhccbppc.supabase.co';
const supabaseKey = 'sb_publishable_s3-sUBtnQEhIZ24m5ILXeA_aOjDXEEr'; // Anon key provided by user

export const supabase = createClient(supabaseUrl, supabaseKey);
