import nodemailer from "nodemailer";

const SMTP_HOST = process.env.SMTP_HOST || "";
const SMTP_PORT = Number(process.env.SMTP_PORT || 587);
const SMTP_USER = process.env.SMTP_USER || "";
const SMTP_PASS = process.env.SMTP_PASS || "";
const SMTP_FROM = process.env.SMTP_FROM || "notificacoes@sistema.local";

export async function enviarEmailAudiencia(params: {
  to: string;
  data: string;
  processo: string | null;
  local: string;
  observacoes?: string | null;
}) {
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    throw new Error("SMTP não configurado");
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_PORT === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS
    }
  });

  const text = `Audiência agendada\nData: ${params.data}\nProcesso: ${params.processo ?? "Não informado"}\nLocal: ${params.local}\nObservações: ${params.observacoes ?? ""}`;

  await transporter.sendMail({
    to: params.to,
    from: SMTP_FROM,
    subject: "Audiência agendada",
    text
  });

  return { text };
}
