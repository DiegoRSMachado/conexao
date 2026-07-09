/* =====================================================================
   FLUXO DO DINHEIRO — a jornada do recurso, do PPA até a ponta.
   ---------------------------------------------------------------------
   Diferente da árvore (que mostra "o que é o quê"), aqui mostramos
   "como o dinheiro anda", em etapas na ordem real, com as bifurcações
   por tipo de ente (município, estado, federal, com/sem fins lucrativos).

   COMO EDITAR:
   - Cada etapa é um objeto em FNS_FLUXO.etapas[].
     • n      -> número da etapa (ordem)
     • titulo -> nome da etapa
     • icone  -> emoji
     • quem   -> quem atua nesta etapa
     • desc   -> o que acontece
     • sistemas -> siglas dos sistemas usados (aparecem como tags)
     • saida  -> texto curto do que "sai" desta etapa para a próxima
   - As bifurcações por tipo de ente ficam em FNS_FLUXO.caminhos[].
   ===================================================================== */

const FNS_FLUXO = {
  titulo: "Fluxo do Dinheiro",
  subtitulo: "da eleição e do PPA até o recurso na ponta",

  // ---- Linha principal: as etapas em ordem ----
  etapas: [
    {
      n: 1, titulo: "Planejamento de Governo e Necessidade Local", icone: "🗳️",
      quem: "População, Conselhos de Saúde, novo governo eleito",
      desc: "Um governo eleito assume com um plano de governo. Em paralelo, o fluxo ideal é ASCENDENTE: conselhos e gestores locais levantam as necessidades de saúde do território. Isso deveria influenciar o planejamento de longo prazo.",
      sistemas: ["PNS", "PMS", "PAS"],
      saida: "Necessidades e diretrizes de saúde levantadas"
    },
    {
      n: 2, titulo: "Plano Plurianual", icone: "📊",
      quem: "Executivo federal + Congresso",
      desc: "As diretrizes viram o PPA (4 anos). Como é impossível detalhar as 5.570 realidades municipais, o PPA traça campos gerais de atuação que guiam os orçamentos anuais seguintes.",
      sistemas: ["PPA"],
      saida: "Diretrizes plurianuais de gasto"
    },
    {
      n: 3, titulo: "LDO e Proposta Orçamentária", icone: "📏",
      quem: "Ministério da Saúde → Congresso",
      desc: "A LDO fixa regras e metas de execução do ano. O MS organiza suas necessidades e envia a PLOA ao Legislativo. Durante a tramitação, há remanejamentos (inclusive para acomodar emendas).",
      sistemas: ["LDO", "PLOA", "SIOP"],
      saida: "Projeto de orçamento em tramitação"
    },
    {
      n: 4, titulo: "LOA — Orçamento Autorizado", icone: "⚖️",
      quem: "Congresso (promulgação)",
      desc: "A LOA é promulgada e vira o orçamento autorizado. Estrutura tudo em códigos: UO 36901 (FNS), Função 10 (Saúde), Subfunção, Ação, RP (Resultado Primário) e GND (custeio ou capital). É o que libera o início da execução.",
      sistemas: ["LOA", "UO 36901", "PTRES", "GND"],
      saida: "Dotação disponível por código"
    },
    {
      n: 5, titulo: "Definição do Recurso: Regular ou Emenda", icone: "🔀",
      quem: "Ministério (discricionário) ou Parlamentar (emenda)",
      desc: "O recurso segue dois grandes caminhos: (A) recursos regulares/obrigatórios e discricionários do próprio Ministério (RP1, RP2, PAC); ou (B) emendas parlamentares (RP6 individual, RP7 bancada, RP8 comissão). As emendas exigem indicação vinculada ao plano local.",
      sistemas: ["RP1", "RP2", "RP6", "RP7", "RP8"],
      saida: "Recurso destinado a um objeto/ente"
    },
    {
      n: 6, titulo: "Portão da Rastreabilidade (ADPF 854)", icone: "🚪",
      quem: "STF / Tribunais de Contas / ente beneficiário",
      desc: "PONTO DE TRAVA para emendas. Por decisão do STF (ADPF 854) e LC 210/2024, a emenda só anda se houver rastreabilidade PRÉVIA: repasse fundo a fundo migrado ao Transferegov, conta-corrente individualizada por emenda, e comprovação aos tribunais de contas. Sem isso, o recurso não é movimentado — vale inclusive para restos a pagar.",
      sistemas: ["ADPF 854", "Transferegov"],
      saida: "Emenda liberada (ou travada) para execução"
    },
    {
      n: 7, titulo: "Proposta e Qualificação Técnica", icone: "🧪",
      quem: "Proponente (ente/entidade) + analistas do FNS",
      desc: "O ente/entidade cadastra a proposta. Para obra, planeja a infraestrutura no SOMASUS (RDC 50). Para equipamento, especifica pela RENEM/SIGEM (faixas de preço do PROCOT). Os analistas (COAINF) avaliam viabilidade técnica e econômica. Emenda casa com a PAS local.",
      sistemas: ["InvestSUS", "SISPROFNS", "SOMASUS", "SIGEM", "RENEM"],
      saida: "Proposta qualificada e aprovada"
    },
    {
      n: 8, titulo: "Formalização e Empenho", icone: "🖊️",
      quem: "FNS (CGAFI) + secretarias",
      desc: "A proposta vira instrumento formal. O empenho (NE) nasce no Corc e só passa a existir legalmente quando registrado no SIAFI (o kernel). Publica-se a Portaria no Diário Oficial. Aqui se escolhe o INSTRUMENTO de repasse (ver bifurcação abaixo).",
      sistemas: ["Corc", "SIAFI", "Diário Oficial"],
      saida: "Empenho registrado + instrumento definido"
    },
    {
      n: 9, titulo: "Instrumento de Repasse (bifurca por ente)", icone: "🛤️",
      quem: "Depende do tipo de ente/entidade — ver caminhos",
      desc: "O caminho do dinheiro muda conforme QUEM recebe: fundo de saúde (município/estado/DF), órgão federal, ou entidade privada (com ou sem fins lucrativos). Cada um usa um instrumento e tem exigências próprias. Veja os 5 caminhos logo abaixo desta etapa.",
      sistemas: ["Transferegov"],
      saida: "Recurso pronto para pagamento pelo caminho certo"
    },
    {
      n: 10, titulo: "Execução Financeira (Pagamento)", icone: "🏧",
      quem: "FNS (execução financeira)",
      desc: "Pelo regime de fichas (solicitações e autorizações de empenho/pagamento assinadas pelas áreas), o FNS prepara a Ordem Bancária (OB) no SIAFI/CISPAG e repassa o dinheiro. Para obras e convênios, o pagamento pode ser retido até superar fases preparatórias (ateste de licitação, início de obra).",
      sistemas: ["SIAFI", "CISPAG"],
      saida: "Dinheiro na conta do destinatário"
    },
    {
      n: 11, titulo: "Aplicação na Ponta", icone: "🎯",
      quem: "Estabelecimento de saúde / gestor local",
      desc: "O recurso é aplicado no fim da linha: CUSTEIO (manutenção, insumos, serviços), INVESTIMENTO (obras/reforma, equipamentos), ou complementações específicas como o PISO DA ENFERMAGEM (complementação federal, LC 210/2024). É onde vira atendimento.",
      sistemas: ["Piso Enfermagem", "PAP", "MAC"],
      saida: "Serviço prestado à população"
    },
    {
      n: 12, titulo: "Monitoramento e Prestação de Contas", icone: "📡",
      quem: "FNS, Conselhos, Tribunais de Contas",
      desc: "Pós-pagamento: obras acompanhadas no SISMOB (que alimenta o ObrasGov), contas do ente declaradas bimestralmente no SIOPS (mínimo constitucional), e gestão avaliada no RAG/RDQA (DigiSUS). Objetivo: evitar Restos a Pagar esquecidos e verificar metas.",
      sistemas: ["SISMOB", "ObrasGov", "SIOPS", "RAG"],
      saida: "Execução comprovada — ou irregularidade detectada"
    },
    {
      n: 13, titulo: "Responsabilização (se falhar)", icone: "⚠️",
      quem: "FNS, controle interno/externo",
      desc: "Se as medidas administrativas se esgotam sem sucesso: instaura-se Tomada de Contas Especial (TCE), responsabilizando o CPF do gestor da época. Devolução de recursos federais via SIS GRU ou PagTesouro (com opção de parcelamento).",
      sistemas: ["TCE", "GRU", "PagTesouro"],
      saida: "Recurso devolvido / gestor responsabilizado"
    }
  ],

  // ---- Bifurcação da etapa 9: por tipo de ente ----
  caminhos: [
    {
      id: "municipio", titulo: "Município / Estado / DF", icone: "🏛️", cor: "#1351B4",
      instrumento: "Transferência Fundo a Fundo (FAF)",
      desc: "Repasse direto do Fundo Nacional para o Fundo de Saúde municipal/estadual/distrital. Exige alinhamento à PAS local. Para obras, pagamento retido até superar fases preparatórias. Modalidade de aplicação 41 (fundo municipal) ou 31 (DF).",
      exige: "Fundo de Saúde ativo · plano/PAS · conta específica (emendas)"
    },
    {
      id: "federal", titulo: "Órgão Federal", icone: "🏢", cor: "#0C326F",
      instrumento: "Termo de Execução Descentralizada (TED)",
      desc: "Quando o recurso vai de um ente federal para outro órgão federal (ex: MS → Fiocruz, Forças Armadas, HFA). Não é fundo a fundo — é descentralização entre a própria União.",
      exige: "Órgão federal executor · plano de trabalho"
    },
    {
      id: "semfins", titulo: "Entidade SEM fins lucrativos", icone: "🤲", cor: "#168821",
      instrumento: "Convênio / Contrato de Repasse",
      desc: "Entidades privadas sem fins lucrativos (ex: Santas Casas, hospitais filantrópicos) firmam convênio ou contrato de repasse. Exigem ateste de licitação e prestação de contas rigorosa. Podem adquirir equipamentos da RENEM.",
      exige: "Habilitação · ateste de licitação · contrapartida"
    },
    {
      id: "comfins", titulo: "Entidade COM fins lucrativos", icone: "🏦", cor: "#7A4B00",
      instrumento: "Contratualização / prestação de serviço ao SUS",
      desc: "Entidades com fins lucrativos, em regra, NÃO recebem transferência voluntária direta; atuam como prestadoras contratadas/complementares ao SUS (contratualização), remuneradas por produção de serviços. Não são o alvo típico de emendas de investimento.",
      exige: "Contrato com o gestor SUS · complementaridade"
    },
    {
      id: "mandataria", titulo: "Via Instituição Financeira", icone: "💳", cor: "#5992ED",
      instrumento: "Contrato de Repasse (mandatária da União)",
      desc: "Para obras de maior porte, o repasse é operacionalizado por instituição financeira federal (Caixa/BB) como mandatária da União. O recurso só é movimentado após regularidade atestada pelo MS.",
      exige: "Mandatária · projeto de engenharia · regularidade"
    }
  ]
};
