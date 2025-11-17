const fs = require('fs');
const crypto = require('crypto');

// Gerar NEXTAUTH_SECRET
const secret = crypto.randomBytes(32).toString('base64');

// Configuração completa do .env.local
const envConfig = `# Database (Supabase)
DATABASE_URL="postgresql://postgres:ConectaBR@223705@db.dkauyrsxlylogipvtf.supabase.co:5432/postgres"

# Auth
NEXTAUTH_SECRET="${secret}"
NEXTAUTH_URL="http://localhost:3000"

# Redis (Upstash) - Configure depois se necessário
UPSTASH_REDIS_REST_URL="https://dummy.upstash.io"
UPSTASH_REDIS_REST_TOKEN="dummy-token"

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# OAuth Providers (opcional)
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
GITHUB_ID=""
GITHUB_SECRET=""

# Anthropic (opcional)
ANTHROPIC_API_KEY=""

# Stripe (opcional)
STRIPE_SECRET_KEY=""
STRIPE_WEBHOOK_SECRET=""
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=""
`;

// Salvar o arquivo
fs.writeFileSync('.env.local', envConfig);

console.log('✅ .env.local criado com sucesso!');
console.log('');
console.log('📋 Configuração:');
console.log('  🔑 NEXTAUTH_SECRET:', secret);
console.log('  🗄️  DATABASE_URL: Supabase configurado');
console.log('  🌐 NEXTAUTH_URL: http://localhost:3000');
console.log('');
console.log('⚠️  IMPORTANTE:');
console.log('  - Configure o Redis (Upstash) se quiser usar cache');
console.log('  - Configure OAuth se quiser login social');
console.log('');
console.log('🚀 Próximos passos:');
console.log('  1. npm run db:push');
console.log('  2. npm run db:seed');
console.log('  3. npm run dev');
