const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function test() {
  console.log('🔍 Testando conexão com banco...\n');

  // Buscar usuário
  const user = await prisma.user.findUnique({
    where: { email: 'dev@conectabr.com' },
  });

  if (!user) {
    console.log('❌ Usuário não encontrado!');
    return;
  }

  console.log('✅ Usuário encontrado:');
  console.log('   ID:', user.id);
  console.log('   Nome:', user.name);
  console.log('   Email:', user.email);
  console.log('   Tier:', user.tier);
  console.log('   Tem senha?', !!user.password);
  console.log('');

  // Testar senha
  const testPassword = 'dev123456';
  const isValid = await bcrypt.compare(testPassword, user.password);

  console.log('🔑 Teste de senha:');
  console.log('   Senha testada:', testPassword);
  console.log('   Resultado:', isValid ? '✅ CORRETA' : '❌ INCORRETA');

  await prisma.$disconnect();
}

test().catch(console.error);
