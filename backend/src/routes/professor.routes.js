import express from "express";
import {
  listarProfessores,
  criarProfessor,
  atualizarProfessor,
  excluirProfessor,
} from "../controllers/professor.controller.js";
import { verificarToken } from "../middleware/auth.js";

const router = express.Router();

router.get("/", verificarToken, listarProfessores);
router.post("/", verificarToken, criarProfessor);
router.put("/:id", verificarToken, atualizarProfessor);
router.delete("/:id", verificarToken, excluirProfessor);

export default router;
