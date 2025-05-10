
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ondbhjivtwojeddszuks.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9uZGJoaml2dHdvamVkZHN6dWtzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDY4ODA2NTgsImV4cCI6MjA2MjQ1NjY1OH0.zeWCXo-123x424tD8m7a8_SUU0nO8jHQgJspz64410o'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
