const fs = require('fs');

// A senha tem @ no meio, precisa ser URL encoded
// ConectaBR@223705 -> ConectaBR%40223705

const password = "ConectaBR@223705";
const encodedPassword = encodeURIComponent(password);

console.log('Senha original:', password);
console.log('Senha codificada:', encodedPassword);
console.log('');
console.log('DATABASE_URL correta:');
console.log(`postgresql://postgres:${encodedPassword}@db.dkauyrsxlylogipvtf.supabase.co:5432/postgres`);
console.log('');

// Atualizar .env
let envContent = fs.readFileSync('.env', 'utf8');
envContent = envContent.replace(
  /DATABASE_URL="postgresql:\/\/postgres:.*@db\.dkauyrsxlylogipvtf\.supabase\.co:5432\/postgres"/,
  `DATABASE_URL="postgresql://postgres:${encodedPassword}@db.dkauyrsxlylogipvtf.supabase.co:5432/postgres"`
);
fs.writeFileSync('.env', envContent);

// Atualizar .env.local
envContent = fs.readFileSync('.env.local', 'utf8');
envContent = envContent.replace(
  /DATABASE_URL="postgresql:\/\/postgres:.*@db\.dkauyrsxlylogipvtf\.supabase\.co:5432\/postgres"/,
  `DATABASE_URL="postgresql://postgres:${encodedPassword}@db.dkauyrsxlylogipvtf.supabase.co:5432/postgres"`
);
fs.writeFileSync('.env.local', envContent);

console.log('✅ DATABASE_URL corrigida em .env e .env.local');
