import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const advogadoId = searchParams.get("advogadoId");

  if (!advogadoId) {
    return NextResponse.json({ error: "advogadoId obrigatório" }, { status: 400 });
  }

  const processos = await prisma.processo.findMany({
    where: { advogadoId },
    orderBy: { updatedAt: "desc" }
  });

  return NextResponse.json({ processos });
}
