import { NextResponse } from "next/server";
import { supabase } from "./supabase";

export async function GET() {
  const { data, error } = await supabase
    .from("member")
    .select("*")
    .order("id", { ascending: true });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const body = await request.json();
  if (!body.nama || !body.posisi) {
    return NextResponse.json({ error: "nama dan posisi wajib diisi" }, { status: 400 });
  }
  const { data, error } = await supabase
    .from("member")
    .insert({ nama: body.nama, posisi: body.posisi })
    .select()
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}