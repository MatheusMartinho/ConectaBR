# ✅ Checklist de Setup - ConectaBR

## Status do Seu Setup

### ✅ Concluído
- [x] Dependências instaladas (`npm install`)
- [x] Prisma Client gerado (`npx prisma generate`)
- [x] Cache do Next.js limpo

### ⚠️ Pendente

#### 1. Configurar `.env.local`

Você precisa criar o arquivo `.env.local` na raiz do projeto com:

```env
# Database (Supabase)
DATABASE_URL="postgresql://postgres:SUA_SENHA@db.xxx.supabase.co:5432/postgres"

# Auth Secret
NEXTAUTH_SECRET="gere-uma-chave-aleatoria-aqui"
NEXTAUTH_URL="http://localhost:3000"

# Redis (Upstash)
UPSTASH_REDIS_REST_URL="https://xxx.upstash.io"
UPSTASH_REDIS_REST_TOKEN="seu-token-aqui"

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

**Como conseguir:**

**Supabase (Database):**
1. Acesse: https://supabase.com
2. Crie uma conta (grátis)
3. Crie um novo projeto
4. Vá em Settings → Database
5. Copie a "Connection String" (URI)

**Upstash (Redis):**
1. Acesse: https://upstash.com
2. Crie uma conta (grátis)
3. Crie um novo Redis Database
4. Escolha região: São Paulo
5. Na aba "REST API", copie URL e Token

**NEXTAUTH_SECRET:**
```bash
# Gere com este comando:
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

#### 2. Criar Tabelas no Banco

Depois de configurar o `.env.local`:

```bash
npm run db:push
```

#### 3. Criar Conta de Desenvolvimento

```bash
npm run db:seed
```

Isso criará:
```
📧 Email: dev@conectabr.com
🔑 Senha: dev123456
🎯 Tier: PRO
```

---

## 🚀 Ordem de Execução

Execute nesta ordem:

```bash
# 1. Gerar Prisma Client (✅ JÁ FEITO)
npx prisma generate

# 2. Criar tabelas no banco (⚠️ PENDENTE)
npm run db:push

# 3. Criar conta de desenvolvimento (⚠️ PENDENTE)
npm run db:seed

# 4. Rodar o projeto (✅ RODANDO)
npm run dev
```

---

## 🐛 Erros Comuns

### Erro: "Prisma Client did not initialize"
**Solução**: ✅ Já resolvido! Rodamos `npx prisma generate`

### Erro: "Can't reach database server"
**Causa**: `.env.local` não configurado ou DATABASE_URL incorreto
**Solução**: Configure o `.env.local` com as credenciais do Supabase

### Erro: "Invalid `prisma.user.findUnique()` invocation"
**Causa**: Tabelas não foram criadas no banco
**Solução**: Rode `npm run db:push`

### Erro: "User not found" ao fazer login
**Causa**: Conta de desenvolvimento não foi criada
**Solução**: Rode `npm run db:seed`

---

## 📝 Próximos Passos

1. ⚠️ **Configure o `.env.local`** (veja instruções acima)
2. ⚠️ **Rode `npm run db:push`** para criar as tabelas
3. ⚠️ **Rode `npm run db:seed`** para criar a conta dev
4. ✅ **Acesse http://localhost:3000/login**
5. ✅ **Faça login com dev@conectabr.com / dev123456**

---

## 🎉 Quando Estiver Tudo Pronto

Você verá:
- ✅ Servidor rodando em http://localhost:3000
- ✅ Login funcionando
- ✅ Dashboard carregando
- ✅ Stats aparecendo

**Boa sorte!** 🚀
