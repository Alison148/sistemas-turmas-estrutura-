import Disciplina from "../models/disciplina.js";

export const listarDisciplinas = async (req, res) => {
  const disciplinas = await Disciplina.findAll();
  res.json(disciplinas);
};

export const criarDisciplina = async (req, res) => {
  const disciplina = await Disciplina.create(req.body);
  res.json(disciplina);
};

export const atualizarDisciplina = async (req, res) => {
  const { id } = req.params;
  await Disciplina.update(req.body, { where: { id } });
  res.json({ mensagem: "Disciplina atualizada com sucesso" });
};

export const excluirDisciplina = async (req, res) => {
  const { id } = req.params;
  await Disciplina.destroy({ where: { id } });
  res.json({ mensagem: "Disciplina excluída com sucesso" });
};
