import { createClient } from '@supabase/supabase-js';


// Initialize Supabase client
// Using direct values from project configuration
const supabaseUrl = 'https://wiqiugpdprahglxgbdig.supabase.co';
const supabaseKey = 'sb_publishable_gSPZ1pRmJPavn0nGIcNHQw_sCwHLuQi';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };