import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  "https://ahwdnjcgxbgfkvlbjdtw.supabase.co",
  "PASTE_THE_ENTIRE_KEY_YOU_COPIED_HERE"
);

export { supabase };