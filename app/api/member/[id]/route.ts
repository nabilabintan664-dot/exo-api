import { NextResponse } from "next/server";
import { supabase } from "../supabase";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_req: Request, { params }: Ctx) {
  const { id } = await params;
  const { data, error } = await supabase.from("member").select("*").eq("id", id).single();
  if (error) return NextResponse.json({ error: "Data tidak ditemukan" }, { status: 404 });
  return NextResponse.json(data);
}

export async function PUT(request: Request, { params }: Ctx) {
  const { id } = await params;
  const body = await request.json();
  if (!body.nama || !body.posisi) {
    return NextResponse.json({ error: "nama dan posisi wajib diisi" }, { status: 400 });
  }
  const { data, error } = await supabase
    .from("member")
    .update({ nama: body.nama, posisi: body.posisi })
    .eq("id", id)
    .select()
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const { id } = await params;
  const { error } = await supabase.from("member").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ pesan: "Data dihapus" });
}