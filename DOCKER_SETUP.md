# 🐳 Guia de Configuração Docker - Sistema de Turmas

Este guia explica como executar o Sistema de Turmas usando Docker e Docker Compose.

## 📋 Pré-requisitos

- **Docker** instalado (versão 20.10 ou superior)
- **Docker Compose** instalado (versão 2.0 ou superior)

### Instalação do Docker

#### Linux (Ubuntu/Debian)
```bash
# Atualizar pacotes
sudo apt-get update

# Instalar dependências
sudo apt-get install -y ca-certificates curl gnupg lsb-release

# Adicionar chave GPG oficial do Docker
sudo mkdir -p /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg

# Configurar repositório
echo \
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu \
  $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

# Instalar Docker Engine
sudo apt-get update
sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin

# Adicionar seu usuário ao grupo docker (para não precisar usar sudo)
sudo usermod -aG docker $USER
newgrp docker
```

#### macOS
```bash
# Baixar e instalar Docker Desktop para Mac
# https://docs.docker.com/desktop/install/mac-install/
```

#### Windows
```bash
# Baixar e instalar Docker Desktop para Windows
# https://docs.docker.com/desktop/install/windows-install/
```

## 🚀 Como Executar

### 1. Clonar o Repositório (se ainda não fez)
```bash
git clone <seu-repositorio>
cd sistema-turmas
```

### 2. Construir as Imagens Docker
```bash
docker compose build
```

Este comando irá:
- Construir a imagem do backend (Node.js + Express + SQLite)
- Construir a imagem do frontend (Angular 17)

### 3. Iniciar os Containers
```bash
docker compose up
```

Ou para executar em segundo plano:
```bash
docker compose up -d
```

### 4. Acessar a Aplicação

Após alguns segundos, a aplicação estará disponível em:

- **Frontend (Angular)**: http://localhost:4200
- **Backend (API)**: http://localhost:4000
- **Documentação Swagger**: http://localhost:4000/api-docs

### 5. Credenciais Padrão

- **Email**: admin@teste.com
- **Senha**: 123456

## 🛠️ Comandos Úteis

### Ver logs dos containers
```bash
# Todos os serviços
docker compose logs -f

# Apenas backend
docker compose logs -f backend

# Apenas frontend
docker compose logs -f frontend
```

### Parar os containers
```bash
docker compose stop
```

### Parar e remover os containers
```bash
docker compose down
```

### Parar e remover containers + volumes (limpa o banco de dados)
```bash
docker compose down -v
```

### Reconstruir as imagens (após mudanças no código)
```bash
docker compose build --no-cache
docker compose up
```

### Acessar o shell de um container
```bash
# Backend
docker compose exec backend sh

# Frontend
docker compose exec frontend sh
```

### Ver status dos containers
```bash
docker compose ps
```

## 📁 Estrutura de Volumes

O Docker Compose está configurado com os seguintes volumes:

### Backend
- `./backend:/app` - Código fonte (hot reload)
- `/app/node_modules` - Dependências isoladas
- `backend_db:/app/data` - Banco de dados SQLite persistente

### Frontend
- `./frontend:/usr/src/app` - Código fonte (hot reload)
- `/usr/src/app/node_modules` - Dependências isoladas
- `/usr/src/app/.angular` - Cache do Angular

## 🔧 Configuração Avançada

### Variáveis de Ambiente

Você pode modificar as variáveis de ambiente no `docker-compose.yml`:

```yaml
environment:
  - NODE_ENV=development
  - PORT=4000
  - API_URL=http://localhost:4000
```

### Portas Customizadas

Para alterar as portas, edite o `docker-compose.yml`:

```yaml
ports:
  - "SUA_PORTA:4000"  # Backend
  - "SUA_PORTA:4200"  # Frontend
```

## 🐛 Troubleshooting

### Erro: "port is already allocated"
```bash
# Verificar qual processo está usando a porta
sudo lsof -i :4000
sudo lsof -i :4200

# Parar o processo ou alterar a porta no docker-compose.yml
```

### Erro: "Cannot connect to the Docker daemon"
```bash
# Iniciar o Docker
sudo systemctl start docker

# Verificar status
sudo systemctl status docker
```

### Container não inicia ou fica reiniciando
```bash
# Ver logs detalhados
docker compose logs backend
docker compose logs frontend

# Reconstruir sem cache
docker compose down
docker compose build --no-cache
docker compose up
```

### Banco de dados não persiste
```bash
# Verificar volumes
docker volume ls

# Remover e recriar volumes
docker compose down -v
docker compose up
```

### Hot reload não funciona
```bash
# Verificar se os volumes estão montados corretamente
docker compose exec backend ls -la /app
docker compose exec frontend ls -la /usr/src/app

# Reiniciar containers
docker compose restart
```

## 🏗️ Arquitetura Docker

```
┌─────────────────────────────────────────┐
│         Docker Network                   │
│      (sistema_turmas_net)               │
│                                          │
│  ┌──────────────┐    ┌──────────────┐  │
│  │   Backend    │    │   Frontend   │  │
│  │  (Node.js)   │◄───┤  (Angular)   │  │
│  │   Port 4000  │    │   Port 4200  │  │
│  └──────┬───────┘    └──────────────┘  │
│         │                                │
│         ▼                                │
│  ┌──────────────┐                       │
│  │   SQLite DB  │                       │
│  │   (Volume)   │                       │
│  └──────────────┘                       │
└─────────────────────────────────────────┘
```

## 📊 Health Checks

Os containers possuem health checks configurados:

- **Backend**: Verifica se a API Swagger está respondendo
- **Frontend**: Verifica se o servidor Angular está ativo

Você pode verificar o status:
```bash
docker compose ps
```

## 🔄 Workflow de Desenvolvimento

1. **Fazer alterações no código** - Os arquivos são sincronizados automaticamente
2. **Backend** - Nodemon detecta mudanças e reinicia automaticamente
3. **Frontend** - Angular CLI recompila e atualiza o navegador
4. **Testar** - Acessar http://localhost:4200

## 📝 Notas Importantes

- O banco de dados SQLite é persistido em um volume Docker
- As dependências (node_modules) são isoladas dentro dos containers
- Hot reload está habilitado para desenvolvimento
- Os containers têm restart policy configurado
- Frontend depende do backend estar saudável antes de iniciar

## 🎯 Próximos Passos

Após executar com sucesso:

1. Acesse http://localhost:4200
2. Faça login com as credenciais padrão
3. Explore a documentação da API em http://localhost:4000/api-docs
4. Comece a desenvolver!

## 📞 Suporte

Se encontrar problemas:

1. Verifique os logs: `docker compose logs -f`
2. Verifique o status: `docker compose ps`
3. Reconstrua as imagens: `docker compose build --no-cache`
4. Consulte a documentação oficial do Docker

---

**Desenvolvido por**: Alison Antunes Miranda, Guilherme Caldeira Silva, Vitor Barreto Cury  
**Instituição**: UniAnchieta
