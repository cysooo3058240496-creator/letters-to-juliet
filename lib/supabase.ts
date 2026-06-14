import { createClient } from "@supabase/supabase-js";
import type { Letter } from "@/lib/types";

type Database = {
  public: {
    Tables: {
      letters: {
        Row: Letter;
        Insert: {
          id?: string;
          slug: string;
          nickname?: string | null;
          category: string;
          content: string;
          reply?: string | null;
          is_public?: boolean;
          status?: "new" | "replied" | "archived";
          created_at?: string;
          replied_at?: string | null;
        };
        Update: Partial<Omit<Letter, "id" | "created_at">>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

export class MissingSupabaseConfigError extends Error {
  constructor() {
    super("Missing Supabase environment variables.");
  }
}

export function getSupabaseAdmin() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new MissingSupabaseConfigError();
  }

  return createClient<Database>(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

export function isMissingSupabaseConfig(error: unknown) {
  return error instanceof MissingSupabaseConfigError;
}
