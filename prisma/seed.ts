import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Criar usuário de desenvolvimento
  const hashedPassword = await bcrypt.hash("dev123456", 10);

  const devUser = await prisma.user.upsert({
    where: { email: "dev@conectabr.com" },
    update: {},
    create: {
      email: "dev@conectabr.com",
      name: "Dev User",
      password: hashedPassword,
      tier: "PRO", // Dar tier PRO para testar features
      apiCalls: 0,
      apiCallsReset: new Date(),
    },
  });

  console.log("✅ Usuário de desenvolvimento criado:");
  console.log("📧 Email: dev@conectabr.com");
  console.log("🔑 Senha: dev123456");
  console.log("🎯 Tier: PRO");
  console.log("");
  console.log("🚀 Você pode fazer login com essas credenciais!");
}

main()
  .catch((e) => {
    console.error("❌ Erro ao fazer seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
