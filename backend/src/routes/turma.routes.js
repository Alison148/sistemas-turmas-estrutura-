import express from "express";
import {
  listarTurmas,
  criarTurma,
  atualizarTurma,
  excluirTurma,
} from "../controllers/turma.controller.js";
import { verificarToken } from "../middleware/auth.js";

const router = express.Router();

router.get("/", verificarToken, listarTurmas);
router.post("/", verificarToken, criarTurma);
router.put("/:id", verificarToken, atualizarTurma);
router.delete("/:id", verificarToken, excluirTurma);

export default router;
