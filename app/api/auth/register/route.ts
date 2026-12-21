import { NextResponse } from "next/server";
import { supabase } from "../../member/supabase";

export async function POST(request: Request) {
  const { email, password } = await request.json();
  if (!email || !password || password.length < 6) {
    return NextResponse.json(
      { error: "Email wajib diisi dan password minimal 6 karakter" },
      { status: 400 }
    );
  }
  const { error } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ pesan: "Akun berhasil dibuat, silakan login" }, { status: 201 });
}