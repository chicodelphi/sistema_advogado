# Sistema Advogado (Next.js + Prisma + PostgreSQL)

Projeto full-stack pronto para **Vercel** (build) e para **rodar localmente**.

## ✅ Pré-requisitos
- Node.js 18+
- Docker (opcional, para PostgreSQL local)

## 🔧 Variáveis de ambiente
Crie um arquivo `.env`:

```
DATABASE_URL=postgresql://advogado:advogado@localhost:5432/sistema_advogado
JWT_SECRET=super-secret
DATAJUD_BASE_URL=https://api.cnj.jus.br/datajud
DATAJUD_TOKEN=seu_token
SMTP_HOST=smtp.exemplo.com
SMTP_PORT=587
SMTP_USER=usuario
SMTP_PASS=senha
SMTP_FROM=notificacoes@exemplo.com
```

> **Observação:** `DATAJUD_BASE_URL` e endpoints são suposições técnicas, ajuste conforme documentação real do CNJ.

## ▶️ Rodar local (WindSurf)

```bash
npm install
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

## 🐳 Banco local com Docker

```bash
docker-compose up -d
```

## 🚀 Build para Vercel
Apenas rode:

```bash
npm run build
```

## 📌 Endpoints principais
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/processos/sincronizar`
- `GET /api/processos?advogadoId=...`
- `GET /api/processos/:id/movimentacoes`
- `POST /api/compromissos`
- `POST /api/compromissos/audiencias`
