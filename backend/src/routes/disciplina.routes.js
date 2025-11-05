import express from "express";
import {
  listarDisciplinas,
  criarDisciplina,
  atualizarDisciplina,
  excluirDisciplina,
} from "../controllers/disciplina.controller.js";
import { verificarToken } from "../middleware/auth.js";

const router = express.Router();

router.get("/", verificarToken, listarDisciplinas);
router.post("/", verificarToken, criarDisciplina);
router.put("/:id", verificarToken, atualizarDisciplina);
router.delete("/:id", verificarToken, excluirDisciplina);

export default router;
