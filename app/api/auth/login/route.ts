import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { gerarToken, validarSenha } from "@/lib/auth";

export async function POST(request: Request) {
  const body = await request.json();
  const { email, senha } = body ?? {};

  if (!email || !senha) {
    return NextResponse.json({ error: "Email e senha são obrigatórios" }, { status: 400 });
  }

  const advogado = await prisma.advogado.findUnique({ where: { email } });
  if (!advogado) {
    return NextResponse.json({ error: "Credenciais inválidas" }, { status: 401 });
  }

  const ok = await validarSenha(senha, advogado.senhaHash);
  if (!ok) {
    return NextResponse.json({ error: "Credenciais inválidas" }, { status: 401 });
  }

  const token = gerarToken({ advogadoId: advogado.id, email: advogado.email });

  return NextResponse.json({ token });
}
