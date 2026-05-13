import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export function getImageUrl(storagePath: string) {
  const { data } = supabase.storage
    .from("portfolio")
    .getPublicUrl(storagePath);
  return data.publicUrl;
}
