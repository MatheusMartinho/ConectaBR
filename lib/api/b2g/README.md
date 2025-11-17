# 🏛️ APIs B2G - Compras Públicas

Sistema completo de integração com APIs oficiais de compras governamentais brasileiras.

## 📋 APIs Implementadas

### 1. **PNCP** - Portal Nacional de Contratações Públicas 🔥 CRÍTICA
- **Base Legal**: Lei 14.133/2021 (Nova Lei de Licitações)
- **Cobertura**: Federal + Estados + Municípios (5.570 municípios)
- **Dados**: Licitações, Contratos, Itens, Resultados, ARPs
- **Documentação**: https://www.gov.br/pncp/pt-br/integre-se-ao-pncp
- **Autenticação**: OAuth2/JWT (opcional para consultas básicas)

### 2. **Portal da Transparência (CGU)** 🔥 CRÍTICA
- **CEIS**: Cadastro de Empresas Inidôneas e Suspensas
- **CNEP**: Cadastro Nacional de Empresas Punidas (Lei Anticorrupção)
- **CEPIM**: Entidades sem Fins Lucrativos Impedidas
- **Contratos**: Contratos do Poder Executivo Federal
- **Despesas**: Empenhos, Liquidações e Pagamentos
- **Documentação**: https://portaldatransparencia.gov.br/api-de-dados
- **Autenticação**: API Key (obrigatória)

### 3. **Compras.gov.br** ⭐ COMPLEMENTAR
- **Licitações**: Histórico desde 2000 (pré-PNCP)
- **SICAF**: Cadastro de Fornecedores
- **Documentação**: https://compras.dados.gov.br/docs/home.html
- **Autenticação**: Não requer

## 🚀 Instalação

```bash
# Instalar dependências
npm install axios

# Configurar variáveis de ambiente
cp .env.example .env.local

# Solicitar API Keys
# 1. Portal da Transparência: https://portaldatransparencia.gov.br/api-de-dados
# 2. PNCP (opcional): https://www.gov.br/pncp/pt-br/integre-se-ao-pncp
```

## 📝 Configuração

Adicione no `.env.local`:

```env
# Portal da Transparência (OBRIGATÓRIO)
PORTAL_TRANSPARENCIA_API_KEY="sua-chave-aqui"

# PNCP (OPCIONAL - funciona sem chave para consultas básicas)
PNCP_API_KEY=""
```

## 💻 Uso Básico

### Verificar Risco de Fornecedor

```typescript
import { getPortalTransparenciaClient } from '@/lib/api/b2g';

const client = getPortalTransparenciaClient();

// Verificar sanções (CEIS + CNEP + CEPIM)
const risco = await client.verificarRisco('00000000000191', 'Empresa XYZ');

console.log(risco);
// {
//   cnpj: '00000000000191',
//   razaoSocial: 'Empresa XYZ',
//   status: 'RISCO_ALTO',
//   score: 40,
//   sancoes: [...],
//   detalhes: {
//     sancoesVigentes: 2,
//     valorTotalMultas: 500000,
//     contratosSuspensos: 0
//   }
// }
```

### Buscar Licitações Abertas

```typescript
import { getPNCPClient } from '@/lib/api/b2g';

const client = getPNCPClient();

const licitacoes = await client.buscarLicitacoesAbertas('SP', '62'); // SP, setor TI

console.log(licitacoes);
// [
//   {
//     sequencialCompra: '...',
//     nomeOrgao: 'Prefeitura de São Paulo',
//     modalidadeCompra: 'Pregão Eletrônico',
//     valorEstimado: 150000,
//     dataEncerramento: '2024-12-31',
//     ...
//   }
// ]
```

### Calcular Execução de Contrato

```typescript
import { getPortalTransparenciaClient } from '@/lib/api/b2g';

const client = getPortalTransparenciaClient();

const execucao = await client.calcularPercentualExecutado(
  '001/2024',
  '00000000000191',
  1000000
);

console.log(execucao);
// {
//   valorContratado: 1000000,
//   totalEmpenho: 1000000,
//   totalLiquidado: 800000,
//   totalPago: 600000,
//   percentualExecutado: 60
// }
```

### Análise de Histórico de UASG

```typescript
import { getComprasGovClient } from '@/lib/api/b2g';

const client = getComprasGovClient();

const analise = await client.analisarHistoricoUASG('153173', 5); // Últimos 5 anos

console.log(analise);
// {
//   totalLicitacoes: 345,
//   porModalidade: {
//     'Pregão Eletrônico': 280,
//     'Dispensa': 45,
//     'Inexigibilidade': 20
//   },
//   porAno: {
//     2020: 65,
//     2021: 72,
//     2022: 68,
//     2023: 70,
//     2024: 70
//   },
//   valorTotalEstimado: 15000000
// }
```

## ⚡ Rate Limiting

Todos os clientes implementam rate limiting automático:

| API | Horário | Limite |
|-----|---------|--------|
| Portal Transparência | 6h-23h | 400 req/min |
| Portal Transparência | 0h-6h | 700 req/min |
| Portal Transparência (restrito) | - | 180 req/min |
| PNCP | - | 100 req/min (conservador) |
| Compras.gov.br | - | 200 req/min (conservador) |

**Dica**: Agende coletas pesadas para a madrugada (0h-6h) para aproveitar o limite maior do Portal da Transparência.

## 🔗 Correlação de Dados

### JOIN: PNCP → Portal Transparência

```typescript
// 1. Buscar licitação no PNCP
const licitacao = await pncpClient.buscarLicitacaoDetalhes('seq123');

// 2. Buscar resultados (vencedores)
const resultados = await pncpClient.buscarResultados('seq123');

// 3. Verificar risco de cada vencedor
const fornecedoresComRisco = await Promise.all(
  resultados.map(async (r) => ({
    ...r,
    risco: await portalClient.verificarRisco(r.fornecedor.cnpj, r.fornecedor.razaoSocial)
  }))
);
```

### JOIN: Contrato → Despesas

```typescript
// 1. Buscar contratos de um fornecedor
const contratos = await portalClient.buscarContratosPorFornecedor(
  '00000000000191',
  '01/01/2024',
  '31/12/2024'
);

// 2. Para cada contrato, calcular execução
const contratosComExecucao = await Promise.all(
  contratos.map(async (c) => ({
    ...c,
    execucao: await portalClient.calcularPercentualExecutado(
      c.numeroContrato,
      c.cnpjContratado,
      c.valorFinal
    )
  }))
);
```

## 📊 Casos de Uso

### 1. Radar de Licitações

```sql
-- Buscar licitações abertas em SP, setor TI, valor > R$ 100k, prazo > 15 dias
SELECT * FROM licitacoes 
WHERE uf = 'SP' 
  AND situacao = 'Aberta'
  AND valor_estimado >= 100000
  AND DATEDIFF(data_encerramento, NOW()) >= 15
  AND cnae LIKE '62%'
ORDER BY data_encerramento ASC;
```

### 2. Análise de Concorrentes

```sql
-- Top 20 fornecedores de TI em SP (últimos 12 meses)
SELECT 
    f.cnpj, f.razao_social,
    COUNT(c.id) AS qtd_contratos,
    SUM(c.valor_final) AS valor_total
FROM fornecedores f
JOIN contratos c ON f.cnpj = c.cnpj_contratado
WHERE f.cnae LIKE '62%' AND f.uf = 'SP'
  AND c.vigencia_inicio >= DATE_SUB(NOW(), INTERVAL 12 MONTH)
GROUP BY f.cnpj
ORDER BY valor_total DESC LIMIT 20;
```

### 3. Verificação de Risco

```sql
-- Verificar se CNPJ tem sanções vigentes
SELECT * FROM sancoes 
WHERE cpf_cnpj = '00000000000191'
  AND data_fim >= CURRENT_DATE;
```

### 4. Vínculo Contrato → Pagamento

```sql
-- Calcular percentual executado de um contrato
SELECT 
    numero_contrato,
    valor_final AS valor_contratado,
    SUM(CASE WHEN tipo_fase = 'Pagamento' THEN valor ELSE 0 END) AS total_pago,
    (total_pago / valor_final) * 100 AS percentual_executado
FROM contratos c
LEFT JOIN despesas d ON c.id = d.id_contrato
WHERE numero_contrato = '001/2024';
```

## ⚠️ Compliance e Boas Práticas

### LGPD

✅ **Dados de licitações são públicos** (LGPD Art. 4º, § 2º)  
🔴 **CPF de sócios/representantes**: Tratamento cuidadoso, finalidade legítima  
💡 **Recomendação**: Anonimizar CPF em dashboards públicos

### Lei de Acesso à Informação (12.527/2011)

✅ **Uso comercial de dados públicos é permitido**  
⚠️ **Licença**: Creative Commons BY (atribuir fonte)  
💡 **Exemplo**: "Dados: Portal da Transparência/CGU"

### Precedentes Jurídicos

- **STF ADI 4.815 (2015)**: Dados públicos não requerem autorização para uso comercial
- **STJ REsp 1.306.157 (2017)**: Divulgar sanção prescrita gera responsabilidade por dano moral

**Implicação**: SEMPRE validar `dataFimSancao` antes de exibir sanção

### Proibições

🚫 Burlar rate limits  
🚫 Scraping massivo sem API  
🚫 Revender dados brutos sem transformação

## 🛠️ Troubleshooting

### Erro: "API Key do Portal da Transparência é obrigatória"

**Solução**: Solicite a chave em https://portaldatransparencia.gov.br/api-de-dados (resposta em até 24h)

### Erro: "Rate limit exceeded"

**Solução**: O rate limiter está funcionando. Aguarde alguns segundos ou agende para a madrugada.

### Erro: "PNCP retorna 401 Unauthorized"

**Solução**: A API de Consultas oficial requer cadastro. Use a API de Busca (`buscarSimples`) para testes sem autenticação.

## 📚 Referências

- [PNCP - Manual de Integração](https://www.gov.br/pncp/pt-br/central-de-conteudo/manuais)
- [Portal da Transparência - Documentação API](https://portaldatransparencia.gov.br/api-de-dados)
- [Compras.gov.br - Dados Abertos](https://compras.dados.gov.br/docs/home.html)
- [Nova Lei de Licitações - Lei 14.133/2021](http://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/L14133.htm)
- [Lei Anticorrupção - Lei 12.846/2013](http://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12846.htm)

## 🚀 Próximos Passos

1. ✅ Solicitar API Key do Portal da Transparência
2. ✅ Testar PNCP API Busca (sem auth)
3. ⏳ Cadastrar no PNCP para acesso oficial
4. ⏳ Implementar schema Prisma para cache local
5. ⏳ Criar tRPC routers
6. ⏳ Criar componentes UI

---

**Desenvolvido para ConectaBR** 🇧🇷
