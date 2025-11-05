import jwt from "jsonwebtoken";

// Middleware de autenticação
export function verificarToken(req, res, next) {
  // Token vem no cabeçalho: Authorization: Bearer <token>
  const authHeader = req.headers["authorization"];
  if (!authHeader)
    return res.status(403).json({ erro: "Token não fornecido" });

  const token = authHeader.split(" ")[1]; // separa o 'Bearer'

  try {
    const decoded = jwt.verify(token, "segredo123"); // chave usada no login
    req.user = decoded; // adiciona o usuário decodificado na requisição
    next(); // segue pra próxima função
  } catch (err) {
    return res.status(401).json({ erro: "Token inválido ou expirado" });
  }
}
