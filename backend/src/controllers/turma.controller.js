import Turma from "../models/turma.js";
import Professor from "../models/professor.js";
import Disciplina from "../models/disciplina.js";

export const listarTurmas = async (req, res) => {
  const turmas = await Turma.findAll({
    include: [Professor, Disciplina],
  });
  res.json(turmas);
};

export const criarTurma = async (req, res) => {
  const turma = await Turma.create(req.body);
  res.json(turma);
};

export const atualizarTurma = async (req, res) => {
  const { id } = req.params;
  await Turma.update(req.body, { where: { id } });
  res.json({ mensagem: "Turma atualizada com sucesso" });
};

export const excluirTurma = async (req, res) => {
  const { id } = req.params;
  await Turma.destroy({ where: { id } });
  res.json({ mensagem: "Turma excluída com sucesso" });
};
