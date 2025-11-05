import express from "express";
import {
  listarMatriculas,
  criarMatricula,
  atualizarMatricula,
  excluirMatricula,
} from "../controllers/matricula.controller.js";
import { verificarToken } from "../middleware/auth.js";

const router = express.Router();

router.get("/", verificarToken, listarMatriculas);
router.post("/", verificarToken, criarMatricula);
router.put("/:id", verificarToken, atualizarMatricula);
router.delete("/:id", verificarToken, excluirMatricula);

export default router;
