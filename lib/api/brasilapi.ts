interface BrasilAPICompany {
  cnpj: string;
  razao_social: string;
  nome_fantasia: string;
  cnae_fiscal: string;
  descricao_tipo_logradouro: string;
  logradouro: string;
  numero: string;
  complemento: string;
  bairro: string;
  cep: string;
  uf: string;
  codigo_municipio: string;
  municipio: string;
  ddd_telefone_1: string;
  ddd_telefone_2: string;
  ddd_fax: string;
  qualificacao_do_responsavel: string;
  capital_social: string;
  porte: string;
  descricao_porte: string;
  opcao_pelo_simples: boolean;
  data_opcao_pelo_simples: string;
  data_exclusao_do_simples: string;
  opcao_pelo_mei: boolean;
  situacao_especial: string;
  data_situacao_especial: string;
  situacao_cadastral: string;
  data_situacao_cadastral: string;
  motivo_situacao_cadastral: string;
  nm_cidade_exterior: string;
  codigo_natureza_juridica: string;
  data_inicio_atividade: string;
  cnae_fiscal_descricao: string;
  descricao_tipo_logradouro_titulo: string;
  qsa: Array<{
    identificador_de_socio: string;
    nome_socio: string;
    cnpj_cpf_do_socio: string;
    codigo_qualificacao_socio: string;
    percentual_capital_social: string;
    data_entrada_sociedade: string;
    cpf_representante_legal: string;
    nome_representante_legal: string;
    codigo_qualificacao_representante_legal: string;
  }>;
}

export async function fetchCompanyFromBrasilAPI(cnpj: string) {
  const response = await fetch(`https://brasilapi.com.br/api/cnpj/v1/${cnpj}`);

  if (!response.ok) {
    throw new Error(`BrasilAPI error: ${response.status}`);
  }

  const data: BrasilAPICompany = await response.json();

  // Transform to our schema
  return {
    razaoSocial: data.razao_social,
    nomeFantasia: data.nome_fantasia || null,
    situacao: data.situacao_cadastral,
    dataSituacao: data.data_situacao_cadastral
      ? new Date(data.data_situacao_cadastral)
      : null,
    dataAbertura: new Date(data.data_inicio_atividade),
    capitalSocial: parseFloat(data.capital_social.replace(",", ".")),
    naturezaJuridica: data.codigo_natureza_juridica,
    porte: data.descricao_porte,
    cep: data.cep?.replace(/\D/g, "") || null,
    logradouro: data.logradouro || null,
    numero: data.numero || null,
    complemento: data.complemento || null,
    bairro: data.bairro || null,
    municipio: data.municipio || null,
    uf: data.uf || null,
    email: null,
    telefone: data.ddd_telefone_1 || null,
    rawData: data,
    socios: data.qsa.map((s) => ({
      cpfCnpj: s.cnpj_cpf_do_socio,
      nome: s.nome_socio,
      qualificacao: s.codigo_qualificacao_socio,
      dataEntrada: s.data_entrada_sociedade
        ? new Date(s.data_entrada_sociedade)
        : null,
    })),
  };
}

export async function fetchCEP(cep: string) {
  const cleanCEP = cep.replace(/\D/g, "");
  const response = await fetch(`https://brasilapi.com.br/api/cep/v2/${cleanCEP}`);

  if (!response.ok) {
    throw new Error(`CEP não encontrado: ${cep}`);
  }

  return await response.json();
}
