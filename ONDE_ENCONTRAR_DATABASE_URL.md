# 🔍 Onde Encontrar a DATABASE_URL no Supabase

## ❌ O Que Você Me Mostrou

Você me mostrou a **Project API** que tem:
- Project URL: `https://dkauyyrsxlyiogiputvf.supabase.co`
- API Key: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

**Isso NÃO é o que precisamos!** ❌

## ✅ O Que Precisamos

Precisamos da **Connection String do PostgreSQL Database**.

## 📍 Como Encontrar

### Passo a Passo:

1. No Supabase Dashboard, vá em **Settings** (ícone de engrenagem no canto inferior esquerdo)

2. Clique em **Database** (no menu lateral)

3. Role até a seção **Connection String**

4. Você verá algo assim:

```
Connection string
URI
postgresql://postgres:[YOUR-PASSWORD]@db.dkauyyrsxlyiogiputvf.supabase.co:5432/postgres
```

5. Clique em **URI** (não em "Session mode" ou "Transaction mode")

6. Copie a string completa

7. **IMPORTANTE**: Substitua `[YOUR-PASSWORD]` pela senha que você criou quando criou o projeto

## 📝 Exemplo

Se sua senha for `MinhaSenh@123`, a connection string ficaria:

```
postgresql://postgres:MinhaSenh@123@db.dkauyyrsxlyiogiputvf.supabase.co:5432/postgres
```

**MAS ATENÇÃO**: Se a senha tiver caracteres especiais como `@`, você precisa codificá-los:
- `@` vira `%40`
- `#` vira `%23`
- `$` vira `%24`

Então ficaria:
```
postgresql://postgres:MinhaSenh%40123@db.dkauyyrsxlyiogiputvf.supabase.co:5432/postgres
```

## 🔐 Onde Está a Senha?

Se você não lembra a senha:

1. No Supabase, vá em **Settings** → **Database**
2. Procure por **Database password**
3. Clique em **Reset database password**
4. Copie a nova senha (ela só aparece uma vez!)
5. Use essa senha na connection string

## 📸 Onde Clicar

```
Supabase Dashboard
├── Settings (⚙️)
    ├── Database
        ├── Connection string
            └── URI ← COPIE AQUI
```

## ✅ Depois de Copiar

Cole a connection string no arquivo `.env` e `.env.local`:

```env
DATABASE_URL="postgresql://postgres:SUA_SENHA@db.dkauyyrsxlyiogiputvf.supabase.co:5432/postgres"
```

Depois rode:
```bash
npm run db:push
```

---

**Me envie a connection string quando encontrar!** 🚀
