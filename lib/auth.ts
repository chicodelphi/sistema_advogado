import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret";

export async function hashSenha(senha: string) {
  return bcrypt.hash(senha, 10);
}

export async function validarSenha(senha: string, hash: string) {
  return bcrypt.compare(senha, hash);
}

export function gerarToken(payload: { advogadoId: string; email: string }) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}
