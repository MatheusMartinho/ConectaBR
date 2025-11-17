const fs = require('fs');
const crypto = require('crypto');

// Connection string do Supabase (você precisa adicionar a senha)
const host = "db.dkauyyrsxlyiogiputvf.supabase.co";
const port = "5432";
const database = "postgres";
const user = "postgres";

console.log('🔐 ATENÇÃO: Você precisa da senha do banco de dados!');
console.log('');
console.log('📍 Como conseguir a senha:');
console.log('   1. No Supabase, vá em Settings → Database');
console.log('   2. Procure por "Database password"');
console.log('   3. Se não lembra, clique em "Reset database password"');
console.log('   4. Copie a senha (ela só aparece uma vez!)');
console.log('');
console.log('💡 Depois de conseguir a senha, rode:');
console.log('   node conectar-supabase.js SUA_SENHA_AQUI');
console.log('');

// Pegar senha do argumento
const password = process.argv[2];

if (!password) {
  console.log('❌ Você precisa passar a senha como argumento!');
  console.log('');
  console.log('Exemplo:');
  console.log('   node conectar-supabase.js MinhaSenh@123');
  process.exit(1);
}

// Codificar senha (URL encode)
const encodedPassword = encodeURIComponent(password);

// Montar DATABASE_URL
const databaseUrl = `postgresql://${user}:${encodedPassword}@${host}:${port}/${database}`;

// Gerar NEXTAUTH_SECRET
const secret = crypto.randomBytes(32).toString('base64');

// Configuração completa
const envConfig = `# Database (Supabase)
DATABASE_URL="${databaseUrl}"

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

// Salvar .env e .env.local
fs.writeFileSync('.env', envConfig);
fs.writeFileSync('.env.local', envConfig);

console.log('✅ Configuração completa!');
console.log('');
console.log('📋 DATABASE_URL:');
console.log(`   ${databaseUrl}`);
console.log('');
console.log('🔑 NEXTAUTH_SECRET:');
console.log(`   ${secret}`);
console.log('');
console.log('🚀 Próximos passos:');
console.log('   1. npm run db:push');
console.log('   2. npm run db:seed');
console.log('   3. npm run dev');
console.log('');
console.log('🎉 Depois faça login com:');
console.log('   Email: dev@conectabr.com');
console.log('   Senha: dev123456');
