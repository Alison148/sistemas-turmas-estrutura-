# 🏗️ Arquitetura Docker - Sistema de Turmas

## Visão Geral da Arquitetura

```
┌─────────────────────────────────────────────────────────────────┐
│                         HOST MACHINE                             │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │              Docker Network (sistema_turmas_net)           │ │
│  │                                                             │ │
│  │  ┌──────────────────────┐      ┌──────────────────────┐   │ │
│  │  │   Frontend Container │      │  Backend Container   │   │ │
│  │  │                      │      │                      │   │ │
│  │  │   Angular 17         │◄─────┤   Node.js + Express │   │ │
│  │  │   Port: 4200         │ HTTP │   Port: 4000        │   │ │
│  │  │                      │      │                      │   │ │
│  │  │   Health Check:      │      │   Health Check:     │   │ │
│  │  │   wget localhost:4200│      │   API /api-docs     │   │ │
│  │  │                      │      │                      │   │ │
│  │  └──────────┬───────────┘      └──────────┬──────────┘   │ │
│  │             │                              │              │ │
│  │             │                              │              │ │
│  │             ▼                              ▼              │ │
│  │  ┌──────────────────────┐      ┌──────────────────────┐ │ │
│  │  │  Volume: Frontend    │      │  Volume: Backend     │ │ │
│  │  │  ./frontend:/app     │      │  ./backend:/app      │ │ │
│  │  │  /app/node_modules   │      │  /app/node_modules   │ │ │
│  │  │  /app/.angular       │      │                      │ │ │
│  │  └──────────────────────┘      └──────────┬──────────┘ │ │
│  │                                            │            │ │
│  │                                            ▼            │ │
│  │                                 ┌──────────────────────┐│ │
│  │                                 │  Volume: Database    ││ │
│  │                                 │  backend_db:/app/data││ │
│  │                                 │  (SQLite Persistent) ││ │
│  │                                 └──────────────────────┘│ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                                │
│  Exposed Ports:                                                │
│  ├─ localhost:4200 → Frontend Container:4200                  │
│  └─ localhost:4000 → Backend Container:4000                   │
└────────────────────────────────────────────────────────────────┘
```

## Componentes Detalhados

### 🎨 Frontend Container

**Base Image**: `node:20-alpine`  
**Working Directory**: `/usr/src/app`  
**Port**: `4200`

#### Volumes Montados:
- `./frontend:/usr/src/app` - Código fonte (hot reload)
- `/usr/src/app/node_modules` - Dependências isoladas
- `/usr/src/app/.angular` - Cache do Angular CLI

#### Variáveis de Ambiente:
```yaml
NODE_ENV: development
API_URL: http://localhost:4000
```

#### Health Check:
```bash
wget --no-verbose --tries=1 --spider http://localhost:4200
```
- Intervalo: 30s
- Timeout: 3s
- Start Period: 40s (tempo para Angular compilar)
- Retries: 3

#### Dependências:
- Aguarda backend estar saudável antes de iniciar

---

### ⚙️ Backend Container

**Base Image**: `node:20-alpine`  
**Working Directory**: `/app`  
**Port**: `4000`

#### Volumes Montados:
- `./backend:/app` - Código fonte (hot reload)
- `/app/node_modules` - Dependências isoladas
- `backend_db:/app/data` - Banco de dados persistente

#### Variáveis de Ambiente:
```yaml
NODE_ENV: development
PORT: 4000
```

#### Health Check:
```bash
node -e "require('http').get('http://localhost:4000/api-docs', ...)"
```
- Intervalo: 30s
- Timeout: 3s
- Start Period: 5s
- Retries: 3

#### Endpoints Expostos:
- `GET /api-docs` - Documentação Swagger
- `POST /api/auth/login` - Autenticação
- `GET /api/alunos` - Listar alunos
- `GET /api/professores` - Listar professores
- `GET /api/disciplinas` - Listar disciplinas
- `GET /api/turmas` - Listar turmas
- `GET /api/matriculas` - Listar matrículas

---

### 💾 Volume: backend_db

**Driver**: local  
**Mount Point**: `/app/data`  
**Conteúdo**: `database.db` (SQLite)

#### Persistência:
- Dados sobrevivem a reinicializações de containers
- Removido apenas com `docker compose down -v`

#### Estrutura do Banco:
```sql
usuarios
├── id (INTEGER PRIMARY KEY)
├── nome (TEXT)
├── email (TEXT UNIQUE)
└── senha (TEXT)

alunos
├── id (INTEGER PRIMARY KEY)
├── nome (TEXT)
├── email (TEXT)
└── telefone (TEXT)

professores
├── id (INTEGER PRIMARY KEY)
├── nome (TEXT)
└── email (TEXT)

disciplinas
├── id (INTEGER PRIMARY KEY)
├── nome (TEXT)
└── descricao (TEXT)

turmas
├── id (INTEGER PRIMARY KEY)
├── nome (TEXT)
├── id_professor (INTEGER)
└── id_disciplina (INTEGER)

matriculas
├── id (INTEGER PRIMARY KEY)
├── id_aluno (INTEGER)
└── id_turma (INTEGER)
```

---

### 🌐 Network: sistema_turmas_net

**Driver**: bridge  
**Tipo**: Custom bridge network

#### Características:
- Isolamento de rede
- Comunicação entre containers por nome
- DNS automático
- Segurança aprimorada

#### Comunicação:
```
Frontend → Backend: http://backend:4000
Backend → Frontend: http://frontend:4200
```

---

## Fluxo de Dados

### 1. Requisição do Usuário
```
Navegador → http://localhost:4200
    ↓
Docker Host Port 4200
    ↓
Frontend Container Port 4200
    ↓
Angular Application
```

### 2. Chamada de API
```
Angular Service
    ↓
HTTP Request → http://localhost:4000/api/*
    ↓
Docker Host Port 4000
    ↓
Backend Container Port 4000
    ↓
Express Router
    ↓
SQLite Database
```

### 3. Resposta
```
SQLite Database
    ↓
Express Response
    ↓
Backend Container
    ↓
Docker Host
    ↓
Frontend Container
    ↓
Angular Component
    ↓
Navegador
```

---

## Ciclo de Vida dos Containers

### Inicialização
```
1. docker compose build
   ├─ Baixa imagens base (node:20-alpine)
   ├─ Copia arquivos (respeitando .dockerignore)
   ├─ Instala dependências (npm install)
   └─ Cria imagens finais

2. docker compose up
   ├─ Cria network (sistema_turmas_net)
   ├─ Cria volumes (backend_db)
   ├─ Inicia backend container
   │  ├─ Aguarda health check
   │  └─ Marca como healthy
   ├─ Inicia frontend container (após backend healthy)
   │  ├─ Aguarda health check
   │  └─ Marca como healthy
   └─ Sistema pronto!
```

### Desenvolvimento (Hot Reload)
```
Alteração no código
    ↓
Volume sincroniza automaticamente
    ↓
Backend: Nodemon detecta mudança → Reinicia
Frontend: Angular CLI detecta mudança → Recompila
    ↓
Navegador atualiza automaticamente
```

### Parada
```
docker compose stop
    ↓
Envia SIGTERM para containers
    ↓
Containers param gracefully
    ↓
Volumes e network permanecem
```

### Remoção
```
docker compose down
    ↓
Para containers
    ↓
Remove containers
    ↓
Remove network
    ↓
Volumes permanecem (a menos que -v)
```

---

## Otimizações Implementadas

### 🚀 Performance
- ✅ Imagens Alpine (menores e mais rápidas)
- ✅ Multi-stage builds preparados
- ✅ Cache de dependências (volumes node_modules)
- ✅ .dockerignore para builds mais rápidos

### 🔒 Segurança
- ✅ Network isolada
- ✅ Volumes com permissões adequadas
- ✅ Health checks para garantir disponibilidade
- ✅ Restart policy (unless-stopped)

### 🛠️ Desenvolvimento
- ✅ Hot reload habilitado
- ✅ Logs acessíveis
- ✅ Código fonte montado como volume
- ✅ Dependências isoladas

### 📊 Monitoramento
- ✅ Health checks configurados
- ✅ Logs estruturados
- ✅ Status visível (docker compose ps)
- ✅ Métricas disponíveis (docker stats)

---

## Comandos de Diagnóstico

### Verificar Containers
```bash
docker compose ps
docker compose top
docker stats
```

### Inspecionar Rede
```bash
docker network inspect sistema_turmas_net
docker network ls
```

### Verificar Volumes
```bash
docker volume ls
docker volume inspect sistema-turmas_backend_db
```

### Acessar Containers
```bash
docker compose exec backend sh
docker compose exec frontend sh
```

### Ver Logs
```bash
docker compose logs -f
docker compose logs backend
docker compose logs frontend
```

---

## Próximos Passos (Produção)

### 🎯 Melhorias Sugeridas

1. **Multi-stage builds**
   ```dockerfile
   # Build stage
   FROM node:20-alpine AS builder
   # ... build steps
   
   # Production stage
   FROM node:20-alpine
   COPY --from=builder /app/dist /app
   ```

2. **Nginx para Frontend**
   ```yaml
   frontend:
     image: nginx:alpine
     volumes:
       - ./frontend/dist:/usr/share/nginx/html
   ```

3. **PostgreSQL ao invés de SQLite**
   ```yaml
   database:
     image: postgres:15-alpine
     volumes:
       - postgres_data:/var/lib/postgresql/data
   ```

4. **Variáveis de ambiente seguras**
   ```bash
   docker secret create db_password password.txt
   ```

5. **Reverse Proxy**
   ```yaml
   nginx:
     image: nginx:alpine
     ports:
       - "80:80"
       - "443:443"
   ```

---

**Desenvolvido por**: Alison Antunes Miranda, Guilherme Caldeira Silva, Vitor Barreto Cury  
**Instituição**: UniAnchieta
