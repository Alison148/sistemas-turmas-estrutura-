import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Disciplina = sequelize.define("Disciplina", {
  nome: { type: DataTypes.STRING, allowNull: false },
  cargaHoraria: { type: DataTypes.INTEGER, allowNull: false },
});

export default Disciplina;
