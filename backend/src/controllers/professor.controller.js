import Professor from "../models/professor.js";

export const listarProfessores = async (req, res) => {
  const professores = await Professor.findAll();
  res.json(professores);
};

export const criarProfessor = async (req, res) => {
  const professor = await Professor.create(req.body);
  res.json(professor);
};

export const atualizarProfessor = async (req, res) => {
  const { id } = req.params;
  await Professor.update(req.body, { where: { id } });
  res.json({ mensagem: "Professor atualizado com sucesso" });
};

export const excluirProfessor = async (req, res) => {
  const { id } = req.params;
  await Professor.destroy({ where: { id } });
  res.json({ mensagem: "Professor excluído com sucesso" });
};
