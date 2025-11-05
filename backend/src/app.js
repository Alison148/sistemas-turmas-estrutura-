import express from "express";
import cors from "cors";
import sequelize from "./config/db.js";
import { setupSwagger } from "./config/swagger.js";

// rotas
import alunoRoutes from "./routes/aluno.routes.js";
import professorRoutes from "./routes/professor.routes.js";
import turmaRoutes from "./routes/turma.routes.js";
import disciplinaRoutes from "./routes/disciplina.routes.js";
import matriculaRoutes from "./routes/matricula.routes.js";
import authRoutes from "./routes/auth.routes.js";

const app = express();
app.use(cors());
app.use(express.json());

// Swagger
setupSwagger(app);

// rotas da API
app.use("/api/alunos", alunoRoutes);
app.use("/api/professores", professorRoutes);
app.use("/api/turmas", turmaRoutes);
app.use("/api/disciplinas", disciplinaRoutes);
app.use("/api/matriculas", matriculaRoutes);
app.use("/api/auth", authRoutes);

// inicialização
const PORT = 4000;
sequelize.sync().then(() => {
  app.listen(PORT, () =>
    console.log(`🚀 API rodando em http://localhost:${PORT}`)
  );
});
