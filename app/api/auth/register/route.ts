import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashSenha } from "@/lib/auth";

export async function POST(request: Request) {
  const body = await request.json();
  const { nome, oabNumero, oabUf, email, senha, telefone } = body ?? {};

  if (!nome || !oabNumero || !oabUf || !email || !senha) {
    return NextResponse.json({ error: "Campos obrigatórios ausentes" }, { status: 400 });
  }

  const senhaHash = await hashSenha(senha);

  const advogado = await prisma.advogado.create({
    data: {
      nome,
      oabNumero,
      oabUf,
      email,
      senhaHash,
      telefone
    }
  });

  return NextResponse.json({ id: advogado.id, email: advogado.email });
}
