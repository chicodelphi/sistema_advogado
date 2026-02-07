import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { enviarEmailAudiencia } from "@/lib/email";

export async function POST(request: Request) {
  const body = await request.json();
  const {
    advogadoId,
    processoId,
    titulo,
    descricao,
    dataHoraInicio,
    dataHoraFim,
    local,
    emailNotificacao
  } = body ?? {};

  if (!advogadoId || !titulo || !dataHoraInicio || !dataHoraFim || !local || !emailNotificacao) {
    return NextResponse.json({ error: "Campos obrigatórios ausentes" }, { status: 400 });
  }

  const compromisso = await prisma.compromisso.create({
    data: {
      advogadoId,
      processoId,
      tipo: "AUDIENCIA",
      titulo,
      descricao,
      dataHoraInicio: new Date(dataHoraInicio),
      dataHoraFim: new Date(dataHoraFim),
      local,
      emailNotificacao
    }
  });

  let status: "SENT" | "FAILED" = "SENT";
  let corpo = "";
  let enviadoEm: Date | null = new Date();

  try {
    const email = await enviarEmailAudiencia({
      to: emailNotificacao,
      data: new Date(dataHoraInicio).toISOString(),
      processo: processoId ?? null,
      local,
      observacoes: descricao
    });
    corpo = email.text;
  } catch (error) {
    status = "FAILED";
    corpo = `Falha ao enviar e-mail: ${(error as Error).message}`;
    enviadoEm = null;
  }

  await prisma.notificacaoEmail.create({
    data: {
      compromissoId: compromisso.id,
      emailDestinatario: emailNotificacao,
      assunto: "Audiência agendada",
      corpo,
      enviadoEm,
      status
    }
  });

  return NextResponse.json({ compromisso, emailStatus: status });
}
