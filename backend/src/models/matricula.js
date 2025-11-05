import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import Aluno from "./aluno.js";
import Turma from "./turma.js";

const Matricula = sequelize.define("Matricula", {});

Matricula.belongsTo(Aluno);
Matricula.belongsTo(Turma);

export default Matricula;
