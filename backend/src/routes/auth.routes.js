import express from "express";
import { login } from "../controllers/auth.controller.js";

const router = express.Router();

// Rota pública de login
router.post("/login", login);

export default router;
