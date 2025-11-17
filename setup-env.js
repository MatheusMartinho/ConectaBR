const fs = require('fs');
const crypto = require('crypto');

// Gerar NEXTAUTH_SECRET
const secret = crypto.randomBytes(32).toString('base64');

// Ler o .env.local
let envContent = fs.readFileSync('.env.local', 'utf8');

// Substituir o NEXTAUTH_SECRET
envContent = envContent.replace(
  /NEXTAUTH_SECRET=".*"/,
  `NEXTAUTH_SECRET="${secret}"`
);

// Salvar o arquivo
fs.writeFileSync('.env.local', envContent);

console.log('✅ .env.local atualizado com sucesso!');
console.log('🔑 NEXTAUTH_SECRET:', secret);
