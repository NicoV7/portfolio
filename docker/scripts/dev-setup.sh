#!/bin/bash

# Development setup script for portfolio application

set -e  # Exit on any error

echo "🚀 Starting Portfolio Development Environment Setup..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker Desktop and try again."
    exit 1
fi

# Check if Docker Compose is available
if ! command -v docker-compose > /dev/null 2>&1; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose and try again."
    exit 1
fi

echo "✅ Docker is running"

# Pull required images
echo "📦 Pulling required Docker images..."
docker pull node:20-alpine
docker pull postgres:15-alpine
docker pull redis:7-alpine

# Build and start services
echo "🔨 Building and starting development services..."
docker-compose down --remove-orphans
docker-compose build --no-cache
docker-compose up -d

# Wait for services to be healthy
echo "⏳ Waiting for services to be ready..."
sleep 10

# Check service health
echo "🔍 Checking service health..."
docker-compose ps

# Install Playwright browsers if needed
echo "🎭 Setting up Playwright browsers..."
docker-compose exec portfolio-dev npx playwright install

echo "✅ Development environment is ready!"
echo ""
echo "🌐 Services available at:"
echo "  - Portfolio App: http://localhost:5173"
echo "  - PostgreSQL: localhost:5432"
echo "  - Redis: localhost:6379"
echo ""
echo "📋 Useful commands:"
echo "  - View logs: docker-compose logs -f"
echo "  - Stop services: docker-compose down"
echo "  - Run tests: npm run test"
echo "  - Run E2E tests: npm run e2e"
echo ""
echo "Happy coding! 🎉"