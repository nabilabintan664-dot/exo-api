import { NextResponse } from "next/server";
import { supabase } from "./supabase";
import { ambilUser, tidakLogin } from "./auth";

export async function GET(request: Request) {
  const user = await ambilUser(request);
  if (!user) return tidakLogin();
  const { data, error } = await supabase
    .from("member")
    .select("*")
    .or(`user_id.is.null,user_id.eq.${user.id}`)
    .order("id", { ascending: true });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const user = await ambilUser(request);
  if (!user) return tidakLogin();
  const body = await request.json();
  if (!body.nama || !body.posisi) {
    return NextResponse.json({ error: "nama dan posisi wajib diisi" }, { status: 400 });
  }
  const { data, error } = await supabase
    .from("member")
    .insert({ nama: body.nama, posisi: body.posisi, user_id: user.id })
    .select()
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}