# ⚡ QuickStart - ConectaBR

## 🎯 Começar em 5 Minutos

### 1️⃣ Criar Banco de Dados (Supabase - GRÁTIS)

1. Acesse: https://supabase.com
2. Clique em "Start your project"
3. Crie uma conta (GitHub/Google)
4. Clique em "New Project"
5. Preencha:
   - **Name**: conectabr
   - **Database Password**: [escolha uma senha forte]
   - **Region**: South America (São Paulo)
6. Aguarde ~2 minutos para provisionar
7. Vá em **Settings** → **Database**
8. Copie a **Connection String** (modo URI)
9. Substitua `[YOUR-PASSWORD]` pela senha que você criou

### 2️⃣ Criar Cache Redis (Upstash - GRÁTIS)

1. Acesse: https://upstash.com
2. Faça login com GitHub/Google
3. Clique em "Create Database"
4. Preencha:
   - **Name**: conectabr-cache
   - **Type**: Regional
   - **Region**: São Paulo (Brazil)
5. Clique em "Create"
6. Na aba **REST API**, copie:
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`

### 3️⃣ Configurar Variáveis de Ambiente

Crie o arquivo `.env.local` na raiz do projeto:

```bash
# Windows PowerShell
New-Item -Path .env.local -ItemType File

# Ou crie manualmente no VS Code
```

Cole este conteúdo (substitua os valores):

```env
# Database (cole a connection string do Supabase)
DATABASE_URL="postgresql://postgres:SUA_SENHA@db.xxx.supabase.co:5432/postgres"

# Auth Secret (gere uma chave aleatória)
NEXTAUTH_SECRET="gere-uma-chave-aleatoria-de-32-caracteres-aqui"
NEXTAUTH_URL="http://localhost:3000"

# Redis (cole as credenciais do Upstash)
UPSTASH_REDIS_REST_URL="https://xxx.upstash.io"
UPSTASH_REDIS_REST_TOKEN="seu-token-aqui"

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

**💡 Dica**: Para gerar `NEXTAUTH_SECRET`, execute no terminal:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

### 4️⃣ Inicializar Banco de Dados

```bash
# Gerar Prisma Client
npm run db:generate

# Criar tabelas
npm run db:push
```

Você verá algo como:
```
✔ Generated Prisma Client
🚀 Your database is now in sync with your Prisma schema.
```

### 5️⃣ Rodar o Projeto

```bash
npm run dev
```

Abra: **http://localhost:3000**

---

## 🎉 Pronto! Agora você pode:

### ✅ Testar a Landing Page
- Acesse http://localhost:3000
- Veja a página inicial moderna

### ✅ Criar sua Conta
1. Clique em "Começar Grátis"
2. Preencha: Nome, Email, Senha
3. Clique em "Criar Conta"

### ✅ Fazer Login
1. Acesse http://localhost:3000/login
2. Entre com suas credenciais

### ✅ Buscar uma Empresa
1. No dashboard, busque por CNPJ
2. **Teste com**: `00000000000191` (Banco do Brasil)
3. Veja os dados completos da empresa!

---

## 📊 CNPJs para Testar

| Empresa | CNPJ |
|---------|------|
| Banco do Brasil | `00000000000191` |
| Petrobras | `33000167000101` |
| Vale | `33592510000154` |
| Itaú | `60701190000104` |
| Bradesco | `60746948000112` |

---

## 🔍 Verificar se está Funcionando

### Health Check
Acesse: http://localhost:3000/api/health

Deve retornar:
```json
{
  "status": "ok",
  "timestamp": "2024-...",
  "services": {
    "database": "connected",
    "api": "running"
  }
}
```

### Prisma Studio (Visualizar Banco)
```bash
npm run db:studio
```

Abre em: http://localhost:5555

---

## ⚠️ Problemas Comuns

### ❌ Erro: "Can't reach database"
**Solução**: Verifique se o `DATABASE_URL` está correto no `.env.local`

### ❌ Erro: "NEXTAUTH_SECRET is not set"
**Solução**: Gere uma chave e adicione no `.env.local`

### ❌ Erro: "Redis connection failed"
**Solução**: Verifique as credenciais do Upstash (use as REST, não as nativas)

### ❌ Página em branco
**Solução**: 
1. Pare o servidor (Ctrl+C)
2. Delete a pasta `.next`
3. Rode `npm run dev` novamente

---

## 🚀 Próximos Passos

### Fase 1 - MVP Básico (Você está aqui! ✅)
- ✅ Landing page
- ✅ Autenticação
- ✅ Busca de CNPJ
- ✅ Dashboard

### Fase 2 - Features Avançadas
- [ ] Busca em linguagem natural (IA)
- [ ] Sistema de follows
- [ ] Feed de atividades
- [ ] Alertas automáticos

### Fase 3 - Monetização
- [ ] Integração Stripe
- [ ] Planos pagos
- [ ] API pública
- [ ] Webhooks

---

## 📚 Documentação Completa

- **README.md**: Visão geral do projeto
- **SETUP.md**: Guia detalhado de configuração
- **Prisma Schema**: `prisma/schema.prisma`
- **API Routes**: `server/routers/`

---

## 🆘 Precisa de Ajuda?

1. Verifique o **SETUP.md** para troubleshooting
2. Veja os logs no terminal
3. Abra o console do navegador (F12)
4. Teste o health check: `/api/health`

---

**🎊 Parabéns! Você configurou o ConectaBR com sucesso!**

Agora é só começar a desenvolver as próximas features! 🚀
