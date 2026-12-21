import { NextResponse } from "next/server";
import { supabase } from "../supabase";
import { ambilUser, tidakLogin } from "../auth";

type Ctx = { params: Promise<{ id: string }> };

async function periksaPemilik(id: string, userId: string) {
  const { data } = await supabase
    .from("member")
    .select("user_id")
    .eq("id", id)
    .maybeSingle();
  if (!data) {
    return NextResponse.json({ error: "Data tidak ditemukan" }, { status: 404 });
  }
  if (data.user_id !== userId) {
    return NextResponse.json({ error: "Kamu tidak berhak mengubah data ini" }, { status: 403 });
  }
  return null;
}

export async function GET(request: Request, { params }: Ctx) {
  const user = await ambilUser(request);
  if (!user) return tidakLogin();
  const { id } = await params;
  const { data, error } = await supabase.from("member").select("*").eq("id", id).single();
  if (error || !data) return NextResponse.json({ error: "Data tidak ditemukan" }, { status: 404 });
  return NextResponse.json(data);
}

export async function PUT(request: Request, { params }: Ctx) {
  const user = await ambilUser(request);
  if (!user) return tidakLogin();
  const { id } = await params;
  const body = await request.json();
  if (!body.nama || !body.posisi) {
    return NextResponse.json({ error: "nama dan posisi wajib diisi" }, { status: 400 });
  }
  const ditolak = await periksaPemilik(id, user.id);
  if (ditolak) return ditolak;
  const { data, error } = await supabase
    .from("member")
    .update({ nama: body.nama, posisi: body.posisi })
    .eq("id", id)
    .select()
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function DELETE(request: Request, { params }: Ctx) {
  const user = await ambilUser(request);
  if (!user) return tidakLogin();
  const { id } = await params;
  const ditolak = await periksaPemilik(id, user.id);
  if (ditolak) return ditolak;
  const { error } = await supabase.from("member").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ pesan: "Data dihapus" });
}