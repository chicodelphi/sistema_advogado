import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const body = await request.json();
  const {
    advogadoId,
    processoId,
    tipo,
    titulo,
    descricao,
    dataHoraInicio,
    dataHoraFim,
    local,
    emailNotificacao
  } = body ?? {};

  if (!advogadoId || !tipo || !titulo || !dataHoraInicio || !dataHoraFim || !local) {
    return NextResponse.json({ error: "Campos obrigatórios ausentes" }, { status: 400 });
  }

  const compromisso = await prisma.compromisso.create({
    data: {
      advogadoId,
      processoId,
      tipo,
      titulo,
      descricao,
      dataHoraInicio: new Date(dataHoraInicio),
      dataHoraFim: new Date(dataHoraFim),
      local,
      emailNotificacao
    }
  });

  return NextResponse.json({ compromisso });
}
