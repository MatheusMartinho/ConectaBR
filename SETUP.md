# 🚀 Setup Rápido - ConectaBR

## ✅ Passo 1: Dependências Instaladas
As dependências já foram instaladas com sucesso!

## 📝 Passo 2: Configurar Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto com as seguintes variáveis:

### Configuração Mínima (para desenvolvimento local)

```env
# Database (Supabase)
# 1. Acesse https://supabase.com
# 2. Crie um novo projeto
# 3. Copie a connection string do PostgreSQL
DATABASE_URL="postgresql://postgres:[SUA-SENHA]@db.[SEU-PROJETO].supabase.co:5432/postgres"

# Auth Secret
# Gere com: node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
NEXTAUTH_SECRET="sua-chave-secreta-aqui"
NEXTAUTH_URL="http://localhost:3000"

# Redis (Upstash)
# 1. Acesse https://upstash.com
# 2. Crie um banco Redis
# 3. Copie as credenciais REST
UPSTASH_REDIS_REST_URL="https://[SEU-REDIS].upstash.io"
UPSTASH_REDIS_REST_TOKEN="seu-token-aqui"

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### Opcional (para funcionalidades avançadas)

```env
# OAuth Google (opcional)
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""

# OAuth GitHub (opcional)
GITHUB_ID=""
GITHUB_SECRET=""

# Anthropic Claude (para IA - opcional)
ANTHROPIC_API_KEY="sk-ant-..."

# Stripe (para pagamentos - opcional)
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
```

## 🗄️ Passo 3: Configurar Banco de Dados

Depois de configurar o `DATABASE_URL`, execute:

```bash
# Gerar Prisma Client
npm run db:generate

# Criar tabelas no banco
npm run db:push
```

## 🎯 Passo 4: Rodar o Projeto

```bash
npm run dev
```

Acesse: http://localhost:3000

## 📊 Passo 5: Testar Funcionalidades

### 1. Criar uma conta
- Acesse http://localhost:3000/register
- Crie uma conta com email e senha

### 2. Fazer login
- Acesse http://localhost:3000/login
- Entre com suas credenciais

### 3. Buscar uma empresa
- No dashboard, busque por um CNPJ válido
- Exemplo: `00000000000191` (Banco do Brasil)

## 🔧 Comandos Úteis

```bash
# Desenvolvimento
npm run dev              # Rodar servidor de desenvolvimento
npm run build            # Build para produção
npm run start            # Rodar build de produção

# Banco de dados
npm run db:generate      # Gerar Prisma Client
npm run db:push          # Sync schema com DB
npm run db:studio        # Abrir Prisma Studio (GUI)

# Linting
npm run lint             # Verificar código
```

## 🐛 Troubleshooting

### Erro: "NEXTAUTH_SECRET is not set"
- Gere uma chave com: `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`
- Adicione no `.env.local`

### Erro: "Can't reach database server"
- Verifique se o `DATABASE_URL` está correto
- Teste a conexão no Supabase Dashboard

### Erro: "Redis connection failed"
- Verifique as credenciais do Upstash
- Certifique-se de usar as credenciais REST (não as nativas)

### Erro ao buscar CNPJ
- A BrasilAPI pode estar instável
- Tente novamente em alguns segundos
- Verifique se o CNPJ tem 14 dígitos

## 📚 Próximos Passos

1. ✅ Configurar OAuth (Google/GitHub) para login social
2. ✅ Integrar Anthropic Claude para busca em linguagem natural
3. ✅ Configurar Stripe para monetização
4. ✅ Implementar sistema de alertas
5. ✅ Criar API pública

## 🆘 Precisa de Ajuda?

- Documentação: `/README.md`
- Issues: Abra uma issue no repositório
- Email: contato@conectabr.com.br

---

**Status**: ✅ Projeto configurado e pronto para desenvolvimento!
