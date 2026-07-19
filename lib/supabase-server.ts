// lib/supabase-server.ts
import { createClient } from "@supabase/supabase-js";

// Server-only client — uses the service_role key, never import this in a client component
export const supabaseServer = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: { persistSession: false },
  }
);