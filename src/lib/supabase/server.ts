import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { getSupabaseConfig } from "./config";

export async function createClient() {
  const { url, key, configured } = getSupabaseConfig();
  if (!configured) {
    return null;
  }

  const cookieStore = await cookies();

  return createServerClient(url, key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        } catch {
          // Called from a Server Component; cookie writes are handled in src/proxy.ts
        }
      },
    },
  });
}

export async function getVerifiedClaims() {
  const supabase = await createClient();
  if (!supabase) return null;

  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims) {
    return null;
  }
  return data.claims;
}

export function isAdminFromClaims(
  claims: Record<string, unknown> | null | undefined
): boolean {
  if (!claims) return false;
  const appMeta = claims.app_metadata as Record<string, unknown> | undefined;
  return appMeta?.role === "admin";
}
