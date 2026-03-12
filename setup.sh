#!/bin/bash

# Banking Enterprise System Setup Script

echo "🏦 Banking Enterprise System Setup"
echo "=================================="
echo ""

# Check if .env exists
if [ ! -f .env ]; then
    echo "⚠️  .env file not found!"
    echo "📝 Creating .env file from .env.example..."
    cp .env.example .env
    echo ""
    echo "✅ .env file created!"
    echo "⚠️  IMPORTANT: Please update .env with your actual values:"
    echo "   - DATABASE_URL: Your Neon DB connection string"
    echo "   - NEXTAUTH_SECRET: Run 'openssl rand -base64 32' to generate"
    echo ""
    read -p "Press Enter after updating .env file..."
fi

echo "📦 Installing dependencies..."
npm install

echo ""
echo "🔧 Generating Prisma Client..."
npx prisma generate

echo ""
echo "📊 Running database migrations..."
npx prisma migrate dev --name init

echo ""
echo "✅ Setup complete!"
echo ""
echo "🚀 To start the development server, run:"
echo "   npm run dev"
echo ""
echo "📖 Additional commands:"
echo "   npx prisma studio  - Open database viewer"
echo "   npm run build      - Build for production"
echo ""
