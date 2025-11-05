import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import Professor from "./professor.js";
import Disciplina from "./disciplina.js";

const Turma = sequelize.define("Turma", {
  nome: { type: DataTypes.STRING, allowNull: false },
});

Turma.belongsTo(Professor);
Turma.belongsTo(Disciplina);

export default Turma;
