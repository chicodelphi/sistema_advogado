import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { buscarProcessosPorAdvogado } from "@/lib/datajud";

export async function POST(request: Request) {
  const body = await request.json();
  const { advogadoId } = body ?? {};

  if (!advogadoId) {
    return NextResponse.json({ error: "advogadoId obrigatório" }, { status: 400 });
  }

  const advogado = await prisma.advogado.findUnique({ where: { id: advogadoId } });
  if (!advogado) {
    return NextResponse.json({ error: "Advogado não encontrado" }, { status: 404 });
  }

  const response = await buscarProcessosPorAdvogado({
    nome: advogado.nome,
    oabNumero: advogado.oabNumero,
    oabUf: advogado.oabUf
  });

  const processos = response.processos.filter((processo) => processo.tribunal === "TJRS" || !processo.tribunal);

  for (const processo of processos) {
    const saved = await prisma.processo.upsert({
      where: { numeroProcesso: processo.numero },
      update: {
        classe: processo.classe,
        assunto: processo.assunto,
        status: processo.status,
        dataDistribuicao: processo.dataDistribuicao ? new Date(processo.dataDistribuicao) : undefined,
        ultimaMovimentacaoData: processo.ultimaMovimentacao?.data ? new Date(processo.ultimaMovimentacao.data) : undefined,
        ultimaMovimentacaoDescricao: processo.ultimaMovimentacao?.descricao,
        advogadoId
      },
      create: {
        numeroProcesso: processo.numero,
        tribunal: "TJRS",
        classe: processo.classe,
        assunto: processo.assunto,
        status: processo.status,
        dataDistribuicao: processo.dataDistribuicao ? new Date(processo.dataDistribuicao) : undefined,
        ultimaMovimentacaoData: processo.ultimaMovimentacao?.data ? new Date(processo.ultimaMovimentacao.data) : undefined,
        ultimaMovimentacaoDescricao: processo.ultimaMovimentacao?.descricao,
        advogadoId
      }
    });

    if (processo.partes?.length) {
      await prisma.parte.deleteMany({ where: { processoId: saved.id } });
      await prisma.parte.createMany({
        data: processo.partes.map((parte) => ({
          processoId: saved.id,
          nome: parte.nome,
          tipo: parte.tipo
        }))
      });
    }

    if (processo.movimentacoes?.length) {
      for (const mov of processo.movimentacoes) {
        if (!mov.data) continue;
        await prisma.movimentacao.create({
          data: {
            processoId: saved.id,
            data: new Date(mov.data),
            descricao: mov.descricao,
            codigoEvento: mov.codigo
          }
        });
      }
    }
  }

  return NextResponse.json({ total: processos.length });
}
