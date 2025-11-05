import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const usuarioDemo = {
  email: "admin@teste.com",
  senhaHash: bcrypt.hashSync("123456", 8),
};

export const login = async (req, res) => {
  const { email, senha } = req.body;

  if (email !== usuarioDemo.email)
    return res.status(400).json({ erro: "Usuário não encontrado" });

  const senhaValida = bcrypt.compareSync(senha, usuarioDemo.senhaHash);
  if (!senhaValida)
    return res.status(400).json({ erro: "Senha incorreta" });

  const token = jwt.sign({ email }, "segredo123", { expiresIn: "1h" });
  res.json({ token });
};
