import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://kifztcytgssatadrsjsi.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtpZnp0Y3l0Z3NzYXRhZHJzanNpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU3NTgzOTUsImV4cCI6MjEwMTMzNDM5NX0.Oy6H79K1v5pfY8fzQdh8v64p0EBmH2M5AKO34i4y8qQ';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});