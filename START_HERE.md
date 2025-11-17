# 🚀 START HERE - Setup Rápido ConectaBR

## ⚡ Setup em 3 Minutos

### 1️⃣ Instalar Dependências (se ainda não fez)
```bash
npm install
```

### 2️⃣ Configurar Banco de Dados

Crie o arquivo `.env.local` na raiz do projeto:

```env
# Database (Supabase - grátis)
DATABASE_URL="postgresql://postgres:SUA_SENHA@db.xxx.supabase.co:5432/postgres"

# Auth Secret (gere com: node -e "console.log(require('crypto').randomBytes(32).toString('base64'))")
NEXTAUTH_SECRET="sua-chave-aleatoria-de-32-caracteres"
NEXTAUTH_URL="http://localhost:3000"

# Redis (Upstash - grátis)
UPSTASH_REDIS_REST_URL="https://xxx.upstash.io"
UPSTASH_REDIS_REST_TOKEN="seu-token-aqui"

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

**📝 Onde conseguir as credenciais:**
- **Supabase**: https://supabase.com (Settings → Database → Connection String)
- **Upstash**: https://upstash.com (Create Database → REST API)

### 3️⃣ Inicializar Banco de Dados

```bash
# Gerar Prisma Client
npm run db:generate

# Criar tabelas
npm run db:push

# Criar conta de desenvolvimento
npm run db:seed
```

### 4️⃣ Rodar o Projeto

```bash
npm run dev
```

Acesse: **http://localhost:3000**

---

## 🔑 Conta de Desenvolvimento

Já está pronta para usar!

```
📧 Email: dev@conectabr.com
🔑 Senha: dev123456
🎯 Tier: PRO (500 consultas/mês)
```

**Login**: http://localhost:3000/login

---

## 🎯 O Que Testar

### 1. Autenticação
- ✅ Login com email/senha
- ✅ Registro de nova conta
- ✅ OAuth (Google/GitHub) - precisa configurar

### 2. Dashboard
- ✅ Ver stats (consultas, follows, alertas)
- ✅ Search bar (modo Simple e IA)
- ✅ Navegação pelo sidebar

### 3. Busca de Empresas
- ✅ Buscar por CNPJ: `00000000000191` (Banco do Brasil)
- ✅ Buscar por nome: "Petrobras"
- ✅ Ver detalhes da empresa

---

## 📚 Documentação

- **QUICKSTART.md** - Setup detalhado (5 min)
- **SETUP.md** - Configuração completa
- **CONTA_DEV.md** - Info sobre conta de desenvolvimento
- **DIAS_6-10_COMPLETO.md** - Features implementadas
- **README.md** - Visão geral do projeto

---

## 🐛 Problemas Comuns

### ❌ Erro: "Cannot find module 'autoprefixer'"
```bash
npm install
```

### ❌ Erro: "Can't reach database"
Verifique o `DATABASE_URL` no `.env.local`

### ❌ Erro: "NEXTAUTH_SECRET is not set"
Gere uma chave:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

### ❌ Página em branco
```bash
# Delete a pasta .next e rode novamente
Remove-Item -Path .next -Recurse -Force
npm run dev
```

---

## 🎉 Pronto!

Você está pronto para desenvolver! 🚀

**Próximos passos:**
1. Fazer login com a conta dev
2. Testar busca de empresas
3. Explorar o dashboard
4. Começar a implementar novas features!

---

**Precisa de ajuda?**
- Veja os arquivos de documentação
- Abra uma issue
- Entre em contato: contato@conectabr.com.br
