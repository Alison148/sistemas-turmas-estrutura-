import express from "express";
import {
  listarAlunos,
  criarAluno,
  atualizarAluno,
  excluirAluno,
} from "../controllers/aluno.controller.js";
import { verificarToken } from "../middleware/auth.js";

const router = express.Router();

router.get("/", verificarToken, listarAlunos);
router.post("/", verificarToken, criarAluno);
router.put("/:id", verificarToken, atualizarAluno);
router.delete("/:id", verificarToken, excluirAluno);

export default router;
