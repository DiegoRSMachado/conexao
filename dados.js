/* =====================================================================
   BASE DE DADOS — ECOSSISTEMA E FINANCIAMENTO DO FNS
   ---------------------------------------------------------------------
   ESTE É O ÚNICO ARQUIVO QUE VOCÊ PRECISA EDITAR PARA MUDAR O CONTEÚDO.
   O código do app lê esta árvore e desenha tudo sozinho.

   COMO EDITAR (regras simples):
   - Cada item é um NÓ: { id, titulo, sigla, icone, desc, fonte, filhos:[] }
     • id     -> texto único, sem espaço (ex: "loa"). NÃO repita ids.
     • titulo -> nome que aparece no card (ex: "Lei Orçamentária Anual")
     • sigla  -> sigla curta que aparece no nó (ex: "LOA"). Pode ser "".
     • icone  -> um emoji. Puramente visual.
     • desc   -> a explicação que abre ao clicar. Pode ser longa.
     • fonte  -> de onde veio (Cartilha 2026 / PPTX CNS / Reunião). Opcional.
     • filhos -> lista de outros nós dentro deste. Use [] se não tiver.

   - PARA ADICIONAR: copie um bloco { ... } inteiro, cole no "filhos"
     do pai desejado, e troque os textos. Cuidado com as vírgulas.
   - PARA REMOVER: apague o bloco { ... } inteiro (e a vírgula).

   Dica: sempre feche chaves {} e colchetes []. Se o app abrir em branco,
   provavelmente faltou uma vírgula ou uma chave — confira o último item
   que você mexeu.
   ===================================================================== */

const FNS_META = {
  titulo: "Ecossistema do Financiamento — FNS",
  subtitulo: "Fundo Nacional de Saúde · da origem do recurso à ponta",
  versao: "2.0",
  atualizado: "2026-07-08"
};

const FNS_ARVORE = {
  id: "raiz",
  titulo: "Financiamento no FNS",
  sigla: "FNS",
  icone: "🔷",
  desc: "O Fundo Nacional de Saúde é a Unidade Orçamentária 36901 do Ministério da Saúde. Concentra cerca de R$ 250 bilhões (de um total de ~R$ 270 bi do MS) e é responsável por orientar, supervisionar, apoiar e desenvolver o financiamento público da saúde — muito além de apenas empenhar e pagar.",
  fonte: "PPTX CNS · Reunião",
  filhos: [

    /* ============ 0. ESTRUTURA DO FNS (COORDENAÇÕES) ============ */
    {
      id: "estrutura",
      titulo: "Estrutura do FNS (Coordenações)",
      sigla: "DEFNS",
      icone: "🏢",
      desc: "A Diretoria-Executiva do Fundo Nacional de Saúde (DEFNS) se organiza em coordenações-gerais, cada uma com um papel na cadeia do financiamento. Entender quem faz o quê ajuda a saber a quem recorrer em cada fase.",
      fonte: "Portal FNS",
      filhos: [
        { id: "cgin", titulo: "Coord.-Geral de Governança e Informações", sigla: "CGIN", icone: "🧭",
          desc: "Responsável por governança, dados, informações gerenciais e integração de sistemas do FNS. É a coordenação por trás do ecossistema InvestSUS e da consolidação da informação (contexto do Conexão FNS).",
          fonte: "Portal FNS · PPTX CNS", filhos: [] },
        { id: "cgac", titulo: "Coord.-Geral de Acompanhamento e Análise de Contas", sigla: "CGAC", icone: "🔎",
          desc: "Cuida do acompanhamento e da análise de contas. Abriga a COAINF (Coordenação de Análise de Investimentos e Infraestrutura), que administra o SIGEM/RENEM e analisa tecnicamente as propostas de equipamentos e obras.",
          fonte: "Portal FNS", filhos: [
            { id: "coainf", titulo: "Coord. de Análise de Investimentos e Infraestrutura", sigla: "COAINF", icone: "📐",
              desc: "Analisa a viabilidade técnico-econômica de propostas de investimento (equipamentos e infraestrutura) e administra o banco de dados do SIGEM/RENEM. Emite pareceres e diligências.",
              fonte: "Portal FNS", filhos: [] }
          ] },
        { id: "cgafi", titulo: "Coord.-Geral de Execução Orçamentária e Financeira", sigla: "CGAFI/CGEOFC", icone: "🏧",
          desc: "Responsável pela execução orçamentária, financeira e contábil — empenho, ordem bancária e pagamento no SIAFI/CISPAG.",
          fonte: "Portal FNS", filhos: [] },
        { id: "cgnoex", titulo: "Coord.-Geral de Normas e Orientação da Execução", sigla: "CGNOEX", icone: "📚",
          desc: "Define normas e orienta a execução das transferências (convênios, contratos de repasse, fundo a fundo).",
          fonte: "Portal FNS", filhos: [] },
        { id: "cogad", titulo: "Coord.-Geral de Gestão Administrativa", sigla: "COGAD", icone: "🗄️",
          desc: "Gestão administrativa interna do Fundo (apoio, logística, pessoal).",
          fonte: "Portal FNS", filhos: [] },
        { id: "cgdev", titulo: "Coord.-Geral de Desenvolvimento e Sustentação de Sistemas", sigla: "CGDEV", icone: "🖥️",
          desc: "Desenvolve e sustenta os sistemas de informação do FNS (a camada tecnológica que roda InvestSUS e integrações).",
          fonte: "Portal FNS", filhos: [] }
      ]
    },

    /* ============ 1. ORIGEM DO RECURSO ============ */
    {
      id: "origem",
      titulo: "Origem do Recurso",
      sigla: "",
      icone: "💰",
      desc: "De onde vem o dinheiro que abastece o FNS antes de ser planejado e distribuído.",
      fonte: "Reunião · Cartilha 2026",
      filhos: [
        { id: "uo36901", titulo: "Unidade Orçamentária do FNS", sigla: "UO 36901", icone: "🔢",
          desc: "Código que identifica e separa o orçamento do FNS dentro do Ministério da Saúde (órgão 36000). Ao analisar a PLOA/LOA é preciso filtrar por 36901 para ver o que realmente é do Fundo, sem misturar com FUNASA, Fiocruz, ANS, Anvisa. Centraliza o planejamento e a execução orçamentária das secretarias finalísticas (SAPS, SAES, SVSA).",
          fonte: "Reunião", filhos: [] },
        { id: "tesouro", titulo: "Recursos do Tesouro / Orçamento Federal", sigla: "", icone: "🏦",
          desc: "Fonte principal: recursos obrigatórios, discricionários e emendas parlamentares repassados pelo orçamento da União à saúde.",
          fonte: "Reunião", filhos: [] },
        { id: "ans", titulo: "Ressarcimento de Planos de Saúde", sigla: "ANS", icone: "↩️",
          desc: "Quando um beneficiário de plano privado usa o SUS, a operadora ressarce o sistema público via ANS. Retorna cerca de R$ 4 bilhões/ano ao financiamento.",
          fonte: "Reunião", filhos: [] },
        { id: "bets", titulo: "Loterias e Apostas", sigla: "Bets", icone: "🎲",
          desc: "Fontes indiretas de arrecadação previstas em regulamentação, cujos recursos retornam ao sistema de saúde para mitigar impactos à saúde pública e mental.",
          fonte: "Reunião", filhos: [] }
      ]
    },

    /* ============ 2. PLANEJAMENTO E ORÇAMENTO ============ */
    {
      id: "planejamento",
      titulo: "Planejamento e Orçamento",
      sigla: "",
      icone: "📋",
      desc: "A cadeia que transforma necessidade em dotação. O fluxo ideal é ascendente: começa nos conselhos e planos locais e sobe até o orçamento federal.",
      fonte: "Cartilha 2026 · PPTX CNS · Reunião",
      filhos: [
        { id: "pns", titulo: "Plano Nacional / Estadual / Municipal de Saúde", sigla: "PNS/PES/PMS", icone: "🗺️",
          desc: "Instrumentos de planejamento do SUS que definem objetivos, metas e indicadores do quadriênio. A demanda por recurso precisa estar alinhada a eles.",
          fonte: "PPTX CNS", filhos: [] },
        { id: "pas", titulo: "Programação Anual de Saúde", sigla: "PAS", icone: "📆",
          desc: "Anualiza as metas do plano de saúde e prevê a alocação de recursos. Uma emenda parlamentar só é aprovada se casar com a PAS do ente beneficiário.",
          fonte: "PPTX CNS · Reunião", filhos: [] },
        { id: "ppa", titulo: "Plano Plurianual", sigla: "PPA", icone: "📊",
          desc: "Planejamento de longo prazo (4 anos) que deve receber influência ascendente dos conselhos e planos locais das 5.570 realidades municipais. Traça diretrizes gerais que guiam o recurso até o atendimento à população.",
          fonte: "Reunião · Cartilha 2026", filhos: [] },
        { id: "ldo", titulo: "Lei de Diretrizes Orçamentárias", sigla: "LDO", icone: "📏",
          desc: "Estabelece regras, condicionantes e metas de execução sobre o orçamento. Exemplo real: a LDO exigiu que o FNS executasse (pagasse) 65% de um volume de recursos obrigatórios até início de julho — gerando esforço emergencial das equipes.",
          fonte: "Reunião · Cartilha 2026", filhos: [] },
        { id: "ploa", titulo: "Projeto de Lei Orçamentária Anual", sigla: "PLOA", icone: "📝",
          desc: "Proposta orçamentária que o Ministério da Saúde envia ao Legislativo. Durante a tramitação sofre remanejamentos (ex: realocação de discricionário para acomodar emendas) antes de virar LOA.",
          fonte: "Reunião", filhos: [] },
        { id: "loa", titulo: "Lei Orçamentária Anual", sigla: "LOA", icone: "⚖️",
          desc: "Documento final que autoriza o orçamento. Repleto de tabelas e códigos estruturantes (Função, Subfunção, UO) em vez de descrições. Quem não entende as 'letrinhas' não rastreia o dinheiro. Sua promulgação permite iniciar empenho, liquidação e pagamento.",
          fonte: "Reunião · Cartilha 2026", filhos: [] },
        { id: "cfp", titulo: "Código da Funcional Programática", sigla: "CFP", icone: "🧬",
          desc: "A 'anatomia' do gasto. Exemplo da cartilha: 10.302.5118.8535.0026 → 10=Função Saúde, 302=Subfunção (Assistência hospitalar), 5118=Programa, 8535=Ação, 0026=Localizador.",
          fonte: "PPTX CNS · Cartilha 2026", filhos: [
            { id: "funcao10", titulo: "Função 10 — Saúde", sigla: "10", icone: "🏥",
              desc: "Toda despesa de saúde carrega a função 10.", fonte: "Cartilha 2026", filhos: [] },
            { id: "sub301", titulo: "Subfunção 301 — Atenção Primária", sigla: "301", icone: "🩺",
              desc: "Recurso voltado à Atenção Primária à Saúde (básica).", fonte: "Reunião · Cartilha 2026", filhos: [] },
            { id: "sub302", titulo: "Subfunção 302 — Assistência Hospitalar e Ambulatorial", sigla: "302", icone: "🏨",
              desc: "Recurso de média e alta complexidade / atenção especializada.", fonte: "Cartilha 2026", filhos: [] }
          ] },
        { id: "ptres", titulo: "Plano de Trabalho Resumido", sigla: "PTRES", icone: "🗂️",
          desc: "Classificador de desdobramento detalhado do orçamento usado nos sistemas de execução do governo.",
          fonte: "Reunião", filhos: [] },
        { id: "gnd", titulo: "Grupo de Natureza da Despesa", sigla: "GND", icone: "🏷️",
          desc: "Classificação econômica da despesa: define se o recurso é CUSTEIO (corrente — manutenção, insumos, serviços) ou CAPITAL (investimento — obras, equipamentos).",
          fonte: "Reunião · Cartilha 2026", filhos: [
            { id: "corrente", titulo: "Despesa Corrente (Custeio)", sigla: "GND 3", icone: "🔧",
              desc: "Manutenção, insumos, serviços, custeio operacional. Não gera patrimônio.", fonte: "Cartilha 2026", filhos: [] },
            { id: "capital", titulo: "Despesa de Capital (Investimento)", sigla: "GND 4", icone: "🏗️",
              desc: "Obras estruturais e compra de equipamentos. Gera patrimônio.", fonte: "Cartilha 2026", filhos: [] }
          ] }
      ]
    },

    /* ============ 3. EMENDAS PARLAMENTARES ============ */
    {
      id: "emendas",
      titulo: "Emendas Parlamentares",
      sigla: "RP",
      icone: "🔷",
      desc: "Grande parte do orçamento é definida pelo Legislativo. O Resultado Primário (RP) classifica a natureza e o comportamento de execução do recurso. Regra recente: toda emenda precisa estar vinculada ao plano e à programação local de saúde do ente beneficiário.",
      fonte: "Reunião · Cartilha 2026",
      filhos: [
        { id: "rp1", titulo: "Recurso Obrigatório", sigla: "RP1", icone: "🔒",
          desc: "Recurso orçamentário de caráter obrigatório, regular e automático.", fonte: "Reunião", filhos: [] },
        { id: "rp2", titulo: "Discricionário do Ministério", sigla: "RP2", icone: "🎛️",
          desc: "Recurso discricionário sob responsabilidade dos secretários, para cobrir vazios assistenciais. Exige aprovação de proposta.", fonte: "Reunião", filhos: [] },
        { id: "pac", titulo: "Discricionário Especial (PAC)", sigla: "PAC", icone: "🚧",
          desc: "Recursos do Programa de Aceleração do Crescimento com garantia legal de NÃO poderem ser contingenciados.", fonte: "Reunião", filhos: [] },
        { id: "rp6", titulo: "Emenda Individual Impositiva", sigla: "RP6", icone: "👤",
          desc: "Emenda individual de execução obrigatória. Metas, valores e CNPJs beneficiados devem coincidir com o plano de saúde local do ente.", fonte: "Reunião · Cartilha 2026", filhos: [] },
        { id: "rp7", titulo: "Emenda de Bancada", sigla: "RP7", icone: "👥",
          desc: "Emenda direcionada por bancada parlamentar estadual.", fonte: "Reunião", filhos: [] },
        { id: "rp8", titulo: "Emenda de Comissão", sigla: "RP8", icone: "🏢",
          desc: "Emenda direcionada por comissões parlamentares.", fonte: "Reunião", filhos: [] },
        { id: "rp9", titulo: "Emenda de Relator (Orçamento Secreto)", sigla: "RP9", icone: "🚫",
          desc: "Antigas emendas de relator, proibidas desde 2022/2023. Ainda existem saldos travados em Restos a Pagar.", fonte: "Reunião", filhos: [] },
        { id: "impedimento", titulo: "Impedimento de Ordem Técnica", sigla: "", icone: "⛔",
          desc: "Emendas impositivas NÃO são executadas em caso de impedimento técnico (LDO 2026 art. 76 e LC 210/2024): falta de projeto de engenharia aprovado, falta de licença ambiental, não comprovação de capacidade de custeio futuro, incompatibilidade com a política pública, entre outros.",
          fonte: "Cartilha 2026", filhos: [] },
        { id: "adpf854", titulo: "ADPF 854 — Rastreabilidade das Emendas (STF)", sigla: "ADPF 854", icone: "⚖️",
          desc: "Decisão do STF (rel. Min. Flávio Dino) que declarou inconstitucional o 'orçamento secreto' e passou a condicionar o caminho do dinheiro das emendas de saúde. Efeitos concretos no fluxo do FNS: (1) o repasse de emendas fundo a fundo foi migrado obrigatoriamente para o Transferegov.br; (2) exige conta-corrente específica e individualizada por emenda (ou por objeto, no caso de bancada/comissão) — sem a conta aberta, o recurso não é movimentado; (3) a transparência e a rastreabilidade devem ser PRÉVIAS à execução, alcançando inclusive restos a pagar; (4) a partir de 2026, a execução só começa após o ente comprovar aos tribunais de contas o cumprimento das regras. Consolidada em parte pela LC 210/2024. É, na prática, um 'portão' que trava ou libera a emenda antes do empenho.",
          fonte: "STF · ADPF 854 · LC 210/2024", filhos: [] }
      ]
    },

    /* ============ 4. QUEM É QUEM (ATORES) ============ */
    {
      id: "atores",
      titulo: "Quem é Quem no Processo",
      sigla: "",
      icone: "👥",
      desc: "O ecossistema é federativo e interinstitucional. Cada ator tem papel definido na cadeia do recurso.",
      fonte: "Cartilha 2026 · PPTX CNS",
      filhos: [
        { id: "concedente", titulo: "Concedente", sigla: "", icone: "🎁",
          desc: "Órgão público que oferta os programas e concede o recurso (o Ministério da Saúde / FNS).", fonte: "Cartilha 2026", filhos: [] },
        { id: "proponente", titulo: "Proponente", sigla: "", icone: "✋",
          desc: "Ente ou entidade que apresenta a proposta de projeto ao concedente, mediante programas previamente elencados.", fonte: "Cartilha 2026", filhos: [] },
        { id: "convenente", titulo: "Convenente", sigla: "", icone: "🤝",
          desc: "Proponente cuja proposta foi aprovada e que celebra o convênio — responsável pela execução do objeto.", fonte: "Cartilha 2026", filhos: [] },
        { id: "contratante", titulo: "Contratante", sigla: "", icone: "📄",
          desc: "Órgão ou entidade que firma contrato de repasse.", fonte: "Cartilha 2026", filhos: [] },
        { id: "mandataria", titulo: "Mandatária da União", sigla: "", icone: "🏦",
          desc: "Instituição financeira federal oficial (Caixa/BB) que operacionaliza o repasse por intermédio do contrato de repasse, atuando em nome da União.", fonte: "Cartilha 2026", filhos: [] },
        { id: "orgaoscontrole", titulo: "Órgãos de Controle", sigla: "", icone: "🔍",
          desc: "Recebem informações sobre a aplicação dos recursos e fiscalizam a regularidade (ex: TCU, CGU, Conselhos de Saúde).", fonte: "Cartilha 2026", filhos: [] },
        { id: "fns_ator", titulo: "Fundo Nacional de Saúde", sigla: "FNS", icone: "🔷",
          desc: "Gere, transfere, monitora e publica informações sobre o financiamento federal do SUS.", fonte: "PPTX CNS", filhos: [] }
      ]
    },

    /* ============ 5. INSTRUMENTOS / MODALIDADES DE REPASSE ============ */
    {
      id: "instrumentos",
      titulo: "Instrumentos de Repasse",
      sigla: "",
      icone: "🔀",
      desc: "As formas legais pelas quais o dinheiro sai do FNS e chega ao destino. Cada uma tem regras próprias.",
      fonte: "Cartilha 2026 · Reunião",
      filhos: [
        { id: "faf", titulo: "Transferência Fundo a Fundo", sigla: "FAF", icone: "💸",
          desc: "Repasse direto do fundo federal aos fundos estaduais/municipais, exige alinhamento à PAS local. Para obras, o pagamento fica retido até o ente superar fases preparatórias (ex: início da obra).", fonte: "Cartilha 2026 · Reunião", filhos: [] },
        { id: "convenio", titulo: "Convênio", sigla: "", icone: "📜",
          desc: "Instrumento que exige da entidade/prefeitura o envio do 'ateste de licitação' antes da liberação. Firmado via Transferegov.", fonte: "Cartilha 2026 · Reunião", filhos: [] },
        { id: "contratorepasse", titulo: "Contrato de Repasse", sigla: "", icone: "🏦",
          desc: "Repasse operado por instituição financeira federal (mandatária da União, ex: Caixa). Recursos geridos pela mandatária somente após regularidade atestada pelo MS.", fonte: "Cartilha 2026", filhos: [] },
        { id: "ted", titulo: "Termo de Execução Descentralizada", sigla: "TED", icone: "🔄",
          desc: "Transferência de recursos de um ente federal para outro órgão federal (ex: MS → Fiocruz, Forças Armadas, HFA).", fonte: "Cartilha 2026", filhos: [] },
        { id: "aplicacaodireta", titulo: "Aplicação Direta", sigla: "Mod. 90", icone: "🎯",
          desc: "Recurso para o próprio custeio interno da secretaria/ministério (cursos, passagens, diárias).", fonte: "Reunião · Cartilha 2026", filhos: [] },
        { id: "termocompromisso", titulo: "Termo de Compromisso", sigla: "", icone: "✍️",
          desc: "Instrumento de pactuação para execução de objeto específico previsto na cartilha.", fonte: "Cartilha 2026", filhos: [] },
        { id: "emendapix", titulo: "Transferência Especial (Emenda Pix)", sigla: "", icone: "⚡",
          desc: "Operada centralmente pelo MGI; requer parecer setorial das secretarias de saúde sobre a adequação.", fonte: "Reunião", filhos: [] }
      ]
    },

    /* ============ 6. BLOCOS DE FINANCIAMENTO (DESTINO / PONTA) ============ */
    {
      id: "blocos",
      titulo: "Blocos de Financiamento",
      sigla: "",
      icone: "🎯",
      desc: "Onde o dinheiro é efetivamente aplicado na ponta — os grandes destinos assistenciais do recurso.",
      fonte: "Cartilha 2026 · Reunião",
      filhos: [
        { id: "aps", titulo: "Atenção Primária à Saúde", sigla: "APS", icone: "🩺",
          desc: "Foco de ~70% dos municípios pequenos (< 20 mil hab.). Assistência básica na Subfunção 301. Reúne os principais programas de porta de entrada do SUS.",
          fonte: "Reunião · Cartilha 2026", filhos: [
            { id: "saudefamilia", titulo: "Saúde da Família", sigla: "eSF", icone: "👨‍👩‍👧",
              desc: "Estratégia central da APS: equipes de saúde da família vinculadas a território e população.", fonte: "Cartilha 2026", filhos: [] },
            { id: "requalifica", titulo: "Requalificação de UBS", sigla: "", icone: "🏗️",
              desc: "Financia construção, ampliação e reforma de Unidades Básicas de Saúde (investimento/obra, monitorada no SISMOB).", fonte: "Cartilha 2026", filhos: [] },
            { id: "equipubs", titulo: "Equipamentos para UBS", sigla: "", icone: "🩹",
              desc: "Custeia a compra de equipamentos e materiais permanentes para UBS (itens da RENEM, via SIGEM).", fonte: "Cartilha 2026", filhos: [] },
            { id: "brasilsorridente", titulo: "Saúde Bucal — Brasil Sorridente", sigla: "CEO", icone: "🦷",
              desc: "Financia saúde bucal, incluindo Centros de Especialidades Odontológicas (CEO).", fonte: "Cartilha 2026", filhos: [] },
            { id: "academia", titulo: "Programa Academia da Saúde", sigla: "", icone: "🏃",
              desc: "Polos de promoção da saúde e atividade física na comunidade.", fonte: "Cartilha 2026", filhos: [] },
            { id: "ubsf", titulo: "UBS Fluvial", sigla: "UBSF", icone: "🛶",
              desc: "Unidade Básica de Saúde fluvial para populações ribeirinhas da Amazônia.", fonte: "Cartilha 2026", filhos: [] }
          ] },
        { id: "pap", titulo: "Incremento Temporário ao Custeio da APS", sigla: "PAP", icone: "➕",
          desc: "Complementação temporária ao financiamento da Política Nacional de Atenção Básica. Incrementa o Piso de Atenção Primária (PAP) aferido para o município — Modalidade de Aplicação 41 (Fundo Municipal) e 31 (Fundo do DF). Exceção: custeio com vedação constitucional.", fonte: "Cartilha 2026", filhos: [] },
        { id: "mac", titulo: "Incremento Temporário do Teto da Média e Alta Complexidade", sigla: "MAC", icone: "🏨",
          desc: "Custeia os mesmos itens do Teto MAC (cirurgias de redução de fila, transplantes). Centralizado em hospitais regionais, capitais e DF. NÃO pode pagar: inativos, ativos não vinculados ao serviço, gratificação de comissionados, ou consultoria de servidores do próprio ente.",
          fonte: "Cartilha 2026 · Reunião", filhos: [
            { id: "transplantes", titulo: "Sistema Nacional de Transplantes", sigla: "SNT", icone: "🫀",
              desc: "Financia a rede de captação, doação e transplante de órgãos e tecidos.", fonte: "Cartilha 2026", filhos: [] },
            { id: "oncologia", titulo: "Prevenção e Controle do Câncer", sigla: "", icone: "🎗️",
              desc: "Rede de atenção oncológica, incluindo redução de fila e habilitação de serviços.", fonte: "Cartilha 2026", filhos: [] },
            { id: "urgencia", titulo: "Rede de Urgência e Emergência", sigla: "RUE", icone: "🚑",
              desc: "Inclui SAMU 192, UPAs e portas hospitalares de urgência.", fonte: "Cartilha 2026", filhos: [] },
            { id: "raps", titulo: "Rede de Atenção Psicossocial", sigla: "RAPS", icone: "🧠",
              desc: "CAPS e serviços de saúde mental de base comunitária.", fonte: "Cartilha 2026", filhos: [] },
            { id: "especialista", titulo: "Agora Tem Especialista", sigla: "", icone: "👩‍⚕️",
              desc: "Programa recente de ampliação da atenção especializada e redução de filas.", fonte: "Cartilha 2026", filhos: [] },
            { id: "melhorcasa", titulo: "Atenção Domiciliar — Melhor em Casa", sigla: "SAD", icone: "🏠",
              desc: "Serviço de atenção domiciliar para desospitalização.", fonte: "Cartilha 2026", filhos: [] }
          ] },
        { id: "faec", titulo: "Fundo de Ações Estratégicas e Compensação", sigla: "FAEC", icone: "💠",
          desc: "Bloco que financia procedimentos estratégicos e de compensação específicos dentro da atenção especializada. (Sigla citada institucionalmente na cartilha do MS.)", fonte: "Cartilha 2026", filhos: [] },
        { id: "svsa", titulo: "Vigilância em Saúde e Ambiente", sigla: "SVSA", icone: "🦟",
          desc: "Ações preventivas: programas de arboviroses e custeio de Agentes de Combate a Endemias (ACE).", fonte: "Reunião · Cartilha 2026", filhos: [] },
        { id: "pisoenf", titulo: "Piso da Enfermagem (Complementação Federal)", sigla: "", icone: "👩‍⚕️",
          desc: "A União complementa o pagamento do piso salarial da enfermagem, conforme LC 210/2024 e LDO, via assistência financeira aos entes e estabelecimentos. Regulamentado por portarias interministeriais.", fonte: "Cartilha 2026", filhos: [] }
      ]
    },

    /* ============ 7. SISTEMAS DE GESTÃO ============ */
    {
      id: "sistemas",
      titulo: "Sistemas de Gestão",
      sigla: "",
      icone: "💻",
      desc: "A infraestrutura tecnológica que registra, executa, monitora e dá transparência ao financiamento. O InvestSUS é o núcleo integrador; o SIAFI é o kernel estruturante.",
      fonte: "PPTX CNS · Reunião",
      filhos: [
        { id: "siafi", titulo: "Sistema Integrado de Administração Financeira", sigla: "SIAFI", icone: "⬛",
          desc: "O 'kernel' da administração federal (tela preta). Nenhum empenho (NE) ou ordem bancária (OB) tem validade legal se não estiver registrado nele.", fonte: "Reunião · PPTX CNS", filhos: [] },
        { id: "investsus", titulo: "InvestSUS", sigla: "", icone: "🧩",
          desc: "O núcleo integrador do ecossistema. Camada de apresentação que costura os demais sistemas num só lugar para o gestor acompanhar propostas e repasses. Acesso logado para prefeitos/técnicos e versão 'InvestSUS Cidadão' para os Conselhos avaliarem. É onde o gestor 'entra por cima' e enxerga o que está espalhado em SIGEM, SOMASUS, Transferegov, SISMOB e SIAFI. Mantido no eixo da CGIN/CGDEV.",
          fonte: "PPTX CNS · Reunião · Portal FNS", filhos: [
            { id: "interligacao", titulo: "Como os sistemas se interligam", sigla: "", icone: "🔗",
              desc: "Fluxo de dados: o gestor planeja infraestrutura no SOMASUS e especifica equipamento pela RENEM/SIGEM (alimentado pelo PROCOT). Cadastra a proposta (SISPROFNS/InvestSUS). O empenho nasce no Corc e só vale quando registrado no SIAFI (kernel). O convênio/ateste passa pelo Transferegov; a obra é monitorada no SISMOB, que envia carga ao ObrasGov via API. As contas do ente são declaradas no SIOPS; a gestão, no DigiSUS (RAG/RDQA). O InvestSUS unifica a visão de tudo isso.",
              fonte: "PPTX CNS · Reunião", filhos: [] }
          ] },
        { id: "transferegov", titulo: "Transferegov", sigla: "", icone: "🔗",
          desc: "Sistema de gestão de parcerias e transparência. Centraliza dados bancários, transferências especiais e o ateste de licitação de convênios/contratos de repasse.", fonte: "PPTX CNS · Reunião", filhos: [] },
        { id: "sismob", titulo: "Sistema de Monitoramento de Obras", sigla: "SISMOB", icone: "🏗️",
          desc: "Acompanha as fases físicas/financeiras das obras repassadas fundo a fundo. Alimenta o ObrasGov via API.", fonte: "PPTX CNS · Reunião", filhos: [] },
        { id: "siops", titulo: "Sistema de Informações sobre Orçamentos Públicos em Saúde", sigla: "SIOPS", icone: "📈",
          desc: "Declaração bimestral obrigatória (LC 141/2012). Municípios registram receitas e despesas em saúde para cálculo do mínimo constitucional. Omitir receita fundo a fundo aqui infla o percentual próprio — irregularidade grave.", fonte: "PPTX CNS · Reunião", filhos: [] },
        { id: "corc", titulo: "Corc", sigla: "", icone: "🧮",
          desc: "Sistema interno gerencial do FNS para criação de propostas e execução da fase inicial de empenho, antes de os dados seguirem ao SIAFI.", fonte: "Reunião", filhos: [] },
        { id: "cispag", titulo: "CISPAG", sigla: "", icone: "🌙",
          desc: "Sistema interno que formata solicitações de pagamento em lote e envia para processamento batch noturno de ordens bancárias no SIAFI.", fonte: "Reunião", filhos: [] },
        { id: "sigem", titulo: "Sistema de Gerenciamento de Equipamentos Financiáveis", sigla: "SIGEM", icone: "🩻",
          desc: "Administra o banco de dados dos equipamentos e materiais permanentes financiáveis pelo SUS. Mostra configurações permitidas/vedadas, especificações e faixas de preço (mín/máx, com base em pesquisa de mercado, inclusive ECRI). É a ferramenta que o proponente consulta para especificar equipamento corretamente. Gerido pela COAINF/CGAC.",
          fonte: "Portal FNS · Reunião", filhos: [
            { id: "renem", titulo: "Relação Nacional de Equipamentos e Materiais", sigla: "RENEM", icone: "📋",
              desc: "A LISTA de equipamentos e materiais permanentes que o SUS financia (Portaria GM/MS 3134/2013, consolidada na PRC 6/2017). Só se pede na proposta o que está na RENEM. Evita compras insustentáveis. Pesquisável por nome, por ambiente e por programa estratégico.",
              fonte: "Portal FNS", filhos: [] },
            { id: "procot", titulo: "Programa de Cooperação Técnica", sigla: "PROCOT", icone: "🤝",
              desc: "Como o SIGEM/RENEM se mantém atualizado: empresas fabricantes/importadoras/distribuidoras cadastram, anualmente, dados técnico-econômicos dos itens que vendem. Esses dados alimentam as faixas de preço e especificações da RENEM. Gerido pela COAINF.",
              fonte: "Portal FNS", filhos: [] }
          ] },
        { id: "somasus", titulo: "Sistema de Apoio à Elaboração de Projetos de Investimentos", sigla: "SOMASUS", icone: "🏗️",
          desc: "Ferramenta de consulta que orienta o gestor a elaborar projetos de INFRAESTRUTURA física em saúde: quais ambientes, layouts, dimensões, equipamentos e características cada tipo de serviço exige, conforme a RDC 50/2002 da Anvisa. Trabalha junto com SIGEM/RENEM: o SOMASUS diz o ambiente, o SIGEM/RENEM diz o equipamento financiável daquele ambiente.",
          fonte: "Portal FNS", filhos: [
            { id: "rdc50", titulo: "Regulamento Técnico de Projetos Físicos de EAS", sigla: "RDC 50/2002", icone: "📏",
              desc: "O 'código de obras' da saúde, editado pela Anvisa. Define, para todo Estabelecimento Assistencial de Saúde (EAS) público ou privado, quais ambientes são obrigatórios, as áreas e dimensões mínimas e os requisitos de instalações (climatização, gases medicinais, elétrica). Vale para obra nova, ampliação e reforma. PORTÃO DO DINHEIRO: sem Projeto Básico de Arquitetura (PBA) conforme a RDC 50 e a respectiva ART, a Vigilância Sanitária local não licencia a obra — e sem projeto aprovado configura-se impedimento de ordem técnica, travando o repasse. É a norma que o SOMASUS traduz em orientação prática. Segue vigente e sem previsão de substituição, embora alterada pelas RDC 307/2002, 189/2003, 366/2008 e Res. 07/2010. Em reformas, quando inviável o cumprimento integral, admite-se atendimento parcial com declaração do projetista listando as ressalvas.",
              fonte: "Anvisa · RDC 50/2002", filhos: [] }
          ] },
        { id: "sisprofns", titulo: "SISPROFNS", sigla: "", icone: "📥",
          desc: "Gerenciador de objetos e análise técnica das propostas no FNS.", fonte: "PPTX CNS", filhos: [] },
        { id: "obrasgov", titulo: "ObrasGov", sigla: "", icone: "🚜",
          desc: "Base federal de obras que recebe cargas do SISMOB via API para monitoramento integrado (inclui PAC).", fonte: "PPTX CNS · Reunião", filhos: [] },
        { id: "digisus", titulo: "DigiSUS Gestor", sigla: "", icone: "📱",
          desc: "Onde ficam o RDQA e o RAG — instrumentos de declaração da gestão e controle social.", fonte: "PPTX CNS", filhos: [] }
      ]
    },

    /* ============ 8. EXECUÇÃO, MONITORAMENTO E CONTAS ============ */
    {
      id: "execucao",
      titulo: "Execução, Monitoramento e Contas",
      sigla: "",
      icone: "✅",
      desc: "Da formalização do instrumento até a responsabilização final. O caminho que garante que o recurso vira resultado — ou é devolvido.",
      fonte: "Reunião · PPTX CNS · Cartilha 2026",
      filhos: [
        { id: "empenho", titulo: "Empenho", sigla: "NE", icone: "🖊️",
          desc: "Primeiro estágio da despesa. A proposta qualificada vira instrumento formal; o empenho é feito no Corc, comunica com o SIAFI e a Portaria é publicada no Diário Oficial.", fonte: "Reunião", filhos: [] },
        { id: "fichas", titulo: "Regime de Fichas", sigla: "", icone: "🎫",
          desc: "Fio condutor processual com assinaturas de múltiplas áreas (solicitação e autorização de empenho e pagamento pelos secretários) que resguarda a legalidade antes de o FNS liberar o recurso.", fonte: "Reunião", filhos: [] },
        { id: "pagamento", titulo: "Ordem Bancária / Pagamento", sigla: "OB", icone: "🏧",
          desc: "O FNS prepara a Ordem Bancária no SIAFI/CISPAG e repassa o dinheiro após o regime de fichas.", fonte: "Reunião", filhos: [] },
        { id: "monitoramento", titulo: "Monitoramento", sigla: "", icone: "📡",
          desc: "Pós-pagamento (ou durante a execução): SISMOB, ObrasGov, Transferegov e acompanhamento in loco. Objetivo: evitar acúmulo de Restos a Pagar e verificar cumprimento das metas.", fonte: "Reunião · PPTX CNS", filhos: [] },
        { id: "rag", titulo: "Relatório Anual de Gestão", sigla: "RAG", icone: "📑",
          desc: "Instrumento pelo qual o Conselho de Saúde verifica concretamente se o ente executou o que planejou.", fonte: "Reunião · PPTX CNS", filhos: [] },
        { id: "rdqa", titulo: "Relatório Detalhado do Quadrimestre Anterior", sigla: "RDQA", icone: "🗓️",
          desc: "Declaração quadrimestral da gestão sobre a execução, no DigiSUS.", fonte: "PPTX CNS", filhos: [] },
        { id: "tce", titulo: "Tomada de Contas Especial", sigla: "TCE", icone: "⚠️",
          desc: "Última medida após esgotadas as notificações administrativas. O CPF do gestor da época é responsabilizado por não executar a obra ou não devolver recurso indevido.", fonte: "Reunião", filhos: [] },
        { id: "gru", titulo: "Devolução de Recursos", sigla: "GRU / PagTesouro", icone: "💳",
          desc: "Devolução de recursos federais via SIS GRU ou PagTesouro, com opção de parcelamento, quando há não execução reconhecida.", fonte: "Reunião", filhos: [] }
      ]
    }

  ]
};
