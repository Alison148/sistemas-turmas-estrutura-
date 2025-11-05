import Aluno from "../models/aluno.js";

export const listarAlunos = async (req, res) => {
  const alunos = await Aluno.findAll();
  res.json(alunos);
};

export const criarAluno = async (req, res) => {
  const aluno = await Aluno.create(req.body);
  res.json(aluno);
};

export const atualizarAluno = async (req, res) => {
  const { id } = req.params;
  await Aluno.update(req.body, { where: { id } });
  res.json({ mensagem: "Atualizado com sucesso" });
};

export const excluirAluno = async (req, res) => {
  const { id } = req.params;
  await Aluno.destroy({ where: { id } });
  res.json({ mensagem: "Excluído com sucesso" });
};
