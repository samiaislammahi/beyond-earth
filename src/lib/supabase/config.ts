export interface SupabasePublicConfig {
  url: string;
  key: string;
  configured: boolean;
}

export function getSupabaseConfig(): SupabasePublicConfig {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "";
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
    "";

  let validUrl = false;
  if (url) {
    try {
      const parsed = new URL(url);
      const isLocalLoopback =
        parsed.hostname === "localhost" ||
        parsed.hostname === "127.0.0.1" ||
        parsed.hostname === "[::1]";
      validUrl =
        parsed.protocol === "https:" ||
        (parsed.protocol === "http:" &&
          isLocalLoopback &&
          process.env.NODE_ENV !== "production");
    } catch {
      validUrl = false;
    }
  }

  return {
    url,
    key,
    configured: Boolean(validUrl && key.length > 10 && !url.includes("your-project-ref")),
  };
}
