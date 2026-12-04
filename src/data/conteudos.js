// ============================================================================
// CONTEÚDOS INSTITUCIONAIS E DO PROJETO (Conhecer a UMO · Sobre o DOCENTE 90)
// Universidade Mundial Online — instituição fictícia. Protótipo académico.
// ============================================================================

// ---------------------------------------------------------------------------
// Identificação do trabalho. Preencher com os dados reais do grupo.
// Enquanto um campo estiver vazio, o bloco correspondente não aparece no portal.
// ---------------------------------------------------------------------------
export const PROJECT_INFO = {
  unidadeCurricular: "",
  curso: "",
  instituicao: "",
  docente: "",
  anoLetivo: "",
  grupo: [] // ex.: ["Nome Apelido (n.º 12345)", ...]
};

// ---------------------------------------------------------------------------
// Cultura (4.º C de Bauer)
// ---------------------------------------------------------------------------
export const UMO_CULTURA = {
  missao:
    "Proporcionar ensino superior de qualidade, 100% online, acessível a estudantes em qualquer lugar e em qualquer fase da vida.",
  visao:
    "Ser uma referência no ensino superior online em língua portuguesa, reconhecida pela proximidade aos estudantes e pela inovação pedagógica.",
  valores: [
    { nome: "Proximidade", texto: "Ninguém aprende sozinho: docentes e serviços respondem depressa e com atenção." },
    { nome: "Rigor", texto: "Exigência académica, avaliação justa e transparência nas regras." },
    { nome: "Inovação", texto: "Usamos a tecnologia ao serviço da aprendizagem, não o contrário." },
    { nome: "Inclusão", texto: "Materiais e práticas acessíveis a todos os estudantes." },
    { nome: "Colaboração", texto: "Partilhamos recursos e boas práticas entre docentes e equipas." }
  ],
  modeloPedagogico: [
    "Ensino 100% online, com sessões síncronas (aulas por videoconferência) e trabalho assíncrono no LMS (recursos, fóruns, atividades).",
    "O docente é o principal ponto de contacto da UC: anima os fóruns, dá feedback e acompanha o progresso de cada estudante.",
    "As mensagens dos estudantes recebem resposta num prazo máximo de 48 horas úteis.",
    "Avaliação contínua, com critérios publicados no início do semestre."
  ],
  estrutura: [
    { orgao: "Reitoria / Direção", papel: "Define a estratégia e acolhe os novos docentes no dia 1." },
    { orgao: "Recursos Humanos", papel: "Contrato, políticas, acompanhamento do onboarding e avaliação do período experimental." },
    { orgao: "Coordenação de Curso", papel: "Distribuição de serviço, UC, equipa docente e avaliação do percurso." },
    { orgao: "Mentoria", papel: "Docente experiente que acompanha o novo docente até ao dia 90." },
    { orgao: "Apoio técnico-pedagógico", papel: "Contas, LMS, videoconferência, equipamento e formação digital." },
    { orgao: "Serviços Académicos / Secretaria", papel: "Sumários, pautas, horários e calendário letivo." },
    { orgao: "Qualidade Académica", papel: "Inquéritos pedagógicos e melhoria contínua." }
  ]
};

// ---------------------------------------------------------------------------
// Clarificação do papel (2.º C de Bauer)
// ---------------------------------------------------------------------------
export const FUNCOES_DOCENTE = [
  "Preparar e lecionar as sessões síncronas e organizar os conteúdos da UC no LMS.",
  "Moderar os fóruns e responder aos estudantes no prazo de 48 horas úteis.",
  "Conceber, aplicar e classificar a avaliação, lançando as notas nos prazos do calendário académico.",
  "Registar os sumários no Portal Académico até 48 horas depois de cada aula.",
  "Participar nas reuniões pedagógicas do curso e nos inquéritos de qualidade.",
  "Cumprir as políticas institucionais e o regulamento académico."
];
export const CARGA_HORARIA =
  "A carga horária e as UC atribuídas constam do contrato e da distribuição de serviço docente, entregues pela Coordenação de Curso antes do dia 1 e explicadas na sessão D5.";

// ---------------------------------------------------------------------------
// Conformidade (1.º C de Bauer): políticas obrigatórias, apresentadas em D5
// ---------------------------------------------------------------------------
export const POLITICAS = [
  {
    nome: "Proteção de dados (RGPD)",
    texto: "Os dados dos estudantes (notas, contactos, gravações de aulas) só podem ser usados para fins pedagógicos, nas plataformas da UMO. Não se partilham por e-mail pessoal nem em serviços externos."
  },
  {
    nome: "Código de ética e conduta",
    texto: "Regras de relacionamento com estudantes e colegas, conflitos de interesse, integridade académica e combate ao plágio."
  },
  {
    nome: "Propriedade intelectual dos materiais",
    texto: "Define quem é titular dos materiais pedagógicos criados para as UC da UMO e em que condições podem ser reutilizados."
  },
  {
    nome: "Segurança informática",
    texto: "Palavras-passe, autenticação em dois passos, identificação de phishing e comunicação de incidentes ao apoio técnico."
  },
  {
    nome: "Qualidade e acreditação",
    texto: "Procedimentos internos de garantia da qualidade e de acreditação dos cursos (A3ES) em que o docente participa."
  }
];

// ---------------------------------------------------------------------------
// Passaporte Digital: competências validadas até ao dia 90 (M5, C4, C6)
// ---------------------------------------------------------------------------
export const PASSAPORTE_DIGITAL = [
  { competencia: "Publicar um recurso e criar uma comunicação no LMS", atividades: "S2" },
  { competencia: "Configurar uma atividade no LMS", atividades: "S2" },
  { competencia: "Configurar uma atividade avaliada e a respetiva grelha", atividades: "M1" },
  { competencia: "Dinamizar uma aula síncrona (clareza, interação, tecnologia)", atividades: "S3, C2" },
  { competencia: "Moderar fóruns e dar feedback aos estudantes", atividades: "M2" },
  { competencia: "Produzir materiais acessíveis (legendas, texto alternativo)", atividades: "M2" },
  { competencia: "Lançar classificações e registar sumários no Portal Académico", atividades: "D5, C5" },
  { competencia: "Trabalhar de forma autónoma nas plataformas", atividades: "C5, C6" }
];

// ---------------------------------------------------------------------------
// Perguntas frequentes: aparecem em "Conhecer a UMO" e alimentam o Assistente
// ---------------------------------------------------------------------------
export const FAQ = [
  {
    pergunta: "Como acedo ao LMS e ao Portal Académico?",
    palavras: ["plataforma", "acesso", "login", "lms", "portal", "credencia", "palavra-passe", "password"],
    resposta: "Com o teu e-mail institucional (@umo.exemplo) e a palavra-passe temporária enviada no e-mail de boas-vindas. Para repor credenciais, contacta o João Lopes (joao.lopes@umo.exemplo)."
  },
  {
    pergunta: "Até quando tenho de registar os sumários?",
    palavras: ["assiduidade", "sumário", "sumario", "presença", "presenca"],
    resposta: "Os sumários e a assiduidade das sessões síncronas são registados no Portal Académico até 48 horas depois de cada aula."
  },
  {
    pergunta: "Onde lanço as classificações?",
    palavras: ["nota", "classifica", "avalia", "pauta"],
    resposta: "No Portal Académico, na área \"Pautas e Avaliações\". Os prazos estão no Calendário Académico, nos Recursos."
  },
  {
    pergunta: "Onde está o calendário académico?",
    palavras: ["calendário", "calendario", "feriado", "semestre", "época", "epoca"],
    resposta: "Na secção Recursos (\"Calendário académico\"), com o início e fim dos semestres, as épocas de avaliação e as pausas letivas."
  },
  {
    pergunta: "Quais são as minhas funções e a minha carga horária?",
    palavras: ["função", "funcao", "funções", "funcoes", "carga", "horas", "distribuição", "distribuicao", "serviço docente"],
    resposta: "As funções estão em \"Conhecer a UMO\". A carga horária e as UC atribuídas constam do contrato e da distribuição de serviço docente, explicadas na sessão D5 do dia 1."
  },
  {
    pergunta: "Que regras de proteção de dados (RGPD) tenho de cumprir?",
    palavras: ["rgpd", "dados pessoais", "proteção de dados", "protecao de dados", "privacidade", "gravação", "gravacao"],
    resposta: "Os dados dos estudantes só se usam para fins pedagógicos e dentro das plataformas da UMO; não se partilham por e-mail pessoal nem em serviços externos. A política completa está em Recursos (\"Políticas institucionais\") e é apresentada pelo RH na sessão D5."
  },
  {
    pergunta: "Onde está o código de ética e conduta?",
    palavras: ["ética", "etica", "conduta", "plágio", "plagio", "conflito"],
    resposta: "Em Recursos (\"Políticas institucionais\"). É apresentado pelo RH na sessão D5 do dia 1, onde assinas a declaração de tomada de conhecimento."
  },
  {
    pergunta: "De quem são os materiais que crio para a UC?",
    palavras: ["propriedade", "direitos", "autor", "materiais", "reutiliz"],
    resposta: "A política de propriedade intelectual (em Recursos, \"Políticas institucionais\") define a titularidade dos materiais pedagógicos e as condições de reutilização. Em caso de dúvida, fala com o RH."
  },
  {
    pergunta: "O que faço se receber um e-mail suspeito?",
    palavras: ["segurança", "seguranca", "phishing", "suspeito", "vírus", "virus", "hack"],
    resposta: "Não abras anexos nem links e reencaminha o e-mail para o Apoio Tecnológico (joao.lopes@umo.exemplo). As regras estão na política de segurança informática, em Recursos."
  },
  {
    pergunta: "Tenho um problema técnico (áudio, vídeo, Teams). A quem recorro?",
    palavras: ["técnico", "tecnico", "erro", "câmara", "camara", "microfone", "teams", "equipamento", "computador"],
    resposta: "Ao João Lopes, do Apoio Tecnológico (joao.lopes@umo.exemplo). Se não tiveres o equipamento necessário, o apoio técnico articula o empréstimo com o RH."
  },
  {
    pergunta: "Quem trata do meu contrato e da documentação?",
    palavras: ["contrato", "documento", "rh", "recursos humanos", "vencimento", "salário", "salario", "iban", "período experimental", "periodo experimental"],
    resposta: "Os Recursos Humanos: Inês Carvalho (ines.carvalho@umo.exemplo). O RH acompanha também o teu percurso até ao dia 90 e regista o parecer para a avaliação do período experimental."
  },
  {
    pergunta: "Como funciona a mentoria?",
    palavras: ["mentor", "mentoria", "rui"],
    resposta: "O teu mentor, Rui Martins, acompanha-te até ao dia 90: semanalmente no 1.º mês (M4), quinzenalmente no 2.º mês (C1) e a pedido no 3.º mês (C5)."
  },
  {
    pergunta: "O que é o Passaporte Digital?",
    palavras: ["passaporte", "competência", "competencia"],
    resposta: "É a lista das competências digitais e pedagógicas que vais validar até ao dia 90 (por exemplo, configurar uma atividade avaliada ou dar feedback nos fóruns). Está em \"Conhecer a UMO\" e é revista nos dias 30, 60 e 75–85."
  },
  {
    pergunta: "Como torno os meus materiais acessíveis?",
    palavras: ["acessib", "legenda", "inclus", "necessidades"],
    resposta: "Usa legendas nos vídeos, texto alternativo nas imagens e documentos com títulos e contraste adequados. O tema é trabalhado na atividade M2 e há um guia em Recursos."
  },
  {
    pergunta: "Onde vejo o horário das aulas?",
    palavras: ["horário", "horario", "aula"],
    resposta: "Os horários são publicados pela Coordenação de Curso (Ana Ferreira); o programa do dia 1 está no separador Agenda."
  },
  {
    pergunta: "Por onde começo?",
    palavras: ["início", "inicio", "começar", "comecar", "primeiro"],
    resposta: "1) Confirma os acessos ao e-mail e ao LMS; 2) segue as atividades da fase atual em \"O Meu Percurso\"; 3) participa no programa do dia 1 (Agenda); 4) reúne com o teu mentor."
  },
  {
    pergunta: "Quem são os meus contactos principais?",
    palavras: ["contacto", "contato", "coordenador", "coordenação", "quem"],
    resposta: "Estão em \"Comunidade\": Inês Carvalho (RH), Ana Ferreira (Coordenação), Rui Martins (mentor), Carla Sousa (Serviços Académicos), João Lopes (Apoio Tecnológico), Marta Reis (Biblioteca) e Tiago Silva (Qualidade)."
  }
];

// ---------------------------------------------------------------------------
// Sobre o projeto (fundamentação)
// ---------------------------------------------------------------------------
export const FUNDAMENTACAO_4C = [
  {
    c: "Compliance (conformidade)",
    objetivos: "O1",
    atividades: "P1, P2, D5",
    texto: "Contrato, documentação, regulamentos e políticas obrigatórias."
  },
  {
    c: "Clarification (clarificação)",
    objetivos: "O2, O4, O5",
    atividades: "D4, D5, S1–S4, M1, M2, C6",
    texto: "Funções, expectativas, plataformas e competências pedagógicas online."
  },
  {
    c: "Culture (cultura)",
    objetivos: "O7",
    atividades: "P2, D2, C3",
    texto: "Missão, valores e modelo pedagógico da UMO."
  },
  {
    c: "Connection (conexão)",
    objetivos: "O3, O6",
    atividades: "P4, D3, D6, M3, M4, C1",
    texto: "Mentor, equipa, pares e acompanhamento contínuo."
  }
];

export const REFERENCIAS = [
  "Bauer, T. N. (2010). Onboarding new employees: Maximizing success. SHRM Foundation.",
  "Bauer, T. N., & Erdogan, B. (2011). Organizational socialization: The effective onboarding of new employees. In S. Zedeck (Ed.), APA handbook of industrial and organizational psychology (Vol. 3, pp. 51–64). American Psychological Association.",
  "Watkins, M. D. (2013). The first 90 days: Proven strategies for getting up to speed faster and smarter (Updated and expanded ed.). Harvard Business Review Press."
];
