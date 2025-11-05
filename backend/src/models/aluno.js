import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Aluno = sequelize.define("Aluno", {
  nome: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, unique: true, allowNull: false },
});

export default Aluno;
