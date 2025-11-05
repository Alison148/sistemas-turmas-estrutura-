# 🎓 Sistema de Turmas

Projeto desenvolvido para fins acadêmicos e práticos, com o objetivo de criar um **sistema completo de gerenciamento de turmas, alunos, professores e disciplinas**, utilizando tecnologias modernas de desenvolvimento web — **Angular no frontend** e **Node.js + Express no backend**, com banco de dados **MongoDB**.

---

## 🧠 Equipe de Desenvolvimento

| Nome                     | RA        |
|---------------------------|-----------|
| **Alison Antunes Miranda** | 2302431  |
| **Guilherme Caldeira Silva** | 2304035 |
| **Vitor Barreto Cury** | 2301741 |

📚 **Instituição:** UniAnchieta  

---

## 🚀 Tecnologias Utilizadas

### **Frontend**
- Angular 17
- TypeScript
- HTML5, CSS3, Bootstrap
- Consumo de API com HTTPClient

### **Backend**
- Node.js
- Express.js
- MongoDB com Mongoose
- Nodemon (ambiente de desenvolvimento)
- Dotenv (variáveis de ambiente)

---

## 📂 Estrutura do Projeto

sistema-turmas-estrutura-completa/
│
├── backend/ # API Node.js (Express + MongoDB)
│ ├── src/
│ │ ├── app.js # Arquivo principal do servidor
│ │ ├── routes/ # Rotas da aplicação
│ │ ├── controllers/ # Regras de negócio
│ │ ├── models/ # Modelos de dados (Aluno, Turma, Professor, etc.)
│ │ └── config/ # Conexão com o banco de dados
│ ├── package.json
│ ├── .env # Configuração do ambiente
│ └── README.md
│
├── frontend/ # Aplicação Angular
│ ├── src/
│ │ ├── app/
│ │ │ ├── components/ # Componentes principais
│ │ │ ├── services/ # Serviços que consomem a API
│ │ │ ├── app-routing.module.ts
│ │ │ └── app.component.ts/html/css
│ ├── angular.json
│ ├── package.json
│ └── README.md
│
├── docker-compose.yml (opcional)
└── README.md # Este arquivo

yaml
Copiar código

---

## ⚙️ Como Executar o Projeto

### 🧩 1. Clonar o repositório
```bash
git clone https://github.com/Alison148/sistema-turmas-estrutura-.git
cd sistema-turmas-estrutura-completa
⚙️ 2. Configurar o backend
bash
Copiar código
cd backend
npm install
Crie um arquivo .env dentro da pasta backend/ com o conteúdo:

env
Copiar código
PORT=4000
MONGO_URI=mongodb+srv://usuario:senha@cluster0.mongodb.net/sistema_turmas
JWT_SECRET=chave_super_secreta
Inicie o servidor:

bash
Copiar código
npm run dev
A API estará disponível em: http://localhost:4000

💻 3. Configurar o frontend
bash
Copiar código
cd frontend
npm install
ng serve
A aplicação estará disponível em: http://localhost:4200

🔗 Comunicação Frontend ↔ Backend
A integração é feita via HTTPClient no Angular, consumindo os endpoints do backend:

typescript
Copiar código
private baseUrl = 'http://localhost:4000';
🧮 Funcionalidades Principais
✅ Cadastro, listagem, edição e exclusão de:

Alunos

Professores

Disciplinas

Turmas

✅ Associação entre entidades (Aluno ↔ Turma, Professor ↔ Disciplina)
✅ Validação de dados e feedback visual
✅ Tema escuro e layout responsivo
✅ Estrutura pronta para uso com Docker

🧱 Rotas Principais da API
Método	Rota	Descrição
GET	/alunos	Lista todos os alunos
POST	/alunos	Cadastra um novo aluno
PUT	/alunos/:id	Atualiza um aluno
DELETE	/alunos/:id	Remove um aluno
GET	/turmas	Lista todas as turmas
POST	/turmas	Cria uma nova turma

🧰 Scripts Úteis
Comando	Descrição
npm run dev	Inicia o backend com nodemon
ng serve	Executa o frontend em modo de desenvolvimento
npm run build	Compila o frontend para produção
docker-compose up	Executa o projeto completo com Docker