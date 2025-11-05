import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Professor = sequelize.define("Professor", {
  nome: { type: DataTypes.STRING, allowNull: false },
  especialidade: { type: DataTypes.STRING, allowNull: false },
});

export default Professor;
