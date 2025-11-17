# 🔴 Erro: MissingSecret

## O Problema

O NextAuth precisa de um `NEXTAUTH_SECRET` no arquivo `.env.local` para funcionar.

## ✅ Solução Rápida (3 passos)

### 1. Gerar uma chave secreta

Abra o terminal e execute:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Isso vai gerar algo como:
```
xK9mP2vN8qR5tY7wZ3aB6cD1eF4gH0iJ=
```

### 2. Criar o arquivo `.env.local`

Crie um arquivo chamado `.env.local` na raiz do projeto (mesma pasta do `package.json`) com este conteúdo:

```env
# Auth Secret (OBRIGATÓRIO)
NEXTAUTH_SECRET="cole-a-chave-que-voce-gerou-aqui"
NEXTAUTH_URL="http://localhost:3000"

# Database (Supabase)
DATABASE_URL="postgresql://postgres:senha@db.xxx.supabase.co:5432/postgres"

# Redis (Upstash)
UPSTASH_REDIS_REST_URL="https://xxx.upstash.io"
UPSTASH_REDIS_REST_TOKEN="seu-token"

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 3. Reiniciar o servidor

```bash
# Pare o servidor (Ctrl+C)
# Rode novamente:
npm run dev
```

## 📝 Exemplo Completo

Aqui está um exemplo de `.env.local` funcional (com valores fictícios):

```env
NEXTAUTH_SECRET="xK9mP2vN8qR5tY7wZ3aB6cD1eF4gH0iJ="
NEXTAUTH_URL="http://localhost:3000"

DATABASE_URL="postgresql://postgres:minhasenha@db.abcdefg.supabase.co:5432/postgres"

UPSTASH_REDIS_REST_URL="https://us1-abc-123.upstash.io"
UPSTASH_REDIS_REST_TOKEN="AXXXaaaBBBcccDDDeee"

NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

## 🎯 Como Conseguir as Outras Credenciais

### Supabase (Database)
1. Acesse: https://supabase.com
2. Crie uma conta grátis
3. Crie um novo projeto
4. Vá em **Settings** → **Database**
5. Copie a **Connection String** (URI)

### Upstash (Redis)
1. Acesse: https://upstash.com
2. Crie uma conta grátis
3. Crie um novo **Redis Database**
4. Escolha região: **São Paulo**
5. Na aba **REST API**, copie:
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`

## ✅ Verificar se Funcionou

Depois de criar o `.env.local`:

1. Reinicie o servidor: `npm run dev`
2. Acesse: http://localhost:3000/login
3. O erro **MissingSecret** deve ter sumido!

## 🐛 Ainda com Erro?

### Erro: "Can't reach database"
- Verifique se o `DATABASE_URL` está correto
- Teste a conexão no Supabase Dashboard

### Erro: "Redis connection failed"
- Verifique as credenciais do Upstash
- Use as credenciais **REST** (não as nativas)

### Arquivo `.env.local` não está sendo lido
- Certifique-se que o arquivo está na **raiz do projeto**
- O nome deve ser exatamente `.env.local` (com o ponto no início)
- Reinicie o servidor após criar/editar

---

**Depois de configurar, você poderá:**
- ✅ Fazer login
- ✅ Acessar o dashboard
- ✅ Usar todas as features

**Boa sorte!** 🚀
