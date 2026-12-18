import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/virtual-lab";
  const safeNext = next.startsWith("/") && !next.startsWith("//") ? next : "/virtual-lab";

  if (code) {
    const supabase = await createClient();
    if (supabase) {
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (!error) {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (user) {
          const metaName =
            typeof user.user_metadata?.full_name === "string" &&
            user.user_metadata.full_name.trim().length > 0
              ? user.user_metadata.full_name.trim()
              : (user.email?.split("@")[0] ?? "Researcher");
          const metaInstitution =
            typeof user.user_metadata?.institution === "string"
              ? user.user_metadata.institution.trim()
              : "";
          await supabase.from("profiles").upsert(
            {
              id: user.id,
              full_name: metaName,
              institution: metaInstitution,
            },
            { onConflict: "id", ignoreDuplicates: true }
          );
        }
        return NextResponse.redirect(`${origin}${safeNext}`);
      }
    }
  }

  return NextResponse.redirect(`${origin}/auth?error=auth_callback_failed`);
}
