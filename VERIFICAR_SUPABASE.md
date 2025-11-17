# 🔍 Verificar Conexão Supabase

## ❌ Erro Atual

```
Can't reach database server at db.dkauyrsxlylogipvtf.supabase.co:5432
```

## ✅ Como Resolver

### 1. Verificar se o Projeto Supabase está Ativo

1. Acesse: https://supabase.com/dashboard
2. Verifique se o projeto está **ACTIVE** (não pausado)
3. Se estiver pausado, clique em **Resume**

### 2. Verificar a Senha do Banco

A senha atual configurada é: `ConectaBR@223705`

**Verifique se essa é a senha correta:**

1. Vá em **Settings** → **Database**
2. Se você esqueceu a senha, clique em **Reset Database Password**
3. Copie a nova senha

### 3. Atualizar o DATABASE_URL

Se a senha mudou, edite o arquivo `.env` e `.env.local`:

```env
# Se a senha for: minhasenha123
DATABASE_URL="postgresql://postgres:minhasenha123@db.dkauyrsxlylogipvtf.supabase.co:5432/postgres"

# Se a senha tiver caracteres especiais (@, #, etc), use URL encoding:
# @ = %40
# # = %23
# $ = %24
# Exemplo: senha@123 = senha%40123
```

### 4. Testar a Conexão

Depois de atualizar:

```bash
npm run db:push
```

## 🔧 Alternativa: Usar Connection Pooler

Se a conexão direta não funcionar, use o Connection Pooler:

1. No Supabase, vá em **Settings** → **Database**
2. Procure por **Connection Pooler**
3. Copie a **Connection String** do pooler
4. Cole no `.env`:

```env
DATABASE_URL="postgresql://postgres.xxx:[PASSWORD]@aws-0-sa-east-1.pooler.supabase.com:6543/postgres?pgbouncer=true"
```

## 📝 DATABASE_URL Atual

Sua connection string atual:
```
postgresql://postgres:ConectaBR%40223705@db.dkauyrsxlylogipvtf.supabase.co:5432/postgres
```

**Verifique:**
- ✅ Host: `db.dkauyrsxlylogipvtf.supabase.co`
- ✅ Porta: `5432`
- ✅ Usuário: `postgres`
- ⚠️  Senha: `ConectaBR@223705` (codificada como `ConectaBR%40223705`)
- ✅ Database: `postgres`

## 🚀 Depois que Conectar

Quando a conexão funcionar:

```bash
# 1. Criar tabelas
npm run db:push

# 2. Criar conta de desenvolvimento
npm run db:seed

# 3. Rodar o projeto
npm run dev

# 4. Fazer login
# Email: dev@conectabr.com
# Senha: dev123456
```

## 🆘 Ainda com Problema?

### Opção 1: Criar Novo Projeto Supabase
1. Crie um novo projeto
2. Anote a senha (sem caracteres especiais)
3. Copie a nova connection string

### Opção 2: Usar SQLite Localmente (Desenvolvimento)
Edite `prisma/schema.prisma`:

```prisma
datasource db {
  provider = "sqlite"
  url      = "file:./dev.db"
}
```

Depois:
```bash
npm run db:push
npm run db:seed
npm run dev
```

---

**Boa sorte!** 🚀
