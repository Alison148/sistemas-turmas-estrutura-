#!/bin/bash

# Script para iniciar o Sistema de Turmas com Docker
# Desenvolvido por: Alison Antunes Miranda, Guilherme Caldeira Silva, Vitor Barreto Cury

echo "🎓 Sistema de Turmas - Docker Setup"
echo "===================================="
echo ""

# Verificar se Docker está instalado
if ! command -v docker &> /dev/null; then
    echo "❌ Docker não está instalado!"
    echo "Por favor, instale o Docker seguindo as instruções em DOCKER_SETUP.md"
    exit 1
fi

# Verificar se Docker Compose está disponível
if ! docker compose version &> /dev/null; then
    echo "❌ Docker Compose não está disponível!"
    echo "Por favor, instale o Docker Compose seguindo as instruções em DOCKER_SETUP.md"
    exit 1
fi

echo "✅ Docker encontrado: $(docker --version)"
echo "✅ Docker Compose encontrado: $(docker compose version)"
echo ""

# Perguntar ao usuário o que fazer
echo "Escolha uma opção:"
echo "1) Construir e iniciar containers (primeira vez)"
echo "2) Iniciar containers existentes"
echo "3) Parar containers"
echo "4) Parar e remover containers"
echo "5) Reconstruir tudo (limpar cache)"
echo "6) Ver logs"
echo "7) Ver status dos containers"
echo ""
read -p "Digite o número da opção: " option

case $option in
    1)
        echo ""
        echo "🔨 Construindo imagens Docker..."
        docker compose build
        echo ""
        echo "🚀 Iniciando containers..."
        docker compose up -d
        echo ""
        echo "✅ Containers iniciados!"
        echo ""
        echo "📍 Acesse a aplicação em:"
        echo "   Frontend: http://localhost:4200"
        echo "   Backend:  http://localhost:4000"
        echo "   Swagger:  http://localhost:4000/api-docs"
        echo ""
        echo "👤 Credenciais padrão:"
        echo "   Email: admin@teste.com"
        echo "   Senha: 123456"
        echo ""
        echo "📊 Para ver os logs: docker compose logs -f"
        ;;
    2)
        echo ""
        echo "🚀 Iniciando containers..."
        docker compose up -d
        echo ""
        echo "✅ Containers iniciados!"
        echo ""
        echo "📍 Acesse a aplicação em:"
        echo "   Frontend: http://localhost:4200"
        echo "   Backend:  http://localhost:4000"
        echo "   Swagger:  http://localhost:4000/api-docs"
        ;;
    3)
        echo ""
        echo "⏸️  Parando containers..."
        docker compose stop
        echo ""
        echo "✅ Containers parados!"
        ;;
    4)
        echo ""
        echo "🗑️  Parando e removendo containers..."
        docker compose down
        echo ""
        echo "✅ Containers removidos!"
        ;;
    5)
        echo ""
        echo "🧹 Limpando tudo..."
        docker compose down -v
        echo ""
        echo "🔨 Reconstruindo sem cache..."
        docker compose build --no-cache
        echo ""
        echo "🚀 Iniciando containers..."
        docker compose up -d
        echo ""
        echo "✅ Tudo reconstruído e iniciado!"
        echo ""
        echo "📍 Acesse a aplicação em:"
        echo "   Frontend: http://localhost:4200"
        echo "   Backend:  http://localhost:4000"
        echo "   Swagger:  http://localhost:4000/api-docs"
        ;;
    6)
        echo ""
        echo "📋 Mostrando logs (Ctrl+C para sair)..."
        docker compose logs -f
        ;;
    7)
        echo ""
        echo "📊 Status dos containers:"
        docker compose ps
        ;;
    *)
        echo ""
        echo "❌ Opção inválida!"
        exit 1
        ;;
esac

echo ""
