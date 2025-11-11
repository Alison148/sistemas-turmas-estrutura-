// ====== IMPORTAÇÕES ======
import express from "express";
import cors from "cors";
import sqlite3 from "sqlite3";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import swaggerUi from "swagger-ui-express";
import { readFileSync } from "fs";

const swaggerDocument = JSON.parse(readFileSync("./openapi.json", "utf-8"));

// ====== CONFIGURAÇÃO ======
const app = express();
const PORT = 4000;
const SECRET = "helptech_secret";

// ====== MIDDLEWARES ======
app.use(cors());
app.use(express.json());

// ====== BANCO DE DADOS ======
const db = new sqlite3.Database("./database.db");

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT,
    email TEXT UNIQUE,
    senha TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS alunos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT,
    email TEXT,
    telefone TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS professores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT,
    email TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS disciplinas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT,
    descricao TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS turmas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT,
    id_professor INTEGER,
    id_disciplina INTEGER
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS matriculas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    id_aluno INTEGER,
    id_turma INTEGER
  )`);

  // Cria usuário admin padrão
  db.get("SELECT * FROM usuarios WHERE email = ?", ["admin@teste.com"], (err, user) => {
    if (!user) {
      const hash = bcrypt.hashSync("123456", 10);
      db.run("INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)", [
        "Administrador",
        "admin@teste.com",
        hash,
      ]);
      console.log("👤 Usuário admin criado: admin@teste.com / 123456");
    }
  });
});

// ====== SWAGGER UI ======
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// ====== JWT Middleware ======
function autenticarToken(req, res, next) {
  const token = req.headers["authorization"]?.split(" ")[1];
  if (!token) return res.status(401).json({ erro: "Token ausente" });

  jwt.verify(token, SECRET, (err, user) => {
    if (err) return res.status(403).json({ erro: "Token inválido" });
    req.user = user;
    next();
  });
}

// ====== ROTAS ======

// --- Login ---
app.post("/api/auth/login", (req, res) => {
  const { email, senha } = req.body;
  db.get("SELECT * FROM usuarios WHERE email = ?", [email], (err, user) => {
    if (!user) return res.status(400).json({ erro: "Usuário não encontrado" });
    if (!bcrypt.compareSync(senha, user.senha)) return res.status(400).json({ erro: "Senha incorreta" });

    const token = jwt.sign({ id: user.id, nome: user.nome, email: user.email }, SECRET, { expiresIn: "2h" });
    res.json({ token, user: { id: user.id, nome: user.nome, email: user.email } });
  });
});

// --- Alunos ---
app.get("/api/alunos", autenticarToken, (req, res) => {
  db.all("SELECT * FROM alunos", [], (err, rows) => res.json(rows));
});

app.post("/api/alunos", autenticarToken, (req, res) => {
  const { nome, email, telefone } = req.body;
  db.run("INSERT INTO alunos (nome, email, telefone) VALUES (?, ?, ?)", [nome, email, telefone], function (err) {
    res.status(201).json({ id: this.lastID, nome, email, telefone });
  });
});

app.put("/api/alunos/:id", autenticarToken, (req, res) => {
  const { id } = req.params;
  const { nome, email, telefone } = req.body;
  db.run("UPDATE alunos SET nome=?, email=?, telefone=? WHERE id=?", [nome, email, telefone, id], function (err) {
    res.json({ atualizado: this.changes > 0 });
  });
});

app.delete("/api/alunos/:id", autenticarToken, (req, res) => {
  const { id } = req.params;
  db.run("DELETE FROM alunos WHERE id=?", [id], function (err) {
    res.status(204).send();
  });
});

// --- Professores ---
app.get("/api/professores", autenticarToken, (req, res) => {
  db.all("SELECT * FROM professores", [], (err, rows) => res.json(rows));
});

app.post("/api/professores", autenticarToken, (req, res) => {
  const { nome, email } = req.body;
  db.run("INSERT INTO professores (nome, email) VALUES (?, ?)", [nome, email], function (err) {
    res.status(201).json({ id: this.lastID, nome, email });
  });
});

// --- Disciplinas ---
app.get("/api/disciplinas", autenticarToken, (req, res) => {
  db.all("SELECT * FROM disciplinas", [], (err, rows) => res.json(rows));
});

app.post("/api/disciplinas", autenticarToken, (req, res) => {
  const { nome, descricao } = req.body;
  db.run("INSERT INTO disciplinas (nome, descricao) VALUES (?, ?)", [nome, descricao], function (err) {
    res.status(201).json({ id: this.lastID, nome, descricao });
  });
});

// --- Turmas ---
app.get("/api/turmas", autenticarToken, (req, res) => {
  db.all(
    `SELECT t.id, t.nome, p.nome AS professor, d.nome AS disciplina
     FROM turmas t
     LEFT JOIN professores p ON p.id = t.id_professor
     LEFT JOIN disciplinas d ON d.id = t.id_disciplina`,
    [],
    (err, rows) => res.json(rows)
  );
});

app.post("/api/turmas", autenticarToken, (req, res) => {
  const { nome, id_professor, id_disciplina } = req.body;
  db.run("INSERT INTO turmas (nome, id_professor, id_disciplina) VALUES (?, ?, ?)", [nome, id_professor, id_disciplina], function (err) {
    res.status(201).json({ id: this.lastID, nome, id_professor, id_disciplina });
  });
});

// --- Matrículas ---
app.get("/api/matriculas", autenticarToken, (req, res) => {
  db.all(
    `SELECT m.id, a.nome AS aluno, t.nome AS turma
     FROM matriculas m
     LEFT JOIN alunos a ON a.id = m.id_aluno
     LEFT JOIN turmas t ON t.id = m.id_turma`,
    [],
    (err, rows) => res.json(rows)
  );
});

app.post("/api/matriculas", autenticarToken, (req, res) => {
  const { id_aluno, id_turma } = req.body;
  db.run("INSERT INTO matriculas (id_aluno, id_turma) VALUES (?, ?)", [id_aluno, id_turma], function (err) {
    res.status(201).json({ id: this.lastID, id_aluno, id_turma });
  });
});

// ====== SERVIDOR ======
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em: http://localhost:${PORT}`);
  console.log(`📘 Documentação Swagger: http://localhost:${PORT}/api-docs`);
});
