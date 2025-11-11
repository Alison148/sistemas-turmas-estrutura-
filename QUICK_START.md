# 🚀 Quick Start - Sistema de Turmas

## Início Rápido com Docker

### 1️⃣ Pré-requisitos
- Docker instalado
- Docker Compose instalado

### 2️⃣ Executar (3 comandos)
```bash
# Construir as imagens
docker compose build

# Iniciar os containers
docker compose up -d

# Ver os logs (opcional)
docker compose logs -f
```

### 3️⃣ Acessar
- **Frontend**: http://localhost:4200
- **Backend API**: http://localhost:4000
- **Swagger Docs**: http://localhost:4000/api-docs

### 4️⃣ Login
- **Email**: admin@teste.com
- **Senha**: 123456

---

## 🎯 Comandos Essenciais

```bash
# Iniciar
docker compose up -d

# Parar
docker compose stop

# Ver logs
docker compose logs -f

# Reiniciar
docker compose restart

# Limpar tudo
docker compose down -v
```

---

## 🛠️ Usando o Script Interativo

```bash
./start-docker.sh
```

Escolha uma opção:
1. Construir e iniciar (primeira vez)
2. Iniciar containers existentes
3. Parar containers
4. Parar e remover containers
5. Reconstruir tudo
6. Ver logs
7. Ver status

---

## 📁 Estrutura do Projeto

```
sistema-turmas/
├── backend/              # API Node.js + Express + SQLite
│   ├── Dockerfile
│   ├── index.js
│   └── package.json
├── frontend/             # Angular 17
│   ├── Dockerfile
│   ├── src/
│   └── package.json
├── docker-compose.yml    # Configuração Docker
├── start-docker.sh       # Script de inicialização
├── DOCKER_SETUP.md       # Guia completo
└── QUICK_START.md        # Este arquivo
```

---

## 🔧 Troubleshooting Rápido

### Porta já em uso
```bash
# Verificar processos
sudo lsof -i :4000
sudo lsof -i :4200

# Matar processo
kill -9 <PID>
```

### Container não inicia
```bash
# Ver logs
docker compose logs backend
docker compose logs frontend

# Reconstruir
docker compose down
docker compose build --no-cache
docker compose up -d
```

### Limpar tudo e recomeçar
```bash
docker compose down -v
docker system prune -a
docker compose build --no-cache
docker compose up -d
```

---

## 📊 Verificar Status

```bash
# Status dos containers
docker compose ps

# Uso de recursos
docker stats

# Inspecionar container
docker compose exec backend sh
docker compose exec frontend sh
```

---

## 🎓 Funcionalidades

✅ Gerenciamento de Alunos  
✅ Gerenciamento de Professores  
✅ Gerenciamento de Disciplinas  
✅ Gerenciamento de Turmas  
✅ Sistema de Matrículas  
✅ Autenticação JWT  
✅ Documentação Swagger  
✅ Hot Reload (Dev Mode)  
✅ Persistência de Dados  

---

## 📞 Precisa de Ajuda?

1. Consulte [DOCKER_SETUP.md](./DOCKER_SETUP.md) para guia completo
2. Consulte [README.md](./README.md) para documentação geral
3. Verifique os logs: `docker compose logs -f`

---

**Desenvolvido por**: Alison Antunes Miranda, Guilherme Caldeira Silva, Vitor Barreto Cury  
**Instituição**: UniAnchieta  
**Tecnologias**: Node.js, Express, SQLite, Angular 17, Docker
