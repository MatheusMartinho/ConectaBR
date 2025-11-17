# ConectaBR 🇧🇷

> ChatGPT para dados públicos brasileiros - Plataforma de inteligência empresarial

## 🚀 Stack Tecnológica

- **Framework**: Next.js 15 (App Router)
- **Linguagem**: TypeScript
- **Estilização**: Tailwind CSS + shadcn/ui
- **Banco de Dados**: PostgreSQL (Supabase)
- **Cache**: Redis (Upstash)
- **ORM**: Prisma
- **API**: tRPC
- **Autenticação**: NextAuth.js v5
- **IA**: Anthropic Claude
- **Pagamentos**: Stripe

## 📦 Instalação

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar variáveis de ambiente

Copie o arquivo `.env.example` para `.env.local` e preencha as variáveis:

```bash
cp .env.example .env.local
```

**Variáveis obrigatórias para desenvolvimento:**

```env
# Database (Supabase - criar conta grátis em supabase.com)
DATABASE_URL="postgresql://..."

# Auth (gerar com: openssl rand -base64 32)
NEXTAUTH_SECRET="sua-chave-secreta"
NEXTAUTH_URL="http://localhost:3000"

# Redis (Upstash - criar conta grátis em upstash.com)
UPSTASH_REDIS_REST_URL="https://..."
UPSTASH_REDIS_REST_TOKEN="..."

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

**Variáveis opcionais (para funcionalidades avançadas):**

```env
# OAuth Providers
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
GITHUB_ID=""
GITHUB_SECRET=""

# Anthropic (para IA)
ANTHROPIC_API_KEY="sk-ant-..."

# Stripe (para pagamentos)
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
```

### 3. Configurar banco de dados

```bash
# Gerar Prisma Client
npm run db:generate

# Criar tabelas no banco
npm run db:push

# (Opcional) Abrir Prisma Studio para visualizar dados
npm run db:studio
```

### 4. Rodar em desenvolvimento

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## 🏗️ Estrutura do Projeto

```
conectabr/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Páginas de autenticação
│   │   ├── login/
│   │   └── register/
│   ├── (dashboard)/       # Páginas protegidas
│   │   └── dashboard/
│   ├── api/               # API Routes
│   │   ├── auth/          # NextAuth endpoints
│   │   └── trpc/          # tRPC endpoints
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx           # Landing page
├── components/            # Componentes React
│   └── ui/               # shadcn/ui components
├── lib/                   # Utilitários
│   ├── api/              # Integrações externas
│   ├── trpc/             # tRPC client
│   ├── auth.ts           # NextAuth config
│   ├── db.ts             # Prisma client
│   └── utils.ts
├── prisma/
│   └── schema.prisma     # Schema do banco
├── server/               # tRPC server
│   ├── routers/          # API routers
│   ├── context.ts
│   └── trpc.ts
└── types/                # TypeScript types
```

## 🎯 Funcionalidades

### MVP (Fase 1)

- ✅ Autenticação (email/senha + OAuth)
- ✅ Busca de CNPJ via BrasilAPI
- ✅ Cache com Redis
- ✅ Rate limiting por tier
- ✅ Landing page moderna
- 🔄 Dashboard de busca
- 🔄 Perfil de empresa
- 🔄 Sistema de follows

### Fase 2 (IA + Social)

- 🔄 Busca em linguagem natural (Claude)
- 🔄 Feed de atividades
- 🔄 Alertas automáticos
- 🔄 Análise de risco

### Fase 3 (Monetização)

- 🔄 Integração Stripe
- 🔄 Planos Pro/Business
- 🔄 API pública
- 🔄 Webhooks

## 📊 Planos de Preço

| Plano | Preço | Consultas/mês | Features |
|-------|-------|---------------|----------|
| **Free** | R$ 0 | 50 | Dados básicos de CNPJ |
| **Pro** | R$ 49 | 500 | + IA + Alertas + API |
| **Business** | R$ 199 | 5.000 | + Webhooks + SLA 99.9% |

## 🔧 Scripts Disponíveis

```bash
npm run dev          # Rodar em desenvolvimento
npm run build        # Build para produção
npm run start        # Rodar build de produção
npm run lint         # Lint do código
npm run db:push      # Sync Prisma schema com DB
npm run db:studio    # Abrir Prisma Studio
npm run db:generate  # Gerar Prisma Client
```

## 🌐 Deploy

### Vercel (Recomendado)

1. Push para GitHub
2. Importar no Vercel
3. Configurar variáveis de ambiente
4. Deploy automático!

### Outras opções

- Railway
- Render
- AWS/GCP/Azure

## 📝 APIs Utilizadas

- **BrasilAPI**: Dados de CNPJ e CEP (100% grátis)
- **IBGE**: Dados geográficos
- **Portal da Transparência**: Licitações
- **Anthropic Claude**: IA para busca natural

## 🤝 Contribuindo

Este é um projeto privado em desenvolvimento. Contribuições serão aceitas após o lançamento público.

## 📄 Licença

Proprietary - Todos os direitos reservados

## 📧 Contato

Para dúvidas ou suporte: contato@conectabr.com.br

---

**Status**: 🚧 Em desenvolvimento ativo
**Lançamento previsto**: 6 semanas
**Meta**: Primeira venda em 8 semanas
