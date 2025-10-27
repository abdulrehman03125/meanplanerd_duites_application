


import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  'https://zslraarcejykngxenmhx.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpzbHJhYXJjZWp5a25neGVubWh4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE0MDQ4MTQsImV4cCI6MjA3Njk4MDgxNH0.-h6mdoiHr-W88imWRpn-WKtWon5YhzITIJDRUKc51fs'
)



// import { createClient } from '@supabase/supabase-js'

// const supabaseUrl = 'https://zslraarcejykngxenmhx.supabase.co'
// const supabaseKey = process.env.SUPABASE_KEY
// const supabase = createClient(supabaseUrl, supabaseKey)