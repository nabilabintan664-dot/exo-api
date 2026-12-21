import { NextResponse } from "next/server";
import { supabase } from "./supabase";

export async function ambilUser(request: Request) {
  const header = request.headers.get("authorization") ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (!token) return null;
  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data.user) return null;
  return data.user;
}

export function tidakLogin() {
  return NextResponse.json({ error: "Token tidak ada atau tidak valid" }, { status: 401 });
}