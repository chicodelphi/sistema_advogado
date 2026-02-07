import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(_request: Request, context: { params: { id: string } }) {
  const { id } = context.params;

  const movimentacoes = await prisma.movimentacao.findMany({
    where: { processoId: id },
    orderBy: { data: "desc" }
  });

  return NextResponse.json({ movimentacoes });
}
