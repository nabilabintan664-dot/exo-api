import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(request: Request) {
  const { email, password } = await request.json();
  if (!email || !password) {
    return NextResponse.json({ error: "Email dan password wajib diisi" }, { status: 400 });
  }
  const klien = createClient(
    process.env.SUPABASE_URL!,
    (process.env.SUPABASE_PUBLISHABLE_KEY ?? process.env.SUPABASE_SECRET_KEY)!,
    { auth: { persistSession: false, autoRefreshToken: false } }
  );
  const { data, error } = await klien.auth.signInWithPassword({ email, password });
  if (error || !data.session) {
    return NextResponse.json({ error: "Email atau password salah" }, { status: 401 });
  }
  return NextResponse.json({ token: data.session.access_token, email: data.user.email });
}