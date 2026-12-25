import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { sanitizeInternalPath } from "@/lib/validations";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");
  const safeNext = sanitizeInternalPath(searchParams.get("next"), "/virtual-lab");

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
              ? user.user_metadata.full_name.trim().slice(0, 120)
              : (user.email?.split("@")[0] ?? "Researcher").slice(0, 120);
          const metaInstitution =
            typeof user.user_metadata?.institution === "string"
              ? user.user_metadata.institution.trim().slice(0, 160)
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
        return NextResponse.redirect(new URL(safeNext, request.url));
      }
    }
  }

  return NextResponse.redirect(
    new URL("/auth?error=auth_callback_failed", request.url)
  );
}
