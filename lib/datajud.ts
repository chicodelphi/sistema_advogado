import axios from "axios";

const DATAJUD_BASE_URL = process.env.DATAJUD_BASE_URL || "https://api.cnj.jus.br/datajud"; // suposição
const DATAJUD_TOKEN = process.env.DATAJUD_TOKEN || "";

export type DataJudProcesso = {
  numero: string;
  classe?: string;
  assunto?: string;
  status?: string;
  dataDistribuicao?: string;
  ultimaMovimentacao?: {
    data?: string;
    descricao?: string;
  };
  partes?: { nome: string; tipo: string }[];
  movimentacoes?: { data: string; descricao: string; codigo?: string }[];
  tribunal?: string;
};

export async function buscarProcessosPorAdvogado(params: {
  nome: string;
  oabNumero: string;
  oabUf: string;
}) {
  if (!DATAJUD_TOKEN) {
    throw new Error("DATAJUD_TOKEN não configurado");
  }

  const payload = {
    advogado: {
      nome: params.nome,
      oab: params.oabNumero,
      uf: params.oabUf
    },
    tribunal: "TJRS"
  };

  const response = await axios.post(`${DATAJUD_BASE_URL}/processos/busca`, payload, {
    headers: {
      Authorization: `Bearer ${DATAJUD_TOKEN}`,
      "Content-Type": "application/json"
    },
    timeout: 15000
  });

  return response.data as { processos: DataJudProcesso[] };
}

export async function buscarMovimentacoes(numeroProcesso: string) {
  if (!DATAJUD_TOKEN) {
    throw new Error("DATAJUD_TOKEN não configurado");
  }

  const response = await axios.get(
    `${DATAJUD_BASE_URL}/processos/${encodeURIComponent(numeroProcesso)}/movimentacoes`,
    {
      headers: {
        Authorization: `Bearer ${DATAJUD_TOKEN}`,
        "Content-Type": "application/json"
      },
      timeout: 15000
    }
  );

  return response.data as { movimentacoes: DataJudProcesso["movimentacoes"] };
}
