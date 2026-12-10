// ============================================================================
// DOCENTE 90 — DADOS DO PLANO DE ONBOARDING (fonte: plano escrito, secções 2 a 6)
// Universidade Mundial Online (instituição fictícia). Protótipo académico.
// ============================================================================

export const PROGRAM_NAME = "DOCENTE 90";

// Objetivos específicos (secção 2 do plano), articulados com os 4 C's de Bauer (2010)
export const OBJECTIVES = {
  O1: { label: "Garantir o conhecimento das regras e procedimentos académicos", c: "Compliance" },
  O2: { label: "Clarificar responsabilidades e expectativas", c: "Clarification" },
  O3: { label: "Promover a integração na equipa e o sentido de pertença", c: "Connection" },
  O4: { label: "Garantir autonomia nas ferramentas digitais essenciais", c: "Compliance" },
  O5: { label: "Desenvolver competências pedagógicas para o ensino online", c: "Clarification" },
  O6: { label: "Assegurar apoio e avaliação ao longo dos 90 dias", c: "Connection" },
  O7: { label: "Facilitar o alinhamento com a missão, os valores e a cultura", c: "Culture" }
};

// Responsáveis (secção 3 do plano: Responsabilidades e recursos)
export const ROLES = {
  RH: "RH",
  COORD: "Coordenação",
  TEC: "Apoio técnico-pedagógico",
  MENTOR: "Mentor",
  DIR: "Direção",
  SEC: "Secretaria académica",
  DOC: "Docente"
};

// As cinco fases. Os dias contam a partir da data de entrada (dia 1 = primeiro dia).
// Nas fases com confirmacao: true, as atividades são asseguradas pela instituição:
// o docente não as executa, apenas confirma na checklist que recebeu tudo o que está previsto.
// proposito e marco (marco de passagem) seguem o quadro de síntese da secção 4 do plano escrito.
export const PHASES = [
  {
    id: 1, nome: "Pré-entrada", verbo: "Preparar", periodo: "Antes do dia 1", diaInicio: -30, diaFim: 0, confirmacao: true,
    proposito: "A instituição prepara a chegada: contrato, kit de boas-vindas, contas, equipamento e mentor.",
    marco: "Contas criadas, mentor atribuído e agenda enviada"
  },
  {
    id: 2, nome: "Primeiro dia", verbo: "Acolher", periodo: "Dia 1", diaInicio: 1, diaFim: 1, confirmacao: true,
    proposito: "Garantir acessos e criar relações, sem sobrecarga de informação.",
    marco: "Acessos a funcionar e plano de 30 dias acordado"
  },
  {
    id: 3, nome: "Primeira semana", verbo: "Capacitar", periodo: "Dias 2–7", diaInicio: 2, diaFim: 7,
    proposito: "Passar de ver a fazer, num ambiente de teste, antes da primeira aula.",
    marco: "Docente preparado para a primeira aula"
  },
  {
    id: 4, nome: "Primeiro mês", verbo: "Acompanhar", periodo: "Dias 8–30", diaInicio: 8, diaFim: 30,
    proposito: "Acompanhar a prática real: formação aplicada, partilha entre pares e mentoria semanal.",
    marco: "Avaliação do dia 30 e plano para os dias 31–90"
  },
  {
    id: 5, nome: "Segundo e terceiro meses", verbo: "Consolidar e avaliar", periodo: "Dias 31–90", diaInicio: 31, diaFim: 90,
    proposito: "Consolidar a autonomia, validar competências e avaliar o percurso.",
    marco: "Competências validadas e balanço final"
  }
];

// As 26 atividades do cronograma integrado (secção 4 do plano).
// diaFim = prazo usado para assinalar atrasos na checklist.
export const ACTIVITIES = [
  // ---------------- FASE I — PRÉ-ENTRADA ----------------
  {
    id: "P1", fase: 1, order: 1,
    titulo: "Formalização contratual, e-mail de boas-vindas e agenda",
    quando: "Após confirmação da contratação", diaInicio: -14, diaFim: -14,
    responsaveis: ["RH"], objetivos: ["O2", "O7"],
    recursos: "Contrato; lista de documentos; modelo de e-mail; calendário",
    verificacao: "Contrato assinado e processo individual completo; envio confirmado; contacto identificado.",
    checklist: [
      "Assinei o contrato e entreguei a documentação pedida pelo RH",
      "Recebi o e-mail de boas-vindas",
      "Tenho a agenda do primeiro dia",
      "Recebi as credenciais temporárias",
      "Tenho o contacto do mentor"
    ],
    descricao: "O RH trata da assinatura do contrato e recolhe a documentação necessária ao processo individual (identificação, dados fiscais e de segurança social, dados bancários para o vencimento). Depois envia o e-mail de boas-vindas com a agenda do primeiro dia, as credenciais temporárias e o contacto do mentor."
  },
  {
    id: "P2", fase: 1, order: 2,
    titulo: "Disponibilizar o kit de boas-vindas",
    quando: "Antes do dia 1", diaInicio: -7, diaFim: -1,
    responsaveis: ["RH", "COORD"], objetivos: ["O1", "O7"],
    recursos: "Manual de acolhimento, vídeo institucional, perguntas frequentes, guia de contactos, políticas institucionais",
    verificacao: "Materiais acessíveis; dúvidas registadas.",
    checklist: [
      "Tenho acesso ao manual de acolhimento",
      "Tenho acesso ao vídeo institucional",
      "Tenho acesso às perguntas frequentes (FAQ)",
      "Tenho o guia de contactos",
      "Tenho acesso às políticas institucionais (proteção de dados, ética, propriedade intelectual, segurança informática)"
    ],
    descricao: "O docente consulta, de forma facultativa, o manual de acolhimento, o vídeo da Reitoria, as perguntas frequentes, o guia de contactos e as políticas institucionais nas secções \"Conhecer a UMO\", \"Comunidade\" e \"Recursos\" deste portal."
  },
  {
    id: "P3", fase: 1, order: 3,
    titulo: "Preparar contas, acessos, equipamento e sala-modelo",
    quando: "Antes do dia 1", diaInicio: -5, diaFim: -1,
    responsaveis: ["TEC"], objetivos: ["O4"],
    recursos: "LMS, e-mail institucional, videoconferência; requisitos de equipamento",
    verificacao: "Contas provisionadas; equipamento verificado; teste agendado para o dia 1.",
    checklist: [
      "O meu e-mail institucional está criado",
      "Tenho acesso ao LMS",
      "Tenho acesso à videoconferência",
      "A sala-modelo da unidade curricular está disponível",
      "Tenho o equipamento necessário (computador, câmara, microfone/auscultadores, ligação estável) ou pedi apoio"
    ],
    descricao: "O apoio técnico cria o e-mail institucional, o acesso ao LMS e à videoconferência e uma sala-modelo da unidade curricular para treino. Confirma também com o docente se tem o equipamento necessário para trabalhar a partir de casa e, se não tiver, articula o empréstimo com o RH."
  },
  {
    id: "P4", fase: 1, order: 4,
    titulo: "Atribuir mentor e propor diagnóstico individual",
    quando: "Antes do dia 1", diaInicio: -5, diaFim: -1,
    responsaveis: ["COORD"], objetivos: ["O2", "O3", "O6"],
    recursos: "Agenda; questionário de perfil",
    verificacao: "Mentor, perfil e horário definidos.",
    checklist: [
      "Foi-me atribuído um mentor",
      "Respondi ao questionário de perfil (incluindo se preciso de alguma adaptação)",
      "Tenho o horário das reuniões com o mentor",
      "Recebi o meu horário e a distribuição de serviço (UC atribuídas)"
    ],
    descricao: "A coordenação designa um docente experiente como mentor, envia o questionário de perfil (experiência no ensino online, confiança no LMS de 1 a 5, áreas em que precisa de apoio) e entrega o horário e a distribuição de serviço. O questionário pergunta também se o docente precisa de alguma adaptação (equipamento, horários, formatos). O mentor é escolhido entre docentes com experiência no ensino online e disponibilidade, participa numa sessão de preparação e tem tempo de trabalho atribuído; ajusta o acompanhamento ao perfil do docente."
  },

  // ---------------- FASE II — PRIMEIRO DIA ----------------
  {
    id: "D1", fase: 2, order: 5,
    titulo: "Receção virtual e teste de acessos",
    quando: "Dia 1 · 09h30 (30 min)", diaInicio: 1, diaFim: 1,
    responsaveis: ["RH", "TEC"], objetivos: ["O4"],
    recursos: "Sala virtual; contas",
    verificacao: "Acessos testados; incidentes encaminhados.",
    checklist: [
      "Áudio e vídeo testados",
      "Consigo entrar no e-mail institucional",
      "Consigo entrar no LMS",
      "As falhas detetadas foram encaminhadas (ou não houve falhas)"
    ],
    descricao: "Verificação de áudio, vídeo, e-mail e LMS. Qualquer falha é registada e encaminhada para o apoio técnico."
  },
  {
    id: "D2", fase: 2, order: 6,
    titulo: "Acolhimento institucional",
    quando: "Dia 1 · 10h00 (45 min)", diaInicio: 1, diaFim: 1,
    responsaveis: ["DIR", "RH"], objetivos: ["O7"],
    recursos: "Apresentação; vídeo institucional",
    verificacao: "Participação e questões registadas.",
    checklist: [
      "Participei no acolhimento institucional",
      "Conheço a missão, os valores e o modelo pedagógico da UMO"
    ],
    descricao: "Missão, valores e modelo pedagógico online da UMO, apresentados pela Direção."
  },
  {
    id: "D3", fase: 2, order: 7,
    titulo: "Equipa, pares e coordenação",
    quando: "Dia 1 · 11h00 (45 min)", diaInicio: 1, diaFim: 1,
    responsaveis: ["COORD"], objetivos: ["O3"],
    recursos: "Sala virtual; contactos",
    verificacao: "Apresentações e contactos confirmados.",
    checklist: [
      "Conheci a equipa docente",
      "Conheci o coordenador de curso",
      "Tenho os contactos da equipa e do mentor"
    ],
    descricao: "Apresentação da equipa docente e do coordenador de curso, com dinâmica quebra-gelo."
  },
  {
    id: "D4", fase: 2, order: 8,
    titulo: "Orientação nas plataformas",
    quando: "Dia 1 · 11h45 (60 min)", diaInicio: 1, diaFim: 1,
    responsaveis: ["TEC"], objetivos: ["O4"],
    recursos: "LMS e sala-modelo",
    verificacao: "Docente entra e localiza os recursos.",
    checklist: [
      "Sei onde estão os recursos no LMS",
      "Sei usar o e-mail, o calendário e a videoconferência",
      "Tenho acesso à sala-modelo"
    ],
    descricao: "Visita guiada ao LMS, e-mail, calendário, videoconferência e sala-modelo."
  },
  {
    id: "D5", fase: 2, order: 9,
    titulo: "Funções, procedimentos e políticas obrigatórias",
    quando: "Dia 1 · 14h00 (60 min)", diaInicio: 1, diaFim: 1,
    responsaveis: ["COORD", "SEC", "RH"], objetivos: ["O1", "O2"],
    recursos: "Descrição de funções; calendário académico; regulamentos; políticas institucionais",
    verificacao: "Responsabilidades confirmadas; declaração de tomada de conhecimento das políticas assinada.",
    checklist: [
      "Conheço as minhas funções e a minha distribuição de serviço (carga horária)",
      "Tenho o calendário académico",
      "Sei como registar sumários e lançar a avaliação",
      "Tenho os regulamentos e sei como encaminhar os estudantes",
      "Tomei conhecimento das políticas obrigatórias: proteção de dados (RGPD), código de ética e conduta, propriedade intelectual dos materiais e segurança informática"
    ],
    descricao: "A coordenação explica as funções do docente, a distribuição de serviço, o calendário académico, os sumários, a avaliação, os regulamentos e o apoio ao estudante. O RH apresenta as políticas obrigatórias e recolhe a declaração de tomada de conhecimento."
  },
  {
    id: "D6", fase: 2, order: 10,
    titulo: "Reunião com o mentor e balanço do dia",
    quando: "Dia 1 · 15h00 (45 min) e 16h30 (30 min)", diaInicio: 1, diaFim: 1,
    responsaveis: ["MENTOR", "RH"], objetivos: ["O3", "O6"],
    recursos: "Plano de 30 dias com objetivos individuais; inquérito",
    verificacao: "Plano acordado, com 2 ou 3 objetivos individuais; respostas registadas.",
    checklist: [
      "Reuni com o mentor",
      "Tenho o plano dos primeiros 30 dias, com 2 ou 3 objetivos individuais",
      "Respondi ao inquérito de balanço do dia 1"
    ],
    descricao: "Às 15h00, reunião individual com o mentor sobre expectativas e o plano dos primeiros 30 dias, com 2 ou 3 objetivos individuais combinados com a coordenação (por exemplo, \"primeira UC publicada no LMS com todas as atividades configuradas\"). Às 16h30, balanço do dia com o RH e inquérito de balanço (6 perguntas)."
  },

  // ---------------- FASE III — PRIMEIRA SEMANA ----------------
  {
    id: "S1", fase: 3, order: 11,
    titulo: "Análise orientada da unidade curricular",
    quando: "Dia 2 (90 min)", diaInicio: 2, diaFim: 2,
    responsaveis: ["COORD"], objetivos: ["O1", "O2"],
    recursos: "Programa da UC; calendário",
    verificacao: "Lista inicial de tarefas e dúvidas.",
    descricao: "Leitura guiada do programa da UC, calendário de avaliação e tarefas das primeiras semanas."
  },
  {
    id: "S2", fase: 3, order: 12,
    titulo: "Exercício em ambiente de teste",
    quando: "Dia 3 (90 min)", diaInicio: 3, diaFim: 3,
    responsaveis: ["TEC"], objetivos: ["O4"],
    recursos: "LMS; tutoriais",
    verificacao: "Publicar recurso, criar comunicação e configurar atividade.",
    descricao: "O docente executa as três tarefas digitais essenciais na sala-modelo, com apoio disponível."
  },
  {
    id: "S3", fase: 3, order: 13,
    titulo: "Simulação de aula",
    quando: "Dia 4 (60 min)", diaInicio: 4, diaFim: 4,
    responsaveis: ["MENTOR"], objetivos: ["O4", "O5"],
    recursos: "Sala virtual; grelha de observação",
    verificacao: "Feedback sobre clareza, interação e tecnologia.",
    descricao: "Microaula de 15 minutos em sala virtual, observada pelo mentor com grelha de observação."
  },
  {
    id: "S4", fase: 3, order: 14,
    titulo: "Revisão dos materiais e balanço da semana",
    quando: "Dia 5 (45 min)", diaInicio: 5, diaFim: 5,
    responsaveis: ["MENTOR", "COORD"], objetivos: ["O2", "O5", "O6"],
    recursos: "Checklist; plano da UC",
    verificacao: "Materiais revistos; dificuldades e medidas registadas.",
    descricao: "Revisão dos materiais da primeira aula e registo das dificuldades encontradas na semana."
  },

  // ---------------- FASE IV — PRIMEIRO MÊS ----------------
  {
    id: "M1", fase: 4, order: 15,
    titulo: "Sessão prática de ensino digital",
    quando: "Semana 2 (120 min)", diaInicio: 8, diaFim: 14,
    responsaveis: ["TEC"], objetivos: ["O4", "O5"],
    recursos: "UC; LMS; exercícios",
    verificacao: "Atividade e avaliação configuradas em ambiente de teste.",
    descricao: "Configuração de uma atividade avaliada e respetiva grelha no LMS."
  },
  {
    id: "M2", fase: 4, order: 16,
    titulo: "Boas práticas de docência online",
    quando: "Semana 3 (120 min)", diaInicio: 15, diaFim: 21,
    responsaveis: ["MENTOR"], objetivos: ["O5"],
    recursos: "Casos práticos; guia pedagógico; guia de acessibilidade digital",
    verificacao: "Estratégia de interação, exemplo de feedback e acessibilidade dos materiais revistos.",
    descricao: "Presença docente, moderação de fóruns, feedback aos estudantes e acessibilidade dos materiais digitais (legendas, texto alternativo, documentos legíveis), a partir de casos práticos."
  },
  {
    id: "M3", fase: 4, order: 17,
    titulo: "Partilha de experiências entre pares",
    quando: "Semana 4 (60 min)", diaInicio: 22, diaFim: 28,
    responsaveis: ["MENTOR", "COORD"], objetivos: ["O3", "O5"],
    recursos: "Reunião de pares",
    verificacao: "Participação e prática a experimentar registadas.",
    descricao: "Sessão com outros docentes recém-chegados e experientes para partilhar o que funcionou."
  },
  {
    id: "M4", fase: 4, order: 18,
    titulo: "Mentoria semanal",
    quando: "Semanas 2–4 (30 min/semana)", diaInicio: 8, diaFim: 30,
    responsaveis: ["MENTOR"], objetivos: ["O3", "O6"],
    recursos: "Agenda e registo de apoio",
    verificacao: "Dúvidas, decisões e ações de seguimento registadas.",
    descricao: "Sessões semanais de 30 minutos com o mentor. As dificuldades ficam registadas no portal, com ação e prazo. Cada sessão inclui um ponto sobre carga de trabalho, gestão do tempo e bem-estar, para prevenir o isolamento do trabalho remoto."
  },
  {
    id: "M5", fase: 4, order: 19,
    titulo: "Avaliação e reunião de acompanhamento do dia 30",
    quando: "Dia 30 (30–45 min)", diaInicio: 30, diaFim: 30,
    responsaveis: ["COORD", "MENTOR", "RH", "DOC"], objetivos: ["O1", "O2", "O3", "O4", "O5", "O6", "O7"],
    recursos: "Checklist; Passaporte Digital; inquérito",
    verificacao: "Objetivos dos 30 dias revistos; competências verificadas; plano e objetivos para os dias 31–90.",
    descricao: "Balanço do primeiro mês com o inquérito dos 30 dias e o estado do Passaporte Digital (a lista das competências digitais e pedagógicas a validar até ao dia 90). Reveem-se os objetivos individuais e definem-se os objetivos para os dias 31–90. O RH revê os resultados do inquérito."
  },

  // ---------------- FASE V — SEGUNDO E TERCEIRO MESES ----------------
  {
    id: "C1", fase: 5, order: 20,
    titulo: "Mentoria quinzenal",
    quando: "Dias 31–60 (30 min)", diaInicio: 31, diaFim: 60,
    responsaveis: ["MENTOR"], objetivos: ["O3", "O6"],
    recursos: "Agenda; registo digital",
    verificacao: "Dificuldades e ações acompanhadas.",
    descricao: "No 2.º mês, a mentoria passa de semanal a quinzenal. A intensidade do acompanhamento diminui, mantendo-se o apoio disponível."
  },
  {
    id: "C2", fase: 5, order: 21,
    titulo: "Observação de aula ou simulação",
    quando: "Dias 35–50 (45–60 min)", diaInicio: 35, diaFim: 50,
    responsaveis: ["MENTOR", "DOC"], objetivos: ["O5"],
    recursos: "Grelha de observação; consentimentos quando aplicáveis",
    verificacao: "Feedback formativo e melhoria acordada.",
    descricao: "Observação formativa, sem efeitos na avaliação de desempenho."
  },
  {
    id: "C3", fase: 5, order: 22,
    titulo: "Reunião pedagógica ou partilha de recursos",
    quando: "Dias 45–55", diaInicio: 45, diaFim: 55,
    responsaveis: ["COORD"], objetivos: ["O3", "O7"],
    recursos: "Reunião de equipa; espaço colaborativo",
    verificacao: "Participação e contributo registados.",
    descricao: "Participação numa reunião pedagógica do curso ou partilha de um recurso no espaço colaborativo."
  },
  {
    id: "C4", fase: 5, order: 23,
    titulo: "Avaliação intermédia do dia 60",
    quando: "Dia 60 (30 min)", diaInicio: 60, diaFim: 60,
    responsaveis: ["COORD", "MENTOR", "RH"], objetivos: ["O2", "O4", "O5", "O6"],
    recursos: "Passaporte Digital; checklist; inquérito; feedback dos estudantes",
    verificacao: "Progresso e objetivos revistos; plano de apoio ajustado.",
    descricao: "Revisão do progresso e dos objetivos individuais com o inquérito dos 60 dias e o feedback dos estudantes (inquérito pedagógico da UC ou mini-inquérito à turma). O RH acompanha os resultados e sinaliza necessidades de apoio."
  },
  {
    id: "C5", fase: 5, order: 24,
    titulo: "Aplicação autónoma e mentoria sob necessidade",
    quando: "Dias 61–89", diaInicio: 61, diaFim: 89,
    responsaveis: ["DOC", "MENTOR"], objetivos: ["O1", "O4", "O5", "O6"],
    recursos: "UC; apoio técnico-pedagógico",
    verificacao: "Evidências de autonomia e resolução de dificuldades.",
    descricao: "O docente trabalha de forma autónoma; no 3.º mês a mentoria passa a ser a pedido."
  },
  {
    id: "C6", fase: 5, order: 25,
    titulo: "Verificação final de competências",
    quando: "Dias 75–85", diaInicio: 75, diaFim: 85,
    responsaveis: ["MENTOR", "COORD"], objetivos: ["O1", "O2", "O4", "O5"],
    recursos: "Passaporte Digital; grelha; materiais da UC",
    verificacao: "Competências validadas ou ações corretivas definidas.",
    descricao: "Validação das competências do Passaporte Digital e preparação do balanço final."
  },
  {
    id: "C7", fase: 5, order: 26,
    titulo: "Reunião de balanço final do dia 90",
    quando: "Dia 90 (60 min)", diaInicio: 90, diaFim: 90,
    responsaveis: ["COORD", "RH", "DOC", "MENTOR"], objetivos: ["O1", "O2", "O3", "O4", "O5", "O6", "O7"],
    recursos: "Inquérito final; registos; plano individual",
    verificacao: "Balanço final, feedback e necessidades futuras.",
    descricao: "Balanço final do percurso, inquérito dos 90 dias e plano de desenvolvimento individual. O balanço é formativo: não substitui os processos institucionais de avaliação de desempenho nem a avaliação do período experimental, que seguem as regras da UMO e o contrato. O plano individual passa a integrar o plano de formação anual e é revisto na primeira avaliação de desempenho."
  }
];

// Estados da checklist operacional (secção 5 do plano)
export const STATUSES = {
  por_fazer: { label: "Por fazer", cls: "bg-slate-100 text-slate-600" },
  em_curso: { label: "Em curso", cls: "bg-amber-100 text-amber-800" },
  concluido: { label: "Concluído", cls: "bg-teal-100 text-teal-800" }
};

// Momentos de balanço (inquérito em escala 1–5)
export const SURVEY_MOMENTS = [
  { id: "dia1", label: "Dia 1", dia: 1 },
  { id: "dia30", label: "Dia 30", dia: 30 },
  { id: "dia60", label: "Dia 60", dia: 60 },
  { id: "dia90", label: "Dia 90", dia: 90 }
];

export const SURVEY_QUESTIONS = [
  { key: "q1", label: "Sinto-me integrado/a na equipa e na UMO.", dim: "pertenca" },
  { key: "q2", label: "Sei o que se espera de mim nas próximas semanas.", dim: "clareza" },
  { key: "q3", label: "Sei a quem recorrer quando tiver dúvidas.", dim: "pertenca" },
  { key: "q4", label: "Estou satisfeito/a com o acompanhamento recebido.", dim: "satisfacao" },
  { key: "q5", label: "Sinto-me capaz de dar aulas online com autonomia.", dim: "autoeficacia" },
  { key: "q6", label: "Conheço a missão, os valores e o modelo pedagógico da UMO.", dim: "pertenca" }
];

// Grupos de atividades usados pelos indicadores
export const INDICATOR_GROUPS = {
  acessos: ["P3", "D1"],
  autonomiaDigital: ["S2"],
  preEntrada: ["P1", "P2", "P3", "P4", "D5"],
  competenciaPedagogica: ["S3", "M2", "C2", "C6"]
};

// ---------------------------------------------------------------------------
// Utilitários de datas e fases
// ---------------------------------------------------------------------------
const MS_DAY = 24 * 60 * 60 * 1000;

export function toISODate(d) {
  const x = new Date(d);
  const tz = x.getTimezoneOffset() * 60000;
  return new Date(x.getTime() - tz).toISOString().slice(0, 10);
}

// Dia do percurso: 1 = dia de entrada; 0 ou negativo = pré-entrada
export function getJourneyDay(dataEntrada, hoje = new Date()) {
  if (!dataEntrada) return null;
  const start = new Date(`${dataEntrada}T00:00:00`);
  const today = new Date(`${toISODate(hoje)}T00:00:00`);
  return Math.round((today - start) / MS_DAY) + 1;
}

export function getPhaseForDay(dia) {
  if (dia === null || dia === undefined) return PHASES[0];
  if (dia <= 0) return PHASES[0];
  if (dia > 90) return PHASES[4];
  return PHASES.find((p) => dia >= p.diaInicio && dia <= p.diaFim) || PHASES[4];
}

export function dateForDay(dataEntrada, dia) {
  if (!dataEntrada) return null;
  const start = new Date(`${dataEntrada}T00:00:00`);
  return new Date(start.getTime() + (dia - 1) * MS_DAY);
}

export function formatDatePT(d) {
  if (!d) return "";
  return new Date(d).toLocaleDateString("pt-PT", { day: "2-digit", month: "2-digit", year: "numeric" });
}

// Fases de confirmação: o estado da atividade resulta dos itens confirmados pelo docente
export function isConfirmacao(activity) {
  const fase = PHASES.find((p) => p.id === activity.fase);
  return Boolean(fase?.confirmacao && activity.checklist?.length);
}

export function estadoFromChecklist(activity, itens = {}) {
  const total = activity.checklist?.length || 0;
  const n = (activity.checklist || []).filter((_, i) => itens[i]).length;
  if (total && n === total) return "concluido";
  return n > 0 ? "em_curso" : "por_fazer";
}

export function isOverdue(activity, estado, dia) {
  if (dia === null || dia === undefined) return false;
  return estado !== "concluido" && activity.diaFim < dia;
}

// ---------------------------------------------------------------------------
// Docente de demonstração (Prof.ª Sara Almeida, dia 35) para a apresentação
// ---------------------------------------------------------------------------
export function buildDemoProgress() {
  const entrada = new Date(Date.now() - 34 * MS_DAY);
  const dataEntrada = toISODate(entrada);
  const done = ["P1", "P2", "P3", "P4", "D1", "D2", "D3", "D4", "D5", "D6", "S1", "S2", "S3", "S4", "M1", "M2", "M3", "M4", "M5"];
  const atividades = {};
  ACTIVITIES.forEach((a) => {
    const d = dateForDay(dataEntrada, Math.max(a.diaFim, -14));
    if (done.includes(a.id)) {
      atividades[a.id] = isConfirmacao(a)
        ? { estado: "concluido", data: toISODate(d), evidencia: "Confirmado pelo docente", itens: Object.fromEntries(a.checklist.map((_, i) => [i, true])) }
        : { estado: "concluido", data: toISODate(d), evidencia: a.verificacao };
    }
  });
  atividades.C1 = { estado: "em_curso", data: "", evidencia: "1.ª sessão quinzenal realizada." };
  atividades.M3 = { estado: "em_curso", data: "", evidencia: "Sessão adiada pela coordenação." };
  const dia = (n) => toISODate(dateForDay(dataEntrada, n));
  const passaporte = {
    PD1: { estado: "validada", evidencia: "Publicou um recurso, criou uma comunicação e configurou uma atividade na sala-modelo, sem ajuda.", validadoPor: "Apoio técnico-pedagógico", data: dia(3) },
    PD2: { estado: "validada", evidencia: "Atividade avaliada com grelha configurada e testada em ambiente de treino.", validadoPor: "Apoio técnico-pedagógico", data: dia(14) },
    PD3: { estado: "validada", evidencia: "Aula experimental com objetivos e critérios claros; ficha de observação do mentor.", validadoPor: "Mentor", data: dia(5) },
    PD4: { estado: "em_desenvolvimento", evidencia: "Estratégia de interação revista em M2; falta a observação de aula (C2).", validadoPor: "", data: "" },
    PD5: { estado: "em_desenvolvimento", evidencia: "Vídeos da semana 1 legendados; imagens ainda sem texto alternativo.", validadoPor: "", data: "" },
    PD6: { estado: "em_desenvolvimento", evidencia: "Sumários registados dentro do prazo nas 4 primeiras semanas.", validadoPor: "", data: "" },
    PD7: { estado: "por_desenvolver", evidencia: "", validadoPor: "", data: "" }
  };
  return {
    nome: "Prof.ª Sara Almeida (demonstração)",
    dataEntrada,
    passaporte,
    atividades,
    dificuldades: [
      {
        id: "dif-1",
        texto: "Configurar a grelha de avaliação no LMS demora muito tempo.",
        acao: "Sessão extra de 30 min com o apoio técnico-pedagógico.",
        responsavel: "TEC",
        prazo: toISODate(new Date(Date.now() + 5 * MS_DAY)),
        estado: "aberta",
        criadaEm: toISODate(new Date(Date.now() - 6 * MS_DAY))
      },
      {
        id: "dif-2",
        texto: "Dúvidas sobre o prazo de registo de sumários.",
        acao: "Esclarecido pela secretaria na reunião D5.",
        responsavel: "SEC",
        prazo: toISODate(entrada),
        estado: "resolvida",
        criadaEm: toISODate(entrada)
      }
    ],
    balancos: {
      dia1: { q1: 5, q2: 3, q3: 4, q4: 5, q5: 3, q6: 4 },
      dia30: { q1: 4, q2: 4, q3: 5, q4: 4, q5: 4, q6: 5 }
    }
  };
}

export function emptyProgress() {
  return { nome: "", dataEntrada: "", atividades: {}, dificuldades: [], balancos: {}, passaporte: {} };
}
