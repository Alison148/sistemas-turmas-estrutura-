import Matricula from "../models/matricula.js";
import Aluno from "../models/aluno.js";
import Turma from "../models/turma.js";

export const listarMatriculas = async (req, res) => {
  const matriculas = await Matricula.findAll({
    include: [Aluno, Turma],
  });
  res.json(matriculas);
};

export const criarMatricula = async (req, res) => {
  const matricula = await Matricula.create(req.body);
  res.json(matricula);
};

export const atualizarMatricula = async (req, res) => {
  const { id } = req.params;
  await Matricula.update(req.body, { where: { id } });
  res.json({ mensagem: "Matrícula atualizada com sucesso" });
};

export const excluirMatricula = async (req, res) => {
  const { id } = req.params;
  await Matricula.destroy({ where: { id } });
  res.json({ mensagem: "Matrícula excluída com sucesso" });
};
