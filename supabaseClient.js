import { createClient } from '@supabase/supabase-js';

// The URL and Key are now directly in this file
const supabaseUrl = 'https://giozppddsffjbybjdxsk.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdpb3pwcGRkc2ZmamJ5YmpkeHNrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc3NzEwMDIsImV4cCI6MjA3MzM0NzAwMn0.lRaKu7UNxurUatfMkq26ZXf6UkAHCdECoApIgIqdtkg'; // This should be your key

export const supabase = createClient(supabaseUrl, supabaseKey);