#!/bin/bash

echo "🚀 Setting up environment variables for BeOne Percent..."

# Check if .env.local already exists
if [ -f ".env.local" ]; then
    echo "⚠️  .env.local already exists. Backing up to .env.local.backup"
    cp .env.local .env.local.backup
fi

# Create .env.local file
cat > .env.local << EOF
# NextAuth Configuration
NEXTAUTH_SECRET=$(openssl rand -base64 32)
NEXTAUTH_URL=http://localhost:3000

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017
DB_NAME=beone_percent
EOF

echo "✅ .env.local created successfully!"
echo ""
echo "📋 Environment variables set:"
echo "   NEXTAUTH_SECRET: [Generated secure key]"
echo "   NEXTAUTH_URL: http://localhost:3000"
echo "   MONGODB_URI: mongodb://localhost:27017"
echo "   DB_NAME: beone_percent"
echo ""
echo "🔒 IMPORTANT: Keep .env.local secure and never commit it to version control!"
echo ""
echo "🚀 You can now start your development server with: npm run dev" 