// ============================================================================
// CONTEÚDOS INSTITUCIONAIS E DO PROJETO (Conhecer a UMO · Sobre o DOCENTE 90)
// Universidade Mundial Online — instituição fictícia. Protótipo académico.
// Fonte: documento escrito "DOCENTE 90 – Programa Onboarding de Docentes Online", Grupo III.
// ============================================================================

// ---------------------------------------------------------------------------
// Identificação do trabalho (capa do documento escrito)
// ---------------------------------------------------------------------------
export const PROJECT_INFO = {
  unidadeCurricular: "Fundamentos de Gestão de RH e Competências Comunicacionais",
  curso: "Licenciatura em Gestão de Recursos Humanos",
  instituicao: "",
  docente: "Prof. Gonçalo Nuno Balby Antunes Pombo (coordenador) · Prof. Ivo Emanuel da Rocha Lima Costa dos Santos Soares",
  anoLetivo: "Lisboa, janeiro de 2027",
  grupo: [
    "Adriana Correia Mendes (50058277)",
    "Augusta Rebeca Caiumbuca Calunda (50069999)",
    "Isabel da Glória Mouchinho Oleiro (50053326)",
    "Joana Inês Costa Gonçalves (50057586)",
    "Nádia Sofia Teixeira dos Santos (50057412)",
    "Patrícia Mendes Arcadinho (50058636)"
  ]
};

// ---------------------------------------------------------------------------
// Cultura (dimensão Culture de Bauer)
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
    { orgao: "Recursos Humanos", papel: "Coordena o percurso, o acolhimento e a monitorização dos indicadores; trata do contrato e das políticas; faz a entrevista de saída se o docente sair antes do dia 90." },
    { orgao: "Direção", papel: "Acolhe os novos docentes no dia 1 (missão, valores e modelo pedagógico)." },
    { orgao: "Coordenação de curso", papel: "Clarifica a função, valida procedimentos e faz o acompanhamento pedagógico." },
    { orgao: "Mentor", papel: "Docente com experiência no ensino online, escolhido também pela disponibilidade. Participa numa sessão de preparação, tem tempo de trabalho atribuído e o papel é reconhecido na sua avaliação de desempenho. Presta apoio pedagógico e facilita a integração social; o papel é formativo e não avalia o desempenho do novo docente." },
    { orgao: "Apoio técnico-pedagógico", papel: "Assegura acessos, equipamento, formação digital e resolução de problemas." },
    { orgao: "Secretaria académica", papel: "Sumários, pautas, horários e calendário letivo." },
    { orgao: "Qualidade académica", papel: "Inquéritos pedagógicos e melhoria contínua (norma 1.5 dos ESG)." }
  ]
};

// ---------------------------------------------------------------------------
// Clarificação do papel (dimensão Clarification)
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
  "A carga horária, o horário e as UC atribuídas constam do contrato e da distribuição de serviço, entregues pela Coordenação antes do dia 1 (P4) e explicados na sessão D5. Muitos docentes trabalham a tempo parcial: nesse caso, o dia 1 pode dividir-se em dois meios-dias.";

// ---------------------------------------------------------------------------
// Conformidade (dimensão Compliance): políticas obrigatórias, apresentadas em D5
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
    texto: "Palavras-passe, autenticação em dois passos, identificação de phishing e comunicação de incidentes ao apoio técnico-pedagógico."
  },
  {
    nome: "Ensino a distância e qualidade",
    texto: "Regras do ensino a distância (Decreto-Lei n.º 133/2019) e procedimentos de garantia da qualidade e de competência do corpo docente (norma 1.5 dos ESG)."
  },
  {
    nome: "Teletrabalho e direito a desligar",
    texto: "Organização do tempo de trabalho remoto, pausas, ergonomia do posto de trabalho em casa e respeito pelos períodos de descanso."
  }
];

// ---------------------------------------------------------------------------
// Passaporte Digital do Docente (secção 4.6 do plano)
// Estados: por desenvolver · em desenvolvimento · validada.
// Validação digital: apoio técnico-pedagógico; pedagógica: mentor; procedimentos: coordenação.
// ---------------------------------------------------------------------------
export const PASSAPORTE_ESTADOS = ["Por desenvolver", "Em desenvolvimento", "Validada"];
export const PASSAPORTE_DIGITAL = [
  { id: "PD1", competencia: "Executar sem assistência as três tarefas do LMS (publicar um recurso, criar uma comunicação, configurar uma atividade)", tipo: "Digital", valida: "Apoio técnico-pedagógico", atividades: "S2" },
  { id: "PD2", competencia: "Configurar uma atividade avaliada e a respetiva grelha", tipo: "Digital", valida: "Apoio técnico-pedagógico", atividades: "M1" },
  { id: "PD3", competencia: "Preparar uma atividade letiva com objetivos e critérios claros", tipo: "Pedagógica", valida: "Mentor", atividades: "S3, S4" },
  { id: "PD4", competencia: "Demonstrar uma estratégia de interação e dar feedback adequado", tipo: "Pedagógica", valida: "Mentor", atividades: "M2, C2" },
  { id: "PD5", competencia: "Produzir materiais acessíveis (legendas, texto alternativo)", tipo: "Pedagógica", valida: "Mentor", atividades: "M2" },
  { id: "PD6", competencia: "Registar sumários e lançar classificações no Portal Académico", tipo: "Procedimentos", valida: "Coordenação", atividades: "D5, C5" },
  { id: "PD7", competencia: "Aplicar os regulamentos e as políticas obrigatórias", tipo: "Procedimentos", valida: "Coordenação", atividades: "D5, C6" }
];

// ---------------------------------------------------------------------------
// Checklist de acompanhamento do onboarding (secção 5 do documento escrito)
// Um grupo (ex.: P1–P2) só fica concluído quando todas as atividades estão concluídas.
// ---------------------------------------------------------------------------
export const CHECKLIST_ACOMPANHAMENTO = [
  { ref: "P1–P2", ids: ["P1", "P2"], tarefa: "Contrato assinado, e-mail de boas-vindas enviado e kit de boas-vindas disponibilizado", responsavel: "RH / Coordenação" },
  { ref: "P3–P4", ids: ["P3", "P4"], tarefa: "Acessos preparados, mentor atribuído, questionário de perfil respondido, horário e distribuição de serviço entregues", responsavel: "Apoio técnico-pedagógico / Coordenação" },
  { ref: "D1", ids: ["D1"], tarefa: "Acessos essenciais testados", responsavel: "RH / Apoio técnico-pedagógico" },
  { ref: "D2–D3", ids: ["D2", "D3"], tarefa: "Acolhimento institucional e apresentação à equipa realizados", responsavel: "Direção / RH / Coordenação de curso" },
  { ref: "D4–D5", ids: ["D4", "D5"], tarefa: "Orientação digital realizada, procedimentos académicos esclarecidos, políticas obrigatórias apresentadas e declaração assinada", responsavel: "Apoio técnico-pedagógico / Coordenação / Secretaria académica / RH" },
  { ref: "D6", ids: ["D6"], tarefa: "Plano inicial com objetivos individuais acordado, balanço do dia realizado e inquérito respondido", responsavel: "Mentor / RH" },
  { ref: "S1", ids: ["S1"], tarefa: "Análise da UC realizada, tarefas e dúvidas identificadas", responsavel: "Coordenação" },
  { ref: "S2", ids: ["S2"], tarefa: "Exercícios práticos em ambiente de teste realizados", responsavel: "Apoio técnico-pedagógico" },
  { ref: "S3", ids: ["S3"], tarefa: "Aula experimental realizada e feedback registado", responsavel: "Mentor" },
  { ref: "S4", ids: ["S4"], tarefa: "Materiais analisados, dificuldades e possíveis melhorias identificadas", responsavel: "Mentor / Coordenação" },
  { ref: "M1", ids: ["M1"], tarefa: "Formação prática concluída, atividade preparada e avaliação testada", responsavel: "Apoio técnico-pedagógico" },
  { ref: "M2", ids: ["M2"], tarefa: "Boas práticas no ensino online abordadas e estratégias de interação e feedback revistas", responsavel: "Mentor" },
  { ref: "M3", ids: ["M3"], tarefa: "Reunião de partilha de experiências realizada e práticas a melhorar identificadas", responsavel: "Mentor / Coordenação" },
  { ref: "M4", ids: ["M4"], tarefa: "Reuniões de acompanhamento semanal realizadas e ações a desenvolver registadas", responsavel: "Mentor" },
  { ref: "M5", ids: ["M5"], tarefa: "Avaliação dos 30 dias realizada e plano para os dias 31–90 definido", responsavel: "Coordenação / Mentor / Docente / RH" },
  { ref: "C1", ids: ["C1"], tarefa: "Mentoria quinzenal realizada, dificuldades e ações acompanhadas", responsavel: "Mentor" },
  { ref: "C2", ids: ["C2"], tarefa: "Observação de aula ou simulação realizada e feedback construtivo e formativo registado", responsavel: "Mentor / Docente" },
  { ref: "C3", ids: ["C3"], tarefa: "Participação em reunião pedagógica ou partilha de recursos registada", responsavel: "Coordenação" },
  { ref: "C4", ids: ["C4"], tarefa: "Avaliação intermédia dos 60 dias realizada e plano de apoio ajustado", responsavel: "Coordenação / Mentor / RH" },
  { ref: "C5", ids: ["C5"], tarefa: "Autonomia demonstrada, mentoria a pedido e resolução de atividades acompanhada", responsavel: "Docente / Mentor" },
  { ref: "C6", ids: ["C6"], tarefa: "Competências verificadas e validadas ou ações corretivas definidas", responsavel: "Mentor / Coordenação" },
  { ref: "C7", ids: ["C7"], tarefa: "Reunião de balanço final realizada, feedback registado e necessidades futuras identificadas", responsavel: "Coordenação / Docente / Mentor / RH" }
];

// ---------------------------------------------------------------------------
// Perguntas frequentes: aparecem em "Conhecer a UMO" e alimentam o Assistente.
// "palavras" = termos específicos (valem 2 pontos); "gerais" = termos de apoio (1 ponto).
// ---------------------------------------------------------------------------
export const FAQ = [
  {
    pergunta: "Como acedo ao LMS e ao Portal Académico?",
    palavras: ["login", "credencia", "palavra-passe", "password", "aceder", "acesso", "entrar"],
    gerais: ["lms", "portal", "plataforma"],
    resposta: "Com o teu e-mail institucional (@umo.exemplo) e a palavra-passe temporária enviada no e-mail de boas-vindas. Para repor credenciais, contacta o João Lopes, do apoio técnico-pedagógico (joao.lopes@umo.exemplo)."
  },
  {
    pergunta: "Como configuro uma atividade ou um teste no LMS?",
    palavras: ["configurar", "teste", "quiz", "atividade", "tarefa", "grelha", "publicar", "criar"],
    gerais: ["lms", "plataforma"],
    resposta: "Treinas isso na sala-modelo: na S2 (dia 3) publicas um recurso, crias uma comunicação e configuras uma atividade; na M1 (semana 2) configuras uma atividade avaliada com grelha. O guia \"Ferramentas de ensino digital\", em Recursos, tem os passos. Se ficares bloqueado, regista a dificuldade no Percurso."
  },
  {
    pergunta: "Até quando tenho de registar os sumários?",
    palavras: ["sumário", "sumario", "assiduidade", "presença", "presenca"],
    gerais: ["registar", "registo"],
    resposta: "Os sumários e a assiduidade das sessões síncronas são registados no Portal Académico até 48 horas depois de cada aula."
  },
  {
    pergunta: "Onde lanço as classificações?",
    palavras: ["nota", "classifica", "pauta", "lançar", "lancar"],
    gerais: ["avaliação", "avaliacao", "estudantes"],
    resposta: "No Portal Académico, na área \"Pautas e Avaliações\". Os prazos estão no Calendário académico, nos Recursos."
  },
  {
    pergunta: "Onde está o calendário académico?",
    palavras: ["calendário", "calendario", "feriado", "semestre", "época", "epoca", "férias", "ferias"],
    gerais: [],
    resposta: "Na secção Recursos (\"Calendário académico\"), com o início e fim dos semestres, as épocas de avaliação e as pausas letivas. As férias do docente seguem o contrato e são combinadas com a coordenação."
  },
  {
    pergunta: "Qual é o programa do primeiro dia?",
    palavras: ["agenda", "primeiro dia", "dia 1", "programa"],
    gerais: ["horário", "horario"],
    resposta: "09h30 teste técnico · 10h00 boas-vindas institucionais · 11h00 apresentação da equipa · 11h45 orientação nas plataformas · 12h45 almoço · 14h00 funções, procedimentos e políticas · 15h00 reunião com o mentor · 16h30 balanço com o RH e inquérito. O detalhe está no separador Agenda, que podes exportar para o teu calendário."
  },
  {
    pergunta: "Quais são as minhas funções, o meu horário e a minha carga horária?",
    palavras: ["função", "funcao", "funções", "funcoes", "carga", "distribuição", "distribuicao", "serviço docente", "horas", "horário", "horario"],
    gerais: [],
    resposta: "As funções estão em \"Conhecer a UMO\". A carga horária, o horário e as UC atribuídas constam do contrato e da distribuição de serviço, que a coordenação te entrega antes do dia 1 (P4) e explica na sessão D5."
  },
  {
    pergunta: "Que regras de proteção de dados (RGPD) tenho de cumprir?",
    palavras: ["rgpd", "dados pessoais", "proteção de dados", "protecao de dados", "privacidade"],
    gerais: ["dados"],
    resposta: "Os dados dos estudantes só se usam para fins pedagógicos e dentro das plataformas da UMO; não se partilham por e-mail pessoal nem em serviços externos. A política completa está em Recursos (\"Políticas institucionais\") e é apresentada pelo RH na sessão D5."
  },
  {
    pergunta: "Posso gravar as aulas?",
    palavras: ["gravar", "gravação", "gravacao", "gravações", "gravacoes"],
    gerais: ["aulas", "vídeo", "video"],
    resposta: "Sim, nas plataformas da UMO e só para fins pedagógicos. Avisa os estudantes no início da sessão e respeita as regras de consentimento e de conservação da política de proteção de dados (Recursos, \"Políticas institucionais\")."
  },
  {
    pergunta: "Onde está o código de ética e conduta?",
    palavras: ["ética", "etica", "conduta", "plágio", "plagio", "conflito de interesse"],
    gerais: [],
    resposta: "Em Recursos (\"Políticas institucionais\"). É apresentado pelo RH na sessão D5 do dia 1, onde assinas a declaração de tomada de conhecimento."
  },
  {
    pergunta: "De quem são os materiais que crio para a UC?",
    palavras: ["propriedade intelectual", "direitos de autor", "direitos", "autoria", "reutilizar", "reutilização", "reutilizacao", "titular"],
    gerais: [],
    resposta: "A política de propriedade intelectual (em Recursos, \"Políticas institucionais\") define a titularidade dos materiais pedagógicos e as condições de reutilização. Em caso de dúvida, fala com o RH."
  },
  {
    pergunta: "Como torno os meus materiais acessíveis?",
    palavras: ["acessível", "acessivel", "acessíveis", "acessiveis", "acessibilidade", "legenda", "inclusão", "inclusao", "necessidades educativas", "texto alternativo"],
    gerais: [],
    resposta: "Usa legendas nos vídeos, texto alternativo nas imagens e documentos com títulos e contraste adequados. O tema é trabalhado na atividade M2 e o \"Guia de acessibilidade digital\" está em Recursos."
  },
  {
    pergunta: "O que faço se receber um e-mail suspeito?",
    palavras: ["phishing", "suspeito", "vírus", "virus", "hack", "segurança", "seguranca"],
    gerais: [],
    resposta: "Não abras anexos nem links e reencaminha o e-mail para o apoio técnico-pedagógico (joao.lopes@umo.exemplo). As regras estão na política de segurança informática, em Recursos."
  },
  {
    pergunta: "Tenho um problema técnico (áudio, vídeo, equipamento). A quem recorro?",
    palavras: ["câmara", "camara", "microfone", "áudio", "audio", "equipamento", "computador", "portátil", "portatil", "som", "não funciona", "nao funciona", "erro"],
    gerais: ["técnico", "tecnico", "teams"],
    resposta: "Ao João Lopes, do apoio técnico-pedagógico (joao.lopes@umo.exemplo). Se não tiveres o equipamento necessário, o apoio técnico-pedagógico articula o empréstimo com o RH."
  },
  {
    pergunta: "Quem trata do meu contrato, da documentação e do vencimento?",
    palavras: ["contrato", "documentação", "documentacao", "vencimento", "salário", "salario", "iban", "recibo", "recursos humanos"],
    gerais: ["rh", "documentos"],
    resposta: "Os Recursos Humanos: Inês Carvalho (ines.carvalho@umo.exemplo). O vencimento, a data de pagamento e os recibos seguem o teu contrato; qualquer dúvida é com o RH."
  },
  {
    pergunta: "Como funciona o período experimental? O onboarding conta para a avaliação?",
    palavras: ["período experimental", "periodo experimental", "experimental", "avaliação de desempenho", "avaliacao de desempenho", "quem decide", "efetivo"],
    gerais: ["avaliação", "avaliacao", "desempenho"],
    resposta: "A duração do período experimental consta do teu contrato e a avaliação segue os processos institucionais da UMO, conduzidos pela coordenação com o RH. O DOCENTE 90 é formativo: o mentor e o Passaporte Digital apoiam o teu desenvolvimento e não substituem a avaliação de desempenho."
  },
  {
    pergunta: "Como funciona a mentoria?",
    palavras: ["mentor", "mentoria", "rui", "buddy"],
    gerais: [],
    resposta: "O teu mentor, Rui Martins, acompanha-te até ao dia 90: semanalmente no 1.º mês (M4), quinzenalmente no 2.º mês (C1) e a pedido no 3.º mês (C5). Os mentores são docentes com experiência no ensino online, preparados pela UMO e com tempo atribuído para te acompanhar. O papel é formativo: apoio pedagógico e integração, sem avaliação de desempenho."
  },
  {
    pergunta: "O que é o Passaporte Digital?",
    palavras: ["passaporte", "competência", "competencia", "competências", "competencias", "validar", "validação", "validacao"],
    gerais: [],
    resposta: "É o registo das competências que vais demonstrar até ao dia 90. Para cada uma regista-se a evidência, quem valida, a data e o estado (por desenvolver, em desenvolvimento ou validada). A validação é formativa. Está em \"Conhecer a UMO\"."
  },
  {
    pergunta: "Sinto-me isolado/a ou com demasiado trabalho. O que faço?",
    palavras: ["sozinho", "sozinha", "isolado", "isolada", "isolamento", "stress", "cansado", "cansada", "bem-estar", "bem estar", "sobrecarga", "desligar", "ansios"],
    gerais: ["trabalho"],
    resposta: "Fala com o teu mentor: cada sessão de mentoria tem um ponto sobre carga de trabalho e bem-estar. Podes também registar a dificuldade no Percurso ou falar com o RH (ines.carvalho@umo.exemplo). A comunidade DOCENTE 90 no Teams serve para trocar experiências com outros docentes."
  },
  {
    pergunta: "Por onde começo?",
    palavras: ["por onde começo", "por onde comeco", "começar", "comecar", "primeiros passos"],
    gerais: ["início", "inicio"],
    resposta: "1) Assina o contrato e responde ao questionário de perfil; 2) confirma os acessos ao e-mail e ao LMS; 3) segue as atividades da fase atual em \"O Meu Percurso\"; 4) participa no programa do dia 1 (Agenda) e reúne com o teu mentor."
  },
  {
    pergunta: "Quem são os meus contactos principais?",
    palavras: ["contacto", "contato", "contactos", "email", "e-mail", "coordenador", "coordenadora", "quem"],
    gerais: [],
    resposta: "Estão em \"Comunidade\": Inês Carvalho (RH), Ana Ferreira (Coordenação), Rui Martins (mentor), Carla Sousa (Secretaria académica), João Lopes (Apoio técnico-pedagógico), Marta Reis (Biblioteca) e Tiago Silva (Qualidade)."
  }
];

// Escolhe a pergunta frequente com mais termos em comum (sem acentos).
const semAcentos = (t) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
export function findFaq(question) {
  const q = semAcentos(question);
  let melhor = null;
  let melhorPontos = 0;
  FAQ.forEach((f) => {
    let pontos = 0;
    f.palavras.forEach((p) => {
      if (q.includes(semAcentos(p))) pontos += 2 + (p.includes(" ") ? 1 : 0);
    });
    f.gerais.forEach((p) => {
      if (q.includes(semAcentos(p))) pontos += 1;
    });
    if (pontos > melhorPontos) {
      melhor = f;
      melhorPontos = pontos;
    }
  });
  return melhorPontos >= 2 ? melhor : null;
}

// ---------------------------------------------------------------------------
// Sobre o projeto (secções 1 a 3 e 7 do documento escrito)
// ---------------------------------------------------------------------------
export const PRESSUPOSTOS = [
  { id: "PR1", texto: "A UMO dispõe de LMS, e-mail corporativo e apoio técnico-pedagógico." },
  { id: "PR2", texto: "Os docentes estão descentralizados geograficamente e trabalham habitualmente a tempo parcial." },
  { id: "PR3", texto: "Os docentes têm níveis diferentes de experiência tecnológica." },
  { id: "PR4", texto: "A contratação acontece com pouco tempo antes do início do semestre." }
];

export const FUNDAMENTACAO_4C = [
  {
    c: "Compliance (regras e procedimentos)",
    objetivos: "O1, O4",
    atividades: "P1, P2, P3, D1, D4, D5, S2, M1",
    texto: "Contrato, regulamentos, políticas obrigatórias e autonomia nas ferramentas digitais."
  },
  {
    c: "Clarification (papéis e expectativas)",
    objetivos: "O2, O5",
    atividades: "P4, D5, S1, S3, S4, M2, C2, C6",
    texto: "Funções, expectativas e competências pedagógicas para o ensino online."
  },
  {
    c: "Culture (cultura e valores)",
    objetivos: "O7",
    atividades: "P2, D2, C3",
    texto: "Missão, valores e modelo pedagógico da UMO."
  },
  {
    c: "Connection (relações e pertença)",
    objetivos: "O3, O6",
    atividades: "P4, D3, D6, M3, M4, M5, C1, C4, C7",
    texto: "Mentor, equipa, pares e acompanhamento ao longo dos 90 dias."
  }
];

export const REFERENCIAS = [
  "Baran, E., Correia, A.-P., & Thompson, A. (2011). Transforming online teaching practice: Critical analysis of the literature on the roles and competencies of online teachers. Distance Education, 32(3), 421–439. https://doi.org/10.1080/01587919.2011.610293",
  "Bauer, T. N. (2010). Onboarding new employees: Maximizing success. SHRM Foundation.",
  "Bauer, T. N., Bodner, T., Erdogan, B., Truxillo, D. M., & Tucker, J. S. (2007). Newcomer adjustment during organizational socialization: A meta-analytic review of antecedents, outcomes, and methods. Journal of Applied Psychology, 92(3), 707–721. https://doi.org/10.1037/0021-9010.92.3.707",
  "Decreto-Lei n.º 133/2019, de 3 de setembro. Diário da República, 1.ª série, n.º 168.",
  "ENQA, ESU, EUA, & EURASHE. (2015). Standards and guidelines for quality assurance in the European Higher Education Area (ESG).",
  "Garrison, D. R., Anderson, T., & Archer, W. (2000). Critical inquiry in a text-based environment: Computer conferencing in higher education. The Internet and Higher Education, 2(2–3), 87–105.",
  "Martin, F., Kumar, S., & She, L. (2021). Examining higher education instructor perceptions of roles and competencies in online teaching. Online Learning, 25(4). https://doi.org/10.24059/olj.v25i4.2570"
];
