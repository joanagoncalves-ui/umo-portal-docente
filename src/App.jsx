import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Home,
  CheckSquare,
  Calendar,
  Users,
  BookOpen,
  MessageSquare,
  Send,
  X,
  CheckCircle2,
  Circle,
  Clock,
  Mail,
  ExternalLink,
  Search,
  Sparkles,
  UserCheck,
  Shield,
  ArrowLeft,
  ChevronRight,
  Plus,
  Trash2,
  Edit3,
  Video,
  Settings,
  Database,
  Play,
  Download,
  Award,
  AlertCircle,
  LogOut,
  Check,
  BarChart3,
  Lock,
  Info,
  HelpCircle,
  Landmark
} from 'lucide-react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  writeBatch,
  getDocs
} from 'firebase/firestore';
import Percurso, { NextActivities } from './components/Percurso';
import MapaPercurso from './components/MapaPercurso';
import ContadorPercurso from './components/ContadorPercurso';
import PainelRH from './components/PainelRH';
import {
  ACTIVITIES,
  ROLES,
  SURVEY_MOMENTS,
  SURVEY_QUESTIONS,
  getJourneyDay,
  getPhaseForDay,
  buildDemoProgress,
  emptyProgress
} from './data/docente90';
import ConhecerUMO, { SobreProjeto } from './components/Conhecer';
import { ChecklistAcompanhamento, PassaporteDigital } from './components/Acompanhamento';
import { findFaq } from './data/conteudos';

// Código simples de acesso ao Backoffice (protótipo). Pode ser alterado na Vercel
// com a variável de ambiente VITE_ADMIN_CODE. A proteção real dos dados deve ser
// feita nas regras do Firestore (ver README).
const ADMIN_CODE = import.meta.env.VITE_ADMIN_CODE || "docente90";

// ============================================================================
// CONFIGURAÇÃO DO FIREBASE (SUBSTITUI PELOS DADOS DO TEU PROJETO FIREBASE)
// ============================================================================
const firebaseConfig = {
  apiKey: "AIzaSyBx2PAnDqyjdS03DbBmcEOAz_pvFnw3WjU",
  authDomain: "umo-onboarding.firebaseapp.com",
  projectId: "umo-onboarding",
  storageBucket: "umo-onboarding.firebasestorage.app",
  messagingSenderId: "237663837487",
  appId: "1:237663837487:web:b67c06de299877e644d5da",
  measurementId: "G-WT5NGV5PM9"
};

const isFirebaseConfigured =
  firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith("COLA_AQUI");

let app = null;
let auth = null;
let db = null;

if (isFirebaseConfigured) {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
}

// ============================================================================
// DADOS INICIAIS PADRÃO (UMO - UNIVERSIDADE MUNDIAL ONLINE)
// ============================================================================
const DEFAULT_VIDEO_URL = ""; // Colar no Backoffice o link do vídeo de boas-vindas gravado pelo grupo

const INITIAL_AGENDA = [
  {
    id: "ag-1",
    order: 1,
    hora: "09:30",
    duracao: "30 min",
    acao: "Receção virtual e verificação técnica (áudio, vídeo, acessos ao LMS e e-mail)",
    responsavel: "D1 · RH / Apoio técnico-pedagógico",
    tipo: "Técnico"
  },
  {
    id: "ag-2",
    order: 2,
    hora: "10:00",
    duracao: "45 min",
    acao: "Boas-vindas institucionais: missão, valores e modelo pedagógico online",
    responsavel: "D2 · Direção / RH",
    tipo: "Institucional"
  },
  {
    id: "ag-3",
    order: 3,
    hora: "10:45",
    duracao: "15 min",
    acao: "Pausa",
    tipo: "Intervalo"
  },
  {
    id: "ag-4",
    order: 4,
    hora: "11:00",
    duracao: "45 min",
    acao: "Apresentação da equipa/pares e do coordenador de curso, com dinâmica quebra-gelo (“cartão de visita”)",
    responsavel: "D3 · Coordenação de curso",
    tipo: "Equipa"
  },
  {
    id: "ag-5",
    order: 5,
    hora: "11:45",
    duracao: "60 min",
    acao: "Orientação nas plataformas: LMS, e-mail, calendário, videoconferência e sala-modelo",
    responsavel: "D4 · Apoio técnico-pedagógico",
    tipo: "Formação"
  },
  {
    id: "ag-6",
    order: 6,
    hora: "12:45",
    duracao: "75 min",
    acao: "Pausa de almoço, com “café virtual” opcional com colegas da equipa",
    tipo: "Intervalo"
  },
  {
    id: "ag-7",
    order: 7,
    hora: "14:00",
    duracao: "60 min",
    acao: "Funções e distribuição de serviço, calendário académico, sumários, avaliação, regulamentos e políticas obrigatórias (RGPD, ética, propriedade intelectual, segurança)",
    responsavel: "D5 · Coordenação / Secretaria académica / RH",
    tipo: "Formação"
  },
  {
    id: "ag-8",
    order: 8,
    hora: "15:00",
    duracao: "45 min",
    acao: "Reunião individual com o mentor: expectativas e plano dos primeiros 30 dias",
    responsavel: "D6 · Mentor",
    tipo: "Mentoria"
  },
  {
    id: "ag-9",
    order: 9,
    hora: "15:45",
    duracao: "45 min",
    acao: "Tempo autónomo: explorar a sala-modelo e completar o perfil",
    tipo: "Autónomo"
  },
  {
    id: "ag-10",
    order: 10,
    hora: "16:30",
    duracao: "30 min",
    acao: "Balanço do dia com o RH, inquérito de balanço (6 perguntas) e antevisão do dia 2",
    responsavel: "D6 · RH",
    tipo: "Encerramento"
  }
];

const INITIAL_CONTACTS = [
  {
    id: "ct-0",
    nome: "Inês Carvalho",
    cargo: "Recursos Humanos",
    email: "ines.carvalho@umo.exemplo",
    area: "Contrato e documentação, políticas institucionais e acompanhamento do onboarding até ao dia 90"
  },
  {
    id: "ct-1",
    nome: "Ana Ferreira",
    cargo: "Coordenação de Curso",
    email: "ana.ferreira@umo.exemplo",
    area: "Planeamento curricular, unidades curriculares e equipa docente"
  },
  {
    id: "ct-2",
    nome: "Rui Martins",
    cargo: "Mentor Docente",
    email: "rui.martins@umo.exemplo",
    area: "Acompanhamento pedagógico e integração até ao dia 90: semanal no 1.º mês, quinzenal no 2.º e a pedido no 3.º"
  },
  {
    id: "ct-3",
    nome: "Carla Sousa",
    cargo: "Secretaria académica",
    email: "carla.sousa@umo.exemplo",
    area: "Pautas, lançamento de classificações, horários e calendário letivo"
  },
  {
    id: "ct-4",
    nome: "João Lopes",
    cargo: "Apoio técnico-pedagógico",
    email: "joao.lopes@umo.exemplo",
    area: "Credenciais, LMS, salas de videoconferência e suporte técnico"
  },
  {
    id: "ct-5",
    nome: "Marta Reis",
    cargo: "Biblioteca Digital",
    email: "marta.reis@umo.exemplo",
    area: "Bases de dados científicas, bibliografia e repositórios digitais"
  },
  {
    id: "ct-6",
    nome: "Tiago Silva",
    cargo: "Qualidade Académica",
    email: "tiago.silva@umo.exemplo",
    area: "Avaliação pedagógica, inquéritos e melhoria contínua"
  }
];

const INITIAL_RESOURCES = [
  {
    id: "res-1",
    titulo: "Guia rápido do docente",
    categoria: "Onboarding",
    descricao: "Resumo prático com os passos essenciais da primeira semana na UMO.",
    link: "/recursos/guia-rapido-docente.html"
  },
  {
    id: "res-2",
    titulo: "Ferramentas de ensino digital",
    categoria: "Tecnologia",
    descricao: "Catálogo de ferramentas interativas, quadros colaborativos e gravação de aulas.",
    link: "/recursos/ferramentas-ensino-digital.html"
  },
  {
    id: "res-3",
    titulo: "Biblioteca e bases de dados",
    categoria: "Investigação",
    descricao: "Acesso remoto a revistas científicas, e-books e normas de citação.",
    link: "/recursos/biblioteca-digital.html"
  },
  {
    id: "res-4",
    titulo: "Modelo de unidade curricular",
    categoria: "Pedagogia",
    descricao: "Modelo estruturado para organizar conteúdos, atividades e avaliação no LMS.",
    link: "/recursos/modelo-uc.html"
  },
  {
    id: "res-5",
    titulo: "Regulamento académico",
    categoria: "Normativos",
    descricao: "Regras oficiais de avaliação, assiduidade, épocas de exame e ética académica.",
    link: "/recursos/regulamento-academico.html"
  },
  {
    id: "res-6",
    titulo: "Manual do Portal Académico",
    categoria: "Sistemas",
    descricao: "Instruções passo a passo para sumários, horários e lançamento de notas.",
    link: "/recursos/manual-portal-academico.html"
  },
  {
    id: "res-7",
    titulo: "Políticas institucionais",
    categoria: "Normativos",
    descricao: "Proteção de dados (RGPD), código de ética e conduta, propriedade intelectual dos materiais e segurança informática.",
    link: "/recursos/politicas-institucionais.html"
  },
  {
    id: "res-8",
    titulo: "Calendário académico",
    categoria: "Normativos",
    descricao: "Semestres, épocas de avaliação, prazos de lançamento de notas e pausas letivas.",
    link: "/recursos/calendario-academico.html"
  },
  {
    id: "res-9",
    titulo: "Manual de acolhimento",
    categoria: "Onboarding",
    descricao: "Apresentação da UMO, do programa DOCENTE 90 e das primeiras semanas do novo docente.",
    link: "/recursos/manual-acolhimento.html"
  },
  {
    id: "res-10",
    titulo: "Guia de acessibilidade digital",
    categoria: "Pedagogia",
    descricao: "Como criar vídeos, documentos e atividades acessíveis a todos os estudantes.",
    link: "/recursos/acessibilidade-digital.html"
  }
];

// ============================================================================
// LEITOR DE VÍDEO INTELIGENTE (YOUTUBE, VIMEO, GOOGLE DRIVE E MP4 DIRETO)
// ============================================================================
function SmartVideoPlayer({ url, title = "Vídeo de Boas-Vindas UMO" }) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [url]);

  const parsed = useMemo(() => {
    const cleanUrl = (url || "").trim();
    if (!cleanUrl) return { type: "empty" };

    // YouTube (watch, youtu.be, embed, shorts)
    const ytMatch = cleanUrl.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
    );
    if (ytMatch && ytMatch[1]) {
      return {
        type: "iframe",
        embedUrl: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`
      };
    }

    // Vimeo
    const vimeoMatch = cleanUrl.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vimeoMatch && vimeoMatch[1]) {
      return {
        type: "iframe",
        embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}`
      };
    }

    // Google Drive
    const driveMatch = cleanUrl.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (driveMatch && driveMatch[1]) {
      return {
        type: "iframe",
        embedUrl: `https://drive.google.com/file/d/${driveMatch[1]}/preview`
      };
    }

    // Vídeo direto (.mp4, .webm, .ogg ou outro stream direto)
    return {
      type: "video",
      src: cleanUrl
    };
  }, [url]);

  if (parsed.type === "empty") {
    return (
      <div className="aspect-video w-full rounded-xl bg-slate-100 border border-dashed border-slate-300 flex flex-col items-center justify-center p-6 text-center">
        <Video className="w-10 h-10 text-slate-400 mb-2" />
        <p className="text-sm font-medium text-slate-600">Nenhum vídeo configurado</p>
        <p className="text-xs text-slate-400 mt-1">
          O administrador pode adicionar o link do vídeo no Backoffice.
        </p>
      </div>
    );
  }

  if (hasError) {
    return (
      <div className="aspect-video w-full rounded-xl bg-slate-900 text-white flex flex-col items-center justify-center p-6 text-center">
        <AlertCircle className="w-10 h-10 text-teal-400 mb-3" />
        <p className="font-semibold text-base">Não foi possível incorporar este vídeo diretamente</p>
        <p className="text-xs text-slate-300 max-w-md mt-1 mb-4">
          O servidor onde o vídeo está alojado pode bloquear a reprodução incorporada ou exigir autenticação.
        </p>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold text-sm transition"
        >
          Abrir Vídeo numa Nova Janela <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    );
  }

  return (
    <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-900 shadow-inner border border-slate-200 relative">
      {parsed.type === "iframe" ? (
        <iframe
          src={parsed.embedUrl}
          title={title}
          className="w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          onError={() => setHasError(true)}
        />
      ) : (
        <video
          key={parsed.src}
          src={parsed.src}
          controls
          playsInline
          className="w-full h-full object-cover"
          onError={() => setHasError(true)}
        >
          O teu navegador não suporta a reprodução de vídeo HTML5.
        </video>
      )}
    </div>
  );
}

// ============================================================================
// ASSISTENTE VIRTUAL: TEACHER BUDDY
// ============================================================================
function getTeacherBuddyReply(question) {
  const q = question.toLowerCase();
  const item = findFaq(q);
  if (item) return item.resposta;
  return "Ainda não tenho uma resposta automática para essa questão. Consulta as perguntas frequentes em \"Conhecer a UMO\" ou fala com o teu mentor, Rui Martins (rui.martins@umo.exemplo). Para questões de contrato ou políticas, contacta o RH (ines.carvalho@umo.exemplo).";
}

// ============================================================================
// APLICAÇÃO PRINCIPAL
// ============================================================================
export default function App() {
  // Perfil ativo: 'select' | 'docente' | 'backoffice'
  const [role, setRole] = useState("select");
  const [userId, setUserId] = useState("local-user");

  // Estados dinâmicos da plataforma
  const [welcomeVideoUrl, setWelcomeVideoUrl] = useState(DEFAULT_VIDEO_URL);
  const [activities, setActivities] = useState(ACTIVITIES);
  const [agenda, setAgenda] = useState(INITIAL_AGENDA);
  const [contacts, setContacts] = useState(INITIAL_CONTACTS);
  const [resources, setResources] = useState(INITIAL_RESOURCES);

  // Progresso individual do docente (checklist, data de entrada, dificuldades, balanços)
  const [progress, setProgress] = useState(emptyProgress());

  // Acesso ao Backoffice
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [adminCodeInput, setAdminCodeInput] = useState("");
  const [adminCodeError, setAdminCodeError] = useState(false);

  // Navegação do Docente
  const [activeTab, setActiveTab] = useState("inicio");
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [percursoFase, setPercursoFase] = useState(null);
  const [mapaFase, setMapaFase] = useState(null); // fase selecionada no mapa do Início // fase a abrir no Meu Percurso (vinda do mapa)
  const [resourceSearch, setResourceSearch] = useState("");

  // Inquérito de balanço (Dia 1, 30, 60, 90)
  const [surveyMoment, setSurveyMoment] = useState("dia1");
  const emptySurvey = () => Object.fromEntries(SURVEY_QUESTIONS.map((q) => [q.key, 0]));
  const [surveyAnswers, setSurveyAnswers] = useState(emptySurvey);
  const [surveyComment, setSurveyComment] = useState("");
  const [surveySubmitted, setSurveySubmitted] = useState(false);

  // Assistente automático (chat)
  const [buddyOpen, setBuddyOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const chatBoxRef = useRef(null);
  const [chatMessages, setChatMessages] = useState([
    {
      sender: "buddy",
      text: "Olá! Sou o assistente automático do DOCENTE 90. Respondo a perguntas frequentes sobre acessos, LMS, sumários, avaliações, políticas (RGPD, ética), período experimental, mentoria, bem-estar ou contactos. Para tudo o resto, fala com o teu mentor. Em que posso ajudar?"
    }
  ]);

  // O chat desce sempre até à última mensagem
  useEffect(() => {
    if (chatBoxRef.current) chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
  }, [chatMessages, buddyOpen]);

  // Navegação e formulários do Backoffice
  const [adminTab, setAdminTab] = useState("painel");
  const [videoInput, setVideoInput] = useState(DEFAULT_VIDEO_URL);
  const [adminFeedback, setAdminFeedback] = useState("");

  // Formulários de criação/edição no Backoffice
  const [activityForm, setActivityForm] = useState(null);
  const [agendaForm, setAgendaForm] = useState({ id: null, hora: "", duracao: "", acao: "", tipo: "Formação" });
  const [contactForm, setContactForm] = useState({ id: null, nome: "", cargo: "", email: "", area: "" });
  const [resourceForm, setResourceForm] = useState({ id: null, titulo: "", categoria: "", descricao: "", link: "" });

  // ==========================================================================
  // SINCRONIZAÇÃO COM FIRESTORE (SE CONFIGURADO)
  // ==========================================================================
  useEffect(() => {
    if (!isFirebaseConfigured || !auth || !db) return;

    signInAnonymously(auth).catch((err) => console.error("Erro auth anónima:", err));

    const unsubAuth = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUserId(user.uid);
      }
    });

    // Configurações (Vídeo)
    const unsubConfig = onSnapshot(doc(db, "umo_settings", "general"), (snap) => {
      if (snap.exists() && snap.data().welcomeVideoUrl !== undefined) {
        const url = snap.data().welcomeVideoUrl;
        setWelcomeVideoUrl(url);
        setVideoInput(url);
      }
    });

    // Atividades DOCENTE 90: o plano é a base; o Backoffice grava apenas os textos editados
    const unsubTasks = onSnapshot(collection(db, "docente90_atividades"), (snap) => {
      const overrides = {};
      snap.docs.forEach((d) => {
        overrides[d.id] = d.data();
      });
      setActivities(ACTIVITIES.map((a) => ({ ...a, ...(overrides[a.id] || {}), id: a.id, fase: a.fase, order: a.order })));
    });

    // Agenda
    const unsubAgenda = onSnapshot(collection(db, "umo_agenda"), (snap) => {
      if (!snap.empty) {
        const list = snap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => (a.hora || "").localeCompare(b.hora || ""));
        setAgenda(list);
      }
    });

    // Contactos
    const unsubContacts = onSnapshot(collection(db, "umo_contacts"), (snap) => {
      if (!snap.empty) {
        setContacts(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      }
    });

    // Recursos
    const unsubResources = onSnapshot(collection(db, "umo_resources"), (snap) => {
      if (!snap.empty) {
        setResources(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      }
    });

    return () => {
      unsubAuth();
      unsubConfig();
      unsubTasks();
      unsubAgenda();
      unsubContacts();
      unsubResources();
    };
  }, []);

  // Carregar progresso do docente
  useEffect(() => {
    if (!isFirebaseConfigured || !db || !userId) return;
    const unsubProgress = onSnapshot(doc(db, "umo_progress", userId), (snap) => {
      if (snap.exists()) {
        setProgress({ ...emptyProgress(), ...snap.data() });
      }
    });
    return () => unsubProgress();
  }, [userId]);

  // ==========================================================================
  // FUNÇÕES DE INTERAÇÃO DO DOCENTE
  // ==========================================================================
  const persistProgress = async (next) => {
    if (isFirebaseConfigured && db && userId) {
      try {
        await setDoc(doc(db, "umo_progress", userId), next);
      } catch (err) {
        console.error("Erro ao guardar progresso:", err);
      }
    }
  };

  const updateProgress = (fn) => {
    setProgress((prev) => {
      const next = fn(prev);
      persistProgress(next);
      return next;
    });
  };

  const handleSaveActivity = (id, registo) =>
    updateProgress((p) => ({ ...p, atividades: { ...(p.atividades || {}), [id]: registo } }));

  const handleSetDataEntrada = (dataEntrada) => updateProgress((p) => ({ ...p, dataEntrada }));

  const handleAddDificuldade = (d) =>
    updateProgress((p) => ({ ...p, dificuldades: [d, ...(p.dificuldades || [])] }));

  const handleToggleDificuldade = (id) =>
    updateProgress((p) => ({
      ...p,
      dificuldades: (p.dificuldades || []).map((d) =>
        d.id === id ? { ...d, estado: d.estado === "resolvida" ? "aberta" : "resolvida" } : d
      )
    }));

  // Anular um aviso "Em falta" feito por engano: retira a pendência aberta correspondente
  const handleRemoveDificuldade = (texto) =>
    updateProgress((p) => ({
      ...p,
      dificuldades: (p.dificuldades || []).filter((d) => !(d.texto === texto && d.estado !== "resolvida"))
    }));

  // Recomeçar o percurso do docente (útil depois de testes ou de uma demonstração)
  const handleResetProgress = () => {
    const vazio = emptyProgress();
    setProgress(vazio);
    persistProgress(vazio);
    setSelectedTaskId(null);
    setMapaFase(null);
    showNotify("Progresso apagado. O percurso recomeça do zero.");
  };

  const handleSavePassaporte = (id, registo) =>
    updateProgress((p) => ({ ...p, passaporte: { ...(p.passaporte || {}), [id]: registo } }));

  const mentorNome = (contacts.find((c) => /mentor/i.test(c.cargo || "")) || {}).nome || "";

  const handleLoadDemo = () => {
    const demo = buildDemoProgress();
    setProgress(demo);
    persistProgress(demo);
    showNotify("Docente de demonstração carregado: Prof.ª Sara Almeida, dia 35.");
  };

  const openActivity = (id) => {
    setActiveTab("percurso");
    setSelectedTaskId(id);
  };

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const userMsg = { sender: "user", text: chatInput.trim() };
    const botReply = { sender: "buddy", text: getTeacherBuddyReply(chatInput) };
    setChatMessages((prev) => [...prev, userMsg, botReply]);
    setChatInput("");
  };

  const handleExportOutlookICS = () => {
    // Os eventos são marcados no dia de entrada do docente (ou hoje, se não houver data)
    const dia1 = (progress.dataEntrada || new Date().toISOString().slice(0, 10)).replace(/-/g, "");
    const stamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
    const toMin = (hhmm) => {
      const [h, m] = (hhmm || "00:00").split(":").map(Number);
      return h * 60 + (m || 0);
    };
    const fmt = (min) => `${String(Math.floor(min / 60)).padStart(2, "0")}${String(min % 60).padStart(2, "0")}00`;

    const icsLines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//UMO Universidade Mundial Online//DOCENTE 90//PT",
      "CALSCALE:GREGORIAN"
    ];

    agenda.forEach((item, idx) => {
      const inicio = toMin(item.hora);
      const dur = parseInt(item.duracao, 10) || 30;
      icsLines.push(
        "BEGIN:VEVENT",
        `UID:docente90-${idx}-${dia1}@umo.exemplo`,
        `DTSTAMP:${stamp}`,
        `DTSTART;TZID=Europe/Lisbon:${dia1}T${fmt(inicio)}`,
        `DTEND;TZID=Europe/Lisbon:${dia1}T${fmt(inicio + dur)}`,
        `SUMMARY:DOCENTE 90 · ${item.acao}`,
        `DESCRIPTION:Duração: ${item.duracao} | Tipo: ${item.tipo || "Integração"}`,
        "END:VEVENT"
      );
    });

    icsLines.push("END:VCALENDAR");
    const blob = new Blob([icsLines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Agenda_Dia1_DOCENTE90.ics";
    link.click();
  };

  const handleSurveySubmit = async (e) => {
    e.preventDefault();
    if (SURVEY_QUESTIONS.some((q) => !surveyAnswers[q.key])) return;
    const respostas = { ...surveyAnswers, comentario: surveyComment };
    setSurveySubmitted(true);
    updateProgress((p) => ({ ...p, balancos: { ...(p.balancos || {}), [surveyMoment]: respostas } }));
    if (isFirebaseConfigured && db) {
      try {
        await addDoc(collection(db, "umo_surveys"), {
          ...respostas,
          momento: surveyMoment,
          userId,
          createdAt: new Date().toISOString()
        });
      } catch (err) {
        console.error("Erro ao guardar inquérito:", err);
      }
    }
  };

  // ==========================================================================
  // FUNÇÕES DE GESTÃO DO BACKOFFICE
  // ==========================================================================
  const showNotify = (msg) => {
    setAdminFeedback(msg);
    setTimeout(() => setAdminFeedback(""), 3500);
  };

  const handleSeedDatabase = async () => {
    if (!isFirebaseConfigured || !db) {
      setWelcomeVideoUrl(DEFAULT_VIDEO_URL);
      setVideoInput(DEFAULT_VIDEO_URL);
      setActivities(ACTIVITIES);
      setAgenda(INITIAL_AGENDA);
      setContacts(INITIAL_CONTACTS);
      setResources(INITIAL_RESOURCES);
      showNotify("Dados padrão carregados localmente (configura o Firebase para persistir na nuvem).");
      return;
    }

    if (
      !window.confirm(
        "Repor a agenda, os contactos, os recursos e os textos das atividades com a versão do plano? As edições feitas no Backoffice são substituídas. O vídeo de boas-vindas mantém-se."
      )
    )
      return;

    try {
      const batch = writeBatch(db);
      // Remove registos antigos que já não fazem parte dos dados padrão
      const limpar = async (col, ids) => {
        const snap = await getDocs(collection(db, col));
        snap.docs.forEach((d) => {
          if (!ids.includes(d.id)) batch.delete(d.ref);
        });
      };
      await limpar("umo_agenda", INITIAL_AGENDA.map((a) => a.id));
      await limpar("umo_contacts", INITIAL_CONTACTS.map((c) => c.id));
      await limpar("umo_resources", INITIAL_RESOURCES.map((r) => r.id));
      await limpar("docente90_atividades", []);

      INITIAL_AGENDA.forEach((a) => batch.set(doc(db, "umo_agenda", a.id), a));
      INITIAL_CONTACTS.forEach((c) => batch.set(doc(db, "umo_contacts", c.id), c));
      INITIAL_RESOURCES.forEach((r) => batch.set(doc(db, "umo_resources", r.id), r));

      await batch.commit();
      setActivities(ACTIVITIES);
      showNotify("Dados padrão repostos: agenda, contactos, recursos e textos das atividades seguem o plano.");
    } catch (err) {
      console.error(err);
      showNotify("Erro ao gravar dados no Firebase. Verifica as regras do Firestore.");
    }
  };

  const handleSaveVideo = async (e) => {
    e.preventDefault();
    setWelcomeVideoUrl(videoInput);
    if (isFirebaseConfigured && db) {
      await setDoc(doc(db, "umo_settings", "general"), { welcomeVideoUrl: videoInput }, { merge: true });
    }
    showNotify("Vídeo de boas-vindas atualizado com sucesso!");
  };

  // Edição das atividades DOCENTE 90 (a estrutura de fases e códigos vem do plano)
  const handleSaveActivityText = async (e) => {
    e.preventDefault();
    if (!activityForm || !activityForm.titulo.trim()) return;
    const payload = {
      titulo: activityForm.titulo,
      quando: activityForm.quando,
      responsaveis: activityForm.responsaveis,
      recursos: activityForm.recursos,
      verificacao: activityForm.verificacao,
      descricao: activityForm.descricao
    };
    setActivities((prev) => prev.map((a) => (a.id === activityForm.id ? { ...a, ...payload } : a)));
    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, "docente90_atividades", activityForm.id), payload);
      } catch (err) {
        console.error(err);
        showNotify("Erro ao gravar no Firebase. Verifica as regras do Firestore.");
        return;
      }
    }
    setActivityForm(null);
    showNotify(`Atividade ${payload.titulo} guardada.`);
  };

  const handleResetActivity = async (id) => {
    const original = ACTIVITIES.find((a) => a.id === id);
    setActivities((prev) => prev.map((a) => (a.id === id ? original : a)));
    if (isFirebaseConfigured && db) {
      try {
        await deleteDoc(doc(db, "docente90_atividades", id));
      } catch (err) {
        console.error(err);
      }
    }
    setActivityForm(null);
    showNotify(`Atividade ${id} reposta com o texto do plano.`);
  };

  // CRUD Agenda
  const handleSaveAgenda = async (e) => {
    e.preventDefault();
    if (!agendaForm.hora || !agendaForm.acao) return;
    const payload = {
      hora: agendaForm.hora,
      duracao: agendaForm.duracao || "30 min",
      acao: agendaForm.acao,
      tipo: agendaForm.tipo || "Formação"
    };

    if (isFirebaseConfigured && db) {
      if (agendaForm.id) {
        await updateDoc(doc(db, "umo_agenda", agendaForm.id), payload);
      } else {
        await addDoc(collection(db, "umo_agenda"), payload);
      }
    } else {
      if (agendaForm.id) {
        setAgenda((prev) => prev.map((a) => (a.id === agendaForm.id ? { ...a, ...payload } : a)));
      } else {
        setAgenda((prev) =>
          [...prev, { id: `ag-${Date.now()}`, ...payload }].sort((a, b) => a.hora.localeCompare(b.hora))
        );
      }
    }
    setAgendaForm({ id: null, hora: "", duracao: "", acao: "", tipo: "Formação" });
    showNotify("Evento da agenda guardado!");
  };

  const handleDeleteAgenda = async (id) => {
    if (isFirebaseConfigured && db) {
      await deleteDoc(doc(db, "umo_agenda", id));
    } else {
      setAgenda((prev) => prev.filter((a) => a.id !== id));
    }
    showNotify("Evento removido.");
  };

  // CRUD Contactos
  const handleSaveContact = async (e) => {
    e.preventDefault();
    if (!contactForm.nome || !contactForm.email) return;
    const payload = {
      nome: contactForm.nome,
      cargo: contactForm.cargo,
      email: contactForm.email,
      area: contactForm.area
    };

    if (isFirebaseConfigured && db) {
      if (contactForm.id) {
        await updateDoc(doc(db, "umo_contacts", contactForm.id), payload);
      } else {
        await addDoc(collection(db, "umo_contacts"), payload);
      }
    } else {
      if (contactForm.id) {
        setContacts((prev) => prev.map((c) => (c.id === contactForm.id ? { ...c, ...payload } : c)));
      } else {
        setContacts((prev) => [...prev, { id: `ct-${Date.now()}`, ...payload }]);
      }
    }
    setContactForm({ id: null, nome: "", cargo: "", email: "", area: "" });
    showNotify("Contacto guardado!");
  };

  const handleDeleteContact = async (id) => {
    if (isFirebaseConfigured && db) {
      await deleteDoc(doc(db, "umo_contacts", id));
    } else {
      setContacts((prev) => prev.filter((c) => c.id !== id));
    }
    showNotify("Contacto removido.");
  };

  // CRUD Recursos
  const handleSaveResource = async (e) => {
    e.preventDefault();
    if (!resourceForm.titulo) return;
    const payload = {
      titulo: resourceForm.titulo,
      categoria: resourceForm.categoria || "Geral",
      descricao: resourceForm.descricao,
      link: resourceForm.link || "#"
    };

    if (isFirebaseConfigured && db) {
      if (resourceForm.id) {
        await updateDoc(doc(db, "umo_resources", resourceForm.id), payload);
      } else {
        await addDoc(collection(db, "umo_resources"), payload);
      }
    } else {
      if (resourceForm.id) {
        setResources((prev) => prev.map((r) => (r.id === resourceForm.id ? { ...r, ...payload } : r)));
      } else {
        setResources((prev) => [...prev, { id: `res-${Date.now()}`, ...payload }]);
      }
    }
    setResourceForm({ id: null, titulo: "", categoria: "", descricao: "", link: "" });
    showNotify("Recurso guardado!");
  };

  const handleDeleteResource = async (id) => {
    if (isFirebaseConfigured && db) {
      await deleteDoc(doc(db, "umo_resources", id));
    } else {
      setResources((prev) => prev.filter((r) => r.id !== id));
    }
    showNotify("Recurso removido.");
  };

  // Cálculos derivados
  const journeyDay = getJourneyDay(progress.dataEntrada);
  const concluidas = activities.filter((a) => progress.atividades?.[a.id]?.estado === "concluido").length;
  const progressPercent = activities.length ? Math.round((concluidas / activities.length) * 100) : 0;
  const mentorContact = contacts.find((c) => /mentor/i.test(c.cargo || "")) || INITIAL_CONTACTS[1];
  const mentor = {
    nome: mentorContact.nome,
    email: mentorContact.email,
    iniciais: mentorContact.nome
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
  };

  const ORDEM_CATEGORIAS = ["Onboarding", "Normativos", "Pedagogia", "Tecnologia", "Sistemas", "Investigação"];
  const ordemCat = (c) => {
    const i = ORDEM_CATEGORIAS.indexOf(c);
    return i === -1 ? ORDEM_CATEGORIAS.length : i;
  };
  const filteredResources = [...resources].sort((a, b) => ordemCat(a.categoria) - ordemCat(b.categoria) || (a.id || "").localeCompare(b.id || "", "pt", { numeric: true })).filter(
    (r) =>
      r.titulo.toLowerCase().includes(resourceSearch.toLowerCase()) ||
      r.categoria.toLowerCase().includes(resourceSearch.toLowerCase()) ||
      r.descricao.toLowerCase().includes(resourceSearch.toLowerCase())
  );

  // ==========================================================================
  // ECRÃ 1: SELEÇÃO DE PERFIL (DOCENTE VS BACKOFFICE)
  // ==========================================================================
  if (role === "select") {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="max-w-3xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden border border-white/20">
          <div className="p-8 md:p-12 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 text-teal-700 font-semibold text-xs uppercase tracking-wider mb-4">
              Universidade Mundial Online
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
              UMO — Portal do Docente
            </h1>
            <p className="text-slate-500 mt-2 max-w-lg mx-auto">
              DOCENTE 90: programa de onboarding de novos docentes, da pré-entrada ao dia 90.
            </p>
            <p className="text-[11px] text-slate-400 mt-2">Protótipo académico · instituição e dados fictícios</p>
            <button
              onClick={() => {
                setRole("docente");
                setActiveTab("sobre");
                setSelectedTaskId(null);
              }}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-900"
            >
              <Info className="w-3.5 h-3.5" /> Sobre o projeto DOCENTE 90
            </button>

            {!isFirebaseConfigured && (
              <div className="mt-5 p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs max-w-xl mx-auto">
                <strong>Modo Local Ativo:</strong> Para sincronizar as alterações entre utilizadores na nuvem, insere a tua configuração do Firebase no topo de <code>src/App.jsx</code>.
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 text-left">
              <button
                onClick={() => {
                  setRole("docente");
                  setActiveTab("inicio");
                  setSelectedTaskId(null);
                }}
                className="group p-6 rounded-2xl border-2 border-slate-100 hover:border-teal-500 bg-slate-50/50 hover:bg-white shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-blue-800 text-white flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                    <UserCheck className="w-6 h-6" />
                  </div>
                  <h2 className="text-xl font-bold text-slate-900">Portal do Docente</h2>
                  <p className="text-sm text-slate-500 mt-2">
                    Acede ao vídeo de boas-vindas, checklist de integração, percurso DOCENTE 90 de 90 dias, agenda do dia 1, balanços, contactos e recursos.
                  </p>
                </div>
                <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 group-hover:translate-x-1 transition-transform">
                  Entrar como Docente <ChevronRight className="w-4 h-4" />
                </div>
              </button>

              <button
                onClick={() => {
                  setRole("backoffice");
                  setAdminTab("painel");
                }}
                className="group p-6 rounded-2xl border-2 border-slate-100 hover:border-blue-600 bg-slate-50/50 hover:bg-white shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl umo-bar text-white flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                    <Shield className="w-6 h-6" />
                  </div>
                  <h2 className="text-xl font-bold text-slate-900">Backoffice RH</h2>
                  <p className="text-sm text-slate-500 mt-2">
                    Painel de indicadores do RH, atividades do percurso DOCENTE 90, agenda, contactos e recursos. Acesso com código.
                  </p>
                </div>
                <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-700 group-hover:translate-x-1 transition-transform">
                  Gerir Conteúdos <ChevronRight className="w-4 h-4" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // ECRÃ 2: BACKOFFICE DE ADMINISTRAÇÃO
  // ==========================================================================
  if (role === "backoffice" && !adminUnlocked) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (adminCodeInput.trim() === ADMIN_CODE) {
              setAdminUnlocked(true);
              setAdminCodeError(false);
              setAdminCodeInput("");
            } else {
              setAdminCodeError(true);
            }
          }}
          className="w-full max-w-sm bg-white rounded-2xl p-6 shadow-lg border border-slate-200"
        >
          <div className="w-11 h-11 rounded-xl bg-slate-900 text-white flex items-center justify-center mb-4">
            <Lock className="w-5 h-5" />
          </div>
          <h1 className="text-lg font-bold text-slate-900">Acesso reservado ao RH</h1>
          <p className="text-sm text-slate-500 mt-1">Introduz o código de acesso ao Backoffice.</p>
          <input
            type="password"
            autoFocus
            value={adminCodeInput}
            onChange={(e) => setAdminCodeInput(e.target.value)}
            aria-invalid={adminCodeError}
            aria-describedby="admin-code-error"
            className="mt-4 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            placeholder="Código de acesso"
          />
          {adminCodeError && (
            <p id="admin-code-error" className="text-xs text-red-700 mt-2">
              Código incorreto. Confirma o código com a equipa de RH.
            </p>
          )}
          <div className="mt-5 flex gap-2">
            <button type="submit" className="flex-1 px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold">
              Entrar
            </button>
            <button
              type="button"
              onClick={() => setRole("select")}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium"
            >
              Voltar
            </button>
          </div>
        </form>
      </div>
    );
  }

  if (role === "backoffice") {
    return (
      <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
        {/* Menu Lateral Backoffice */}
        <aside className="w-full md:w-64 umo-side text-white flex flex-col justify-between p-5 shrink-0">
          <div>
            <div className="flex items-center gap-3 pb-6 border-b border-white/20">
              <div className="w-9 h-9 rounded-xl bg-white text-blue-700 font-extrabold flex items-center justify-center">
                UMO
              </div>
              <div>
                <p className="font-bold text-sm leading-tight">Backoffice RH</p>
                <p className="text-xs text-blue-100">DOCENTE 90</p>
              </div>
            </div>

            <nav className="mt-6 space-y-1.5">
              {[
                { id: "painel", label: "Painel RH", icon: BarChart3 },
                { id: "config", label: "Vídeo & Início", icon: Video },
                { id: "acompanhamento", label: "Checklist e Passaporte", icon: Award },
                { id: "percurso", label: "Atividades DOCENTE 90", icon: CheckSquare },
                { id: "agenda", label: "Agenda", icon: Calendar },
                { id: "contactos", label: "Contactos", icon: Users },
                { id: "recursos", label: "Recursos", icon: BookOpen }
              ].map((item) => {
                const Icon = item.icon;
                const active = adminTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setAdminTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                      active
                        ? "bg-white text-blue-700 font-semibold shadow-sm"
                        : "text-blue-50 hover:bg-white/15 hover:text-white"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="pt-6 border-t border-white/20 space-y-2">
            <button
              onClick={handleSeedDatabase}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition"
            >
              <Database className="w-4 h-4" />
              Repor Dados Padrão
            </button>
            <button
              onClick={() => setRole("docente")}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition"
            >
              <UserCheck className="w-4 h-4" />
              Ver Vista Docente
            </button>
            <button
              onClick={() => setRole("select")}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-slate-400 hover:text-white text-xs transition"
            >
              <LogOut className="w-4 h-4" />
              Trocar Perfil
            </button>
          </div>
        </aside>

        {/* Área Principal Backoffice */}
        <main className="flex-1 p-6 md:p-8 max-w-5xl">
          {adminFeedback && (
            <div className="mb-6 p-4 rounded-xl bg-teal-600 text-white text-sm font-medium flex items-center justify-between shadow-lg">
              <span>{adminFeedback}</span>
              <Check className="w-4 h-4" />
            </div>
          )}

          {/* TAB: VÍDEO & CONFIGURAÇÕES */}
          {adminTab === "config" && (
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-6">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Vídeo de Boas-Vindas (Dashboard Inicial)</h2>
                <p className="text-sm text-slate-500 mt-1">
                  Cola abaixo o link do vídeo institucional (suporta YouTube, Vimeo, Google Drive ou link direto .mp4).
                </p>
              </div>

              <form onSubmit={handleSaveVideo} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="url"
                  required
                  value={videoInput}
                  onChange={(e) => setVideoInput(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=... ou link .mp4"
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm transition"
                >
                  Guardar Vídeo
                </button>
              </form>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Pré-visualização Atual
                </p>
                <div className="max-w-2xl">
                  <SmartVideoPlayer url={videoInput} />
                </div>
              </div>
            </div>
          )}

          {/* TAB: PAINEL RH */}
          {adminTab === "acompanhamento" && (
            <div className="space-y-6">
              <p className="text-sm text-slate-600 bg-white rounded-xl border border-slate-200 p-4">
                Vista do RH sobre o docente em acompanhamento. Aqui regista-se a validação das competências do Passaporte Digital
                (apoio técnico-pedagógico, mentor ou coordenação) e as pendências com medida, responsável e prazo.
              </p>
              <ChecklistAcompanhamento
                progress={progress}
                activities={activities}
                dia={journeyDay}
                mentor={mentorNome}
                onAddPendencia={handleAddDificuldade}
                onTogglePendencia={handleToggleDificuldade}
              />
              <PassaporteDigital progress={progress} modo="rh" onSave={handleSavePassaporte} />
            </div>
          )}

          {adminTab === "painel" && (
            <PainelRH progress={progress} dia={journeyDay} activities={activities} onLoadDemo={handleLoadDemo} />
          )}

          {/* TAB: ATIVIDADES DOCENTE 90 */}
          {adminTab === "percurso" && (
            <div className="space-y-6">
              {activityForm && (
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                  <h2 className="text-lg font-bold text-slate-900 mb-4">
                    Editar atividade {activityForm.id}
                  </h2>
                  <form onSubmit={handleSaveActivityText} className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <label className="text-xs text-slate-600 md:col-span-2">
                      Título
                      <input
                        required
                        value={activityForm.titulo}
                        onChange={(e) => setActivityForm({ ...activityForm, titulo: e.target.value })}
                        className="mt-1 w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </label>
                    <label className="text-xs text-slate-600">
                      Quando
                      <input
                        value={activityForm.quando}
                        onChange={(e) => setActivityForm({ ...activityForm, quando: e.target.value })}
                        className="mt-1 w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </label>
                    <fieldset className="text-xs text-slate-600">
                      <legend>Responsáveis</legend>
                      <div className="mt-1 flex flex-wrap gap-1.5">
                        {Object.entries(ROLES).map(([k, v]) => {
                          const on = activityForm.responsaveis.includes(k);
                          return (
                            <button
                              type="button"
                              key={k}
                              aria-pressed={on}
                              onClick={() =>
                                setActivityForm({
                                  ...activityForm,
                                  responsaveis: on
                                    ? activityForm.responsaveis.filter((r) => r !== k)
                                    : [...activityForm.responsaveis, k]
                                })
                              }
                              className={`px-2.5 py-1 rounded-full border text-[11px] font-semibold ${
                                on ? "bg-blue-700 border-blue-700 text-white" : "bg-white border-slate-300 text-slate-700"
                              }`}
                            >
                              {v}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>
                    <label className="text-xs text-slate-600">
                      Recursos
                      <input
                        value={activityForm.recursos}
                        onChange={(e) => setActivityForm({ ...activityForm, recursos: e.target.value })}
                        className="mt-1 w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </label>
                    <label className="text-xs text-slate-600">
                      Verificação
                      <input
                        value={activityForm.verificacao}
                        onChange={(e) => setActivityForm({ ...activityForm, verificacao: e.target.value })}
                        className="mt-1 w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </label>
                    <label className="text-xs text-slate-600 md:col-span-2">
                      Descrição para o docente
                      <textarea
                        rows={3}
                        value={activityForm.descricao}
                        onChange={(e) => setActivityForm({ ...activityForm, descricao: e.target.value })}
                        className="mt-1 w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </label>
                    <div className="md:col-span-2 flex flex-wrap gap-2">
                      <button type="submit" className="px-5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold">
                        Guardar
                      </button>
                      <button
                        type="button"
                        onClick={() => setActivityForm(null)}
                        className="px-4 py-2 rounded-xl bg-slate-200 text-slate-700 text-sm font-medium"
                      >
                        Cancelar
                      </button>
                      <button
                        type="button"
                        onClick={() => handleResetActivity(activityForm.id)}
                        className="px-4 py-2 rounded-xl text-red-700 hover:bg-red-50 text-sm font-medium"
                      >
                        Repor texto do plano
                      </button>
                    </div>
                  </form>
                </div>
              )}

              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-2">
                <h3 className="font-bold text-slate-900">Atividades do percurso ({activities.length})</h3>
                <p className="text-xs text-slate-500 mb-2">
                  As fases e os códigos seguem o plano escrito. Podes ajustar os textos, os responsáveis e os recursos.
                </p>
                {activities.map((a) => (
                  <div key={a.id} className="p-3.5 rounded-xl border border-slate-200 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-slate-900 text-sm">
                        <span className="text-blue-800">{a.id}</span> · {a.titulo}
                      </p>
                      <p className="text-xs text-slate-500">
                        Fase {a.fase} · {a.quando} · {a.responsaveis.map((r) => ROLES[r] || r).join(" / ")}
                      </p>
                    </div>
                    <button
                      onClick={() => setActivityForm({ ...a })}
                      className="p-2 rounded-lg text-blue-600 hover:bg-blue-50 shrink-0"
                      title="Editar"
                      aria-label={`Editar ${a.id}`}
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: AGENDA */}
          {adminTab === "agenda" && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                <h2 className="text-lg font-bold text-slate-900 mb-4">
                  {agendaForm.id ? "Editar Bloco da Agenda" : "Adicionar Bloco à Agenda"}
                </h2>
                <form onSubmit={handleSaveAgenda} className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Hora (ex: 09:30)"
                    value={agendaForm.hora}
                    onChange={(e) => setAgendaForm({ ...agendaForm, hora: e.target.value })}
                    className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Duração (ex: 45 min)"
                    value={agendaForm.duracao}
                    onChange={(e) => setAgendaForm({ ...agendaForm, duracao: e.target.value })}
                    className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Tipo (ex: Formação)"
                    value={agendaForm.tipo}
                    onChange={(e) => setAgendaForm({ ...agendaForm, tipo: e.target.value })}
                    className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold"
                  >
                    {agendaForm.id ? "Atualizar" : "Adicionar"}
                  </button>
                  <input
                    type="text"
                    required
                    placeholder="Descrição da ação / sessão..."
                    value={agendaForm.acao}
                    onChange={(e) => setAgendaForm({ ...agendaForm, acao: e.target.value })}
                    className="md:col-span-4 px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </form>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-2">
                <h3 className="font-bold text-slate-900 mb-3">Horário Programado ({agenda.length})</h3>
                {agenda.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl border border-slate-200 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 font-bold text-xs">
                        {item.hora} ({item.duracao})
                      </span>
                      <span className="text-sm text-slate-800">{item.acao}</span>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => setAgendaForm(item)}
                        className="p-2 rounded-lg text-blue-600 hover:bg-blue-50"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteAgenda(item.id)}
                        className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: CONTACTOS */}
          {adminTab === "contactos" && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                <h2 className="text-lg font-bold text-slate-900 mb-4">
                  {contactForm.id ? "Editar Contacto" : "Adicionar Novo Contacto"}
                </h2>
                <form onSubmit={handleSaveContact} className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Nome completo"
                    value={contactForm.nome}
                    onChange={(e) => setContactForm({ ...contactForm, nome: e.target.value })}
                    className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Cargo / Função"
                    value={contactForm.cargo}
                    onChange={(e) => setContactForm({ ...contactForm, cargo: e.target.value })}
                    className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                  <input
                    type="email"
                    required
                    placeholder="E-mail (@umo.exemplo)"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Área de apoio"
                    value={contactForm.area}
                    onChange={(e) => setContactForm({ ...contactForm, area: e.target.value })}
                    className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                  <div className="md:col-span-2">
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold"
                    >
                      {contactForm.id ? "Atualizar Contacto" : "Adicionar Contacto"}
                    </button>
                  </div>
                </form>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {contacts.map((c) => (
                  <div
                    key={c.id}
                    className="bg-white p-4 rounded-2xl border border-slate-200 flex items-start justify-between"
                  >
                    <div>
                      <p className="font-bold text-slate-900">{c.nome}</p>
                      <p className="text-xs font-semibold text-teal-700">{c.cargo}</p>
                      <p className="text-xs text-slate-500 mt-1">{c.email}</p>
                    </div>
                    <div className="flex gap-1">
                      <button
                        onClick={() => setContactForm(c)}
                        className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteContact(c.id)}
                        className="p-1.5 rounded-lg text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: RECURSOS */}
          {adminTab === "recursos" && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                <h2 className="text-lg font-bold text-slate-900 mb-4">
                  {resourceForm.id ? "Editar Recurso" : "Adicionar Novo Recurso"}
                </h2>
                <form onSubmit={handleSaveResource} className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Título do recurso"
                    value={resourceForm.titulo}
                    onChange={(e) => setResourceForm({ ...resourceForm, titulo: e.target.value })}
                    className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Categoria (ex: Pedagogia)"
                    value={resourceForm.categoria}
                    onChange={(e) => setResourceForm({ ...resourceForm, categoria: e.target.value })}
                    className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Descrição breve"
                    value={resourceForm.descricao}
                    onChange={(e) => setResourceForm({ ...resourceForm, descricao: e.target.value })}
                    className="md:col-span-2 px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                  <input
                    type="url"
                    placeholder="Link do documento (https://...)"
                    value={resourceForm.link}
                    onChange={(e) => setResourceForm({ ...resourceForm, link: e.target.value })}
                    className="md:col-span-2 px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                  <div className="md:col-span-2">
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold"
                    >
                      {resourceForm.id ? "Atualizar Recurso" : "Adicionar Recurso"}
                    </button>
                  </div>
                </form>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {resources.map((r) => (
                  <div
                    key={r.id}
                    className="bg-white p-4 rounded-2xl border border-slate-200 flex items-start justify-between"
                  >
                    <div>
                      <span className="text-[11px] font-bold uppercase text-teal-700 bg-teal-50 px-2 py-0.5 rounded">
                        {r.categoria}
                      </span>
                      <p className="font-bold text-slate-900 mt-1">{r.titulo}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{r.descricao}</p>
                    </div>
                    <div className="flex gap-1 shrink-0">
                      <button
                        onClick={() => setResourceForm(r)}
                        className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteResource(r.id)}
                        className="p-1.5 rounded-lg text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    );
  }

  // ==========================================================================
  // ECRÃ 3: PORTAL DO DOCENTE (DESIGN MODERNO TABLET UMO)
  // ==========================================================================
  return (
    <div className="min-h-screen flex flex-col">
      {/* Barra Superior */}
      <header className="bg-white/85 backdrop-blur-md text-slate-900 shadow-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setActiveTab("inicio");
                setSelectedTaskId(null);
              }}
              className="flex items-center gap-2.5 text-left"
            >
              <div className="w-9 h-9 rounded-xl umo-bar text-white flex items-center justify-center font-extrabold text-sm">
                UMO
              </div>
              <div>
                <span className="font-bold text-base tracking-tight block leading-none whitespace-nowrap">
                  DOCENTE 90<span className="hidden 2xl:inline"> · Portal do Docente</span>
                </span>
                <span className="text-[11px] text-slate-500 whitespace-nowrap hidden xl:block">Universidade Mundial Online</span>
              </div>
            </button>
          </div>

          {/* Navegação Principal */}
          <nav className="hidden lg:flex items-center gap-0.5 bg-slate-100 p-1 rounded-full">
            {[
              { id: "inicio", label: "Início", icon: Home },
              { id: "percurso", label: "O Meu Percurso", icon: CheckSquare },
              { id: "acompanhamento", label: "Checklist e Passaporte", icon: Award },
              { id: "agenda", label: "Agenda", icon: Calendar },
              { id: "conhecer", label: "Conhecer a UMO", icon: Landmark },
              { id: "comunidade", label: "Comunidade", icon: Users },
              { id: "recursos", label: "Recursos", icon: BookOpen }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSelectedTaskId(null);
                  }}
                  className={`flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-full text-xs xl:text-sm font-medium whitespace-nowrap transition ${
                    isActive
                      ? "umo-cta text-white font-semibold"
                      : "text-slate-600 hover:bg-white hover:text-slate-900"
                  }`}
                >
                  <Icon className="w-4 h-4 hidden xl:block" />
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Ações Rápidas */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setBuddyOpen(true)}
              className="hidden xl:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full umo-cta text-white font-semibold text-xs whitespace-nowrap transition"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Assistente
            </button>
            <button
              onClick={() => setRole("select")}
              className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium whitespace-nowrap transition"
              title="Voltar ao ecrã de escolha entre Portal do Docente e Backoffice RH"
            >
              Mudar de perfil
            </button>
          </div>
        </div>

        {/* Navegação Mobile */}
        <div className="flex lg:hidden overflow-x-auto px-4 pb-2.5 gap-1.5">
          {[
            { id: "inicio", label: "Início" },
            { id: "percurso", label: "O Meu Percurso" },
            { id: "acompanhamento", label: "Checklist e Passaporte" },
            { id: "agenda", label: "Agenda" },
            { id: "conhecer", label: "Conhecer a UMO" },
            { id: "comunidade", label: "Comunidade" },
            { id: "recursos", label: "Recursos" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setSelectedTaskId(null);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap ${
                activeTab === tab.id ? "umo-cta text-white" : "bg-slate-100 text-slate-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="umo-wave" />
      </header>

      {/* Conteúdo Principal */}
      <main className="flex-1">
        {/* ================================================================
            SECÇÃO 1: INÍCIO (HERO TABLET DESIGN + VÍDEO DE BOAS-VINDAS)
           ================================================================ */}
        {activeTab === "inicio" && (
          <div>
            {/* Hero Gradiente inspirado na imagem de referência */}
            <section className="text-slate-900 pt-12 pb-28 px-4 sm:px-6 relative overflow-hidden">
              <div className="max-w-5xl mx-auto text-center relative z-10">
                <span className="inline-block px-3 py-1 rounded-full border border-blue-200 bg-white/70 text-[11px] font-semibold uppercase tracking-widest text-blue-700">
                  Programa de onboarding · 90 dias
                </span>
                <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight umo-gradient-text">
                  DOCENTE 90
                </h1>
                <div className="umo-wave w-24 mx-auto mt-3 rounded-full" />
                <p className="text-slate-600 mt-3 text-sm sm:text-base max-w-2xl mx-auto">
                  Bem-vindo(a) à Universidade Mundial Online. Preparámos o DOCENTE 90, um percurso de 90 dias em cinco fases, da pré-entrada à avaliação final.
                </p>

                {/* 3 Cartões Principais Sobrepostos */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
                  <button
                    onClick={() => {
                      setActiveTab("percurso");
                      setSelectedTaskId(null);
                    }}
                    className="bg-white text-slate-800 rounded-2xl p-6 shadow-xl hover:-translate-y-1 transition-all flex flex-col items-center text-center group"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center mb-4 group-hover:bg-blue-700 group-hover:text-white transition-colors">
                      <CheckSquare className="w-7 h-7" />
                    </div>
                    <h3 className="font-bold text-base text-slate-900">1. Percurso de 90 dias</h3>
                    <p className="text-xs text-slate-500 mt-1">
                      26 atividades em 5 fases, com responsáveis e prazos
                    </p>
                  </button>

                  <button
                    onClick={() => {
                      setActiveTab("acompanhamento");
                      window.scrollTo(0, 0);
                    }}
                    className="bg-white text-slate-800 rounded-2xl p-6 shadow-xl hover:-translate-y-1 transition-all flex flex-col items-center text-center group ring-2 ring-teal-200"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center mb-4 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                      <Award className="w-7 h-7" />
                    </div>
                    <h3 className="font-bold text-base text-slate-900">2. Checklist e Passaporte</h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Checklist de acompanhamento e Passaporte Digital das tuas competências
                    </p>
                  </button>

                  <button
                    onClick={() => setBuddyOpen(true)}
                    className="bg-white text-slate-800 rounded-2xl p-6 shadow-xl hover:-translate-y-1 transition-all flex flex-col items-center text-center group"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center mb-4 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                      <Sparkles className="w-7 h-7" />
                    </div>
                    <h3 className="font-bold text-base text-slate-900">3. Assistente</h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Respostas rápidas às perguntas frequentes
                    </p>
                  </button>

                  <button
                    onClick={() => setActiveTab("agenda")}
                    className="bg-white text-slate-800 rounded-2xl p-6 shadow-xl hover:-translate-y-1 transition-all flex flex-col items-center text-center group"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center mb-4 group-hover:bg-indigo-700 group-hover:text-white transition-colors">
                      <Calendar className="w-7 h-7" />
                    </div>
                    <h3 className="font-bold text-base text-slate-900">4. Agenda e balanços</h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Programa do dia 1 e inquéritos de balanço nos dias 1, 30, 60 e 90
                    </p>
                  </button>
                </div>

                {/* Botão Pill Principal */}
                <div className="mt-8">
                  <button
                    onClick={() => {
                      setActiveTab("percurso");
                      setSelectedTaskId(null);
                    }}
                    className="px-8 py-3.5 rounded-full umo-cta text-white font-semibold text-sm transition"
                  >
                    Iniciar Onboarding
                  </button>
                </div>
              </div>
            </section>

            {/* Área Inferior do Dashboard: Vídeo + Progresso + Próximo Evento */}
            <section className="max-w-5xl mx-auto px-4 sm:px-6 -mt-12 pb-12 space-y-6 relative z-20">
              <ContadorPercurso
                dia={journeyDay}
                dataEntrada={progress.dataEntrada}
                onSetDataEntrada={(v) => {
                  setMapaFase(null);
                  handleSetDataEntrada(v);
                }}
                activities={activities}
                progress={progress}
                onOpenActivity={openActivity}
                onVerFase={(faseId) => {
                  setMapaFase(faseId);
                  setTimeout(() => document.getElementById("mapa-percurso")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
                }}
              />
              <MapaPercurso
                activities={activities}
                progress={progress}
                dia={journeyDay}
                faseSelecionada={mapaFase ?? getPhaseForDay(journeyDay).id}
                onSelectFase={setMapaFase}
                onOpenActivity={openActivity}
                onOpenFase={(faseId) => {
                  setPercursoFase(faseId);
                  setSelectedTaskId(null);
                  setActiveTab("percurso");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              />
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Vídeo de Boas-Vindas */}
                <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-md border border-slate-100">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-teal-600">
                        Mensagem Institucional
                      </span>
                      <h2 className="text-lg font-bold text-slate-900">
                        Vídeo de Boas-Vindas à UMO
                      </h2>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                      <Play className="w-3.5 h-3.5 text-teal-600" /> Acolhimento
                    </span>
                  </div>
                  <SmartVideoPlayer url={welcomeVideoUrl} />
                </div>

                {/* Resumo de Progresso e Agenda */}
                <div className="space-y-6">
                  {/* Card Progresso */}
                  <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-100">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-slate-900 text-sm">O Teu Progresso</h3>
                      <span className="text-sm font-extrabold text-blue-700">{progressPercent}%</span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-700 rounded-full transition-all duration-500"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                    <p className="text-xs text-slate-500 mt-3">
                      {concluidas} de {activities.length} atividades concluídas.
                    </p>
                    <button
                      onClick={() => setActiveTab("percurso")}
                      className="mt-4 w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs transition"
                    >
                      Continuar Percurso
                    </button>
                    <button
                      onClick={() => {
                        setActiveTab("acompanhamento");
                        window.scrollTo(0, 0);
                      }}
                      className="mt-2 w-full py-2 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 font-semibold text-xs transition"
                    >
                      Ver checklist e Passaporte Digital
                    </button>
                  </div>

                  <NextActivities activities={activities} progress={progress} dia={journeyDay} onOpen={openActivity} />

                </div>
              </div>
            </section>
          </div>
        )}

        {/* ================================================================
            SECÇÃO 2: O MEU PERCURSO (CHECKLIST CLICÁVEL + VISTA DE DETALHE)
           ================================================================ */}
        {activeTab === "percurso" && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
            <Percurso
              activities={activities}
              progress={progress}
              dia={journeyDay}
              selectedId={selectedTaskId}
              onSelect={setSelectedTaskId}
              onSaveActivity={handleSaveActivity}
              onSetDataEntrada={handleSetDataEntrada}
              onAddDificuldade={handleAddDificuldade}
              onRemoveDificuldade={handleRemoveDificuldade}
              onToggleDificuldade={handleToggleDificuldade}
              onResetProgress={handleResetProgress}
              mentor={mentor}
              initialFase={percursoFase}
            />
          </div>
        )}

        {/* ================================================================
            SECÇÃO 3: AGENDA DO DIA + MINI-INQUÉRITO FINAL
           ================================================================ */}
        {activeTab === "agenda" && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Agenda de Integração (Dia 1)</h2>
                <p className="text-sm text-slate-500 mt-1">
                  Programa detalhado de boas-vindas, orientação nas plataformas e mentoria. O primeiro dia serve para garantir acessos e criar relações; o detalhe fica no portal para consulta posterior.
                </p>
                <p className="text-xs text-slate-500 mt-2">
                  Docentes a tempo parcial: o dia 1 pode dividir-se em dois meios-dias (D1 a D4 no primeiro, D5 e D6 no segundo).
                </p>
              </div>
              <button
                onClick={handleExportOutlookICS}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs transition shrink-0"
              >
                <Download className="w-4 h-4" />
                Adicionar ao calendário (.ics)
              </button>
            </div>

            {/* Cronograma */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 divide-y divide-slate-100 overflow-hidden">
              {agenda.map((item) => (
                <div
                  key={item.id}
                  className="p-5 flex flex-col sm:flex-row sm:items-center gap-4 hover:bg-slate-50/80 transition"
                >
                  <div className="sm:w-44 shrink-0 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-lg bg-blue-50 text-blue-900 font-bold text-sm">
                      {item.hora}
                    </span>
                    <span className="text-xs font-medium text-slate-500">({item.duracao})</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-slate-900">{item.acao}</p>
                    {item.responsavel && <p className="text-xs text-slate-500 mt-0.5">{item.responsavel}</p>}
                  </div>
                  <span className="self-start sm:self-center text-[11px] font-semibold px-2.5 py-1 rounded-full bg-teal-50 text-teal-700">
                    {item.tipo}
                  </span>
                </div>
              ))}
            </div>

            {/* INQUÉRITO DE BALANÇO (DIA 1, 30, 60, 90 · ESCALA DE 1 A 5) */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-md border border-blue-100">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Inquérito de balanço</h3>
                  <p className="text-xs text-slate-500">
                    Responde no fim do dia 1 e aos 30, 60 e 90 dias, numa escala de 1 (Discordo totalmente) a 5 (Concordo totalmente). Alimenta os indicadores do Painel RH.
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2" role="radiogroup" aria-label="Momento do balanço">
                {SURVEY_MOMENTS.map((m) => {
                  const feito = Boolean(progress.balancos?.[m.id]);
                  return (
                    <button
                      key={m.id}
                      type="button"
                      role="radio"
                      aria-checked={surveyMoment === m.id}
                      onClick={() => {
                        setSurveyMoment(m.id);
                        const prev = progress.balancos?.[m.id];
                        setSurveyAnswers(prev ? Object.fromEntries(SURVEY_QUESTIONS.map((q) => [q.key, prev[q.key] || 0])) : emptySurvey());
                        setSurveyComment(prev?.comentario || "");
                        setSurveySubmitted(false);
                      }}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                        surveyMoment === m.id ? "bg-blue-700 border-blue-700 text-white" : "bg-white border-slate-300 text-slate-700"
                      }`}
                    >
                      {m.label}
                      {feito ? " ✓" : ""}
                    </button>
                  );
                })}
              </div>

              {surveySubmitted ? (
                <div className="mt-6 p-5 rounded-2xl bg-teal-50 border border-teal-200 text-teal-900 text-sm flex items-center justify-between">
                  <div>
                    <p className="font-bold">Obrigado pelo teu feedback!</p>
                    <p className="text-xs text-teal-700 mt-0.5">
                      As tuas respostas foram registadas para melhorar continuamente o acolhimento na UMO.
                    </p>
                  </div>
                  <button
                    onClick={() => setSurveySubmitted(false)}
                    className="text-xs font-semibold underline text-teal-800"
                  >
                    Editar respostas
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSurveySubmit} className="mt-6 space-y-5">
                  {SURVEY_QUESTIONS.map((q, idx) => (
                    <div
                      key={q.key}
                      className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <span className="text-sm font-semibold text-slate-800">
                        {idx + 1}. {q.label}
                      </span>
                      <div className="flex items-center gap-2">
                        {[1, 2, 3, 4, 5].map((num) => (
                          <button
                            key={num}
                            type="button"
                            aria-pressed={surveyAnswers[q.key] === num}
                            aria-label={`${q.label} ${num} de 5`}
                            onClick={() => setSurveyAnswers({ ...surveyAnswers, [q.key]: num })}
                            className={`w-9 h-9 rounded-xl font-bold text-sm transition ${
                              surveyAnswers[q.key] === num
                                ? "bg-blue-700 text-white shadow"
                                : "bg-white border border-slate-300 text-slate-700 hover:border-blue-500"
                            }`}
                          >
                            {num}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}

                  <label className="block text-xs text-slate-600">
                    Comentário (opcional)
                    <textarea
                      rows={2}
                      value={surveyComment}
                      onChange={(e) => setSurveyComment(e.target.value)}
                      className="mt-1 w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                      placeholder="O que poderia ter corrido melhor?"
                    />
                  </label>

                  <button
                    type="submit"
                    disabled={SURVEY_QUESTIONS.some((q) => !surveyAnswers[q.key])}
                    className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:opacity-40 text-white font-semibold text-sm transition"
                  >
                    Submeter balanço
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {/* ================================================================
            SECÇÃO: CHECKLIST DE ACOMPANHAMENTO E PASSAPORTE DIGITAL
           ================================================================ */}
        {activeTab === "acompanhamento" && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
            <ChecklistAcompanhamento
              progress={progress}
              activities={activities}
              dia={journeyDay}
              mentor={mentorNome}
              onAddPendencia={handleAddDificuldade}
              onTogglePendencia={handleToggleDificuldade}
              onOpenActivity={openActivity}
            />
            <PassaporteDigital progress={progress} modo="docente" onSave={handleSavePassaporte} />
          </div>
        )}

        {/* ================================================================
            SECÇÃO: CONHECER A UMO (CULTURA, FUNÇÕES, POLÍTICAS, PASSAPORTE, FAQ)
           ================================================================ */}
        {activeTab === "conhecer" && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
            <ConhecerUMO onOpenResources={() => setActiveTab("recursos")} />
          </div>
        )}

        {/* ================================================================
            SECÇÃO: SOBRE O PROJETO DOCENTE 90 (FUNDAMENTAÇÃO DO TRABALHO)
           ================================================================ */}
        {activeTab === "sobre" && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
            <SobreProjeto />
          </div>
        )}

        {/* ================================================================
            SECÇÃO 4: COMUNIDADE & CONTACTOS
           ================================================================ */}
        {activeTab === "comunidade" && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Comunidade & Contactos UMO</h2>
                <p className="text-sm text-slate-500 mt-1">
                  Equipa de coordenação, mentoria e serviços de apoio ao corpo docente.
                </p>
              </div>
              <div className="shrink-0 px-4 py-2.5 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-800 text-xs max-w-xs">
                <p className="font-semibold">Equipa “Comunidade DOCENTE 90” no Microsoft Teams</p>
                <p className="text-indigo-700/80 mt-0.5">O convite chega ao e-mail institucional no dia 1 (D3). Espaço ilustrativo neste protótipo.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {contacts.map((person) => (
                <div
                  key={person.id}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-11 h-11 rounded-2xl bg-blue-800 text-white font-bold flex items-center justify-center text-sm mb-4">
                      {person.nome
                        .split(" ")
                        .map((n) => n[0])
                        .slice(0, 2)
                        .join("")}
                    </div>
                    <h3 className="font-bold text-slate-900 text-base">{person.nome}</h3>
                    <p className="text-xs font-semibold text-teal-700 mt-0.5">{person.cargo}</p>
                    <p className="text-xs text-slate-500 mt-3 leading-relaxed">{person.area}</p>
                  </div>

                  <a
                    href={`mailto:${person.email}`}
                    className="mt-5 pt-4 border-t border-slate-100 inline-flex items-center gap-2 text-xs font-semibold text-blue-700 hover:text-blue-900"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    {person.email}
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================================================================
            SECÇÃO 5: RECURSOS DIGITAIS COM PESQUISA
           ================================================================ */}
        {activeTab === "recursos" && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Biblioteca de Recursos</h2>
                <p className="text-sm text-slate-500 mt-1">
                  Manuais, regulamentos e modelos oficiais para a docência na UMO.
                </p>
              </div>
              <div className="relative w-full md:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={resourceSearch}
                  onChange={(e) => setResourceSearch(e.target.value)}
                  placeholder="Pesquisar recursos..."
                  className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredResources.map((res) => (
                <div
                  key={res.id}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-50 text-blue-800">
                      {res.categoria}
                    </span>
                    <h3 className="font-bold text-slate-900 text-base mt-3">{res.titulo}</h3>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">{res.descricao}</p>
                  </div>

                  <a
                    href={res.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 pt-4 border-t border-slate-100 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-900"
                  >
                    Aceder ao Documento <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white pt-4 pb-24 xl:pb-4 px-4 text-center text-[11px] text-slate-500">
        Protótipo académico do programa DOCENTE 90 · Universidade Mundial Online (instituição fictícia) · nomes, contactos e documentos fictícios ·{" "}
        <button
          onClick={() => {
            setActiveTab("sobre");
            setSelectedTaskId(null);
            window.scrollTo(0, 0);
          }}
          className="font-semibold text-blue-700 hover:text-blue-900 underline"
        >
          Sobre o projeto
        </button>
      </footer>

      {/* ====================================================================
          BOTÃO FLUTUANTE E JANELA DO ASSISTENTE VIRTUAL: TEACHER BUDDY
         ==================================================================== */}
      {!buddyOpen && (
        <button
          onClick={() => setBuddyOpen(true)}
          className="xl:hidden fixed bottom-5 right-5 z-40 flex items-center gap-2.5 px-5 py-3.5 rounded-full umo-cta text-white font-semibold text-sm hover:scale-105 transition-transform"
          aria-label="Abrir o assistente"
        >
          <MessageSquare className="w-5 h-5" />
          <span>Assistente</span>
        </button>
      )}

      {buddyOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[92vw] max-w-sm bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
          <div className="umo-bar text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-sm leading-none">Assistente DOCENTE 90</p>
                <p className="text-[11px] text-blue-100 mt-0.5">Respostas automáticas · para o resto, fala com o mentor</p>
              </div>
            </div>
            <button onClick={() => setBuddyOpen(false)} className="p-1 rounded-lg hover:bg-white/15" aria-label="Fechar o assistente">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div ref={chatBoxRef} className="p-4 h-72 overflow-y-auto space-y-3 bg-slate-50" aria-live="polite">
            {chatMessages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-blue-700 text-white rounded-br-none"
                      : "bg-white border border-slate-200 text-slate-700 rounded-bl-none shadow-sm"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSendChat} className="p-3 bg-white border-t border-slate-200 flex gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Escreve a tua dúvida..."
              className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
            <button
              type="submit"
              aria-label="Enviar pergunta"
              className="p-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white transition"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
