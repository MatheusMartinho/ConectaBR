# 🔑 Conta de Desenvolvimento - ConectaBR

## 📧 Credenciais

Para facilitar o desenvolvimento e testes, criei uma conta pré-configurada:

```
Email: dev@conectabr.com
Senha: dev123456
Tier: PRO
```

## 🚀 Como Usar

### 1. Configurar o Banco de Dados

Primeiro, certifique-se de ter o `.env.local` configurado com suas credenciais:

```bash
# .env.local
DATABASE_URL="postgresql://..."
NEXTAUTH_SECRET="sua-chave-secreta"
UPSTASH_REDIS_REST_URL="https://..."
UPSTASH_REDIS_REST_TOKEN="..."
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 2. Gerar Prisma Client e Criar Tabelas

```bash
npm run db:generate
npm run db:push
```

### 3. Criar a Conta de Desenvolvimento

```bash
npm run db:seed
```

Você verá:
```
🌱 Seeding database...
✅ Usuário de desenvolvimento criado:
📧 Email: dev@conectabr.com
🔑 Senha: dev123456
🎯 Tier: PRO
🚀 Você pode fazer login com essas credenciais!
```

### 4. Rodar o Projeto

```bash
npm run dev
```

### 5. Fazer Login

1. Acesse: http://localhost:3000/login
2. Use as credenciais:
   - **Email**: `dev@conectabr.com`
   - **Senha**: `dev123456`
3. Você será redirecionado para o dashboard!

## 🎯 Features da Conta PRO

Com a conta PRO, você tem acesso a:

- ✅ **500 consultas/mês** (vs 50 do FREE)
- ✅ Todas as features do dashboard
- ✅ Stats em tempo real
- ✅ Sistema de follows
- ✅ Alertas
- ✅ Busca avançada

## 🔧 Resetar a Conta

Se precisar resetar a conta ou criar novamente:

```bash
npm run db:seed
```

O script usa `upsert`, então é seguro rodar múltiplas vezes.

## 📝 Outras Contas de Teste

Você pode criar mais contas manualmente:

### Via Interface (Registro)
1. Acesse: http://localhost:3000/register
2. Preencha o formulário
3. A conta será criada com tier FREE

### Via Prisma Studio
```bash
npm run db:studio
```

Acesse http://localhost:5555 e edite diretamente no banco.

## 🐛 Troubleshooting

### Erro: "Email já cadastrado"
A conta já existe! Use as credenciais acima para fazer login.

### Erro: "Cannot find module '@prisma/client'"
Execute:
```bash
npm run db:generate
```

### Erro: "User not found"
Execute o seed novamente:
```bash
npm run db:seed
```

## 🔐 Segurança

**⚠️ IMPORTANTE**: Esta conta é apenas para desenvolvimento local!

- ❌ Nunca use em produção
- ❌ Nunca commite credenciais reais
- ✅ Use variáveis de ambiente
- ✅ Mude a senha em produção

## 📊 Dados de Teste

Após fazer login, você pode:

1. **Buscar empresas**:
   - CNPJ: `00000000000191` (Banco do Brasil)
   - CNPJ: `33000167000101` (Petrobras)
   - CNPJ: `60701190000104` (Itaú)

2. **Testar busca por nome**:
   - "Banco do Brasil"
   - "Petrobras"
   - "Vale"

3. **Ver stats**:
   - Dashboard mostrará suas estatísticas
   - Cards de consultas, follows, etc.

## 🎉 Pronto!

Agora você pode testar todas as features do ConectaBR com uma conta PRO! 🚀

---

**Criado em**: 23/10/2024  
**Versão**: 0.2.0
