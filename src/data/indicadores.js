// ============================================================================
// INDICADORES DO DOCENTE 90 (secção 7 do plano; o indicador de pré-entrada vem da secção 4.1)
// As metas são propostas iniciais, a validar num projeto-piloto.
// ============================================================================
import { PASSAPORTE_DIGITAL } from "./conteudos";
import { ACTIVITIES, INDICATOR_GROUPS, SURVEY_QUESTIONS } from "./docente90";

const estadoDe = (progress, id) => progress?.atividades?.[id]?.estado || "por_fazer";

function pctConcluidas(progress, ids) {
  if (!ids.length) return null;
  const n = ids.filter((id) => estadoDe(progress, id) === "concluido").length;
  return Math.round((n / ids.length) * 100);
}

function idsDevidas(ids, dia) {
  if (dia === null || dia === undefined) return ids;
  return ids.filter((id) => {
    const a = ACTIVITIES.find((x) => x.id === id);
    return a && a.diaFim <= dia;
  });
}

function mediaInquerito(progress, dims) {
  const balancos = progress?.balancos || {};
  const keys = SURVEY_QUESTIONS.filter((q) => dims.includes(q.dim)).map((q) => q.key);
  const valores = [];
  Object.values(balancos).forEach((b) => {
    keys.forEach((k) => {
      if (b && b[k]) valores.push(Number(b[k]));
    });
  });
  if (!valores.length) return null;
  return Math.round((valores.reduce((s, v) => s + v, 0) / valores.length) * 10) / 10;
}

function ultimoInquerito(progress, dims) {
  const ordem = ["dia90", "dia60", "dia30", "dia1"];
  const balancos = progress?.balancos || {};
  const keys = SURVEY_QUESTIONS.filter((q) => dims.includes(q.dim)).map((q) => q.key);
  for (const m of ordem) {
    const b = balancos[m];
    if (!b) continue;
    const vals = keys.map((k) => Number(b[k])).filter(Boolean);
    if (vals.length) return Math.round((vals.reduce((s, v) => s + v, 0) / vals.length) * 10) / 10;
  }
  return null;
}

// estado: "ok" | "atencao" | "critico" | "sem_dados"
function semaforoPct(valor, meta = 100) {
  if (valor === null) return "sem_dados";
  if (valor >= meta) return "ok";
  if (valor >= meta * 0.7) return "atencao";
  return "critico";
}

function semaforoEscala(valor, meta = 4) {
  if (valor === null) return "sem_dados";
  if (valor >= meta) return "ok";
  if (valor >= meta - 1) return "atencao";
  return "critico";
}

export function computeIndicators(progress, dia) {
  const todas = ACTIVITIES.map((a) => a.id);
  const devidas = idsDevidas(todas, dia);

  const acessos = pctConcluidas(progress, INDICATOR_GROUPS.acessos);
  const conclusaoTotal = pctConcluidas(progress, todas);
  const conclusaoDevidas = devidas.length ? pctConcluidas(progress, devidas) : null;
  const autonomia = pctConcluidas(progress, idsDevidas(INDICATOR_GROUPS.autonomiaDigital, dia));
  const preEntrada = pctConcluidas(progress, INDICATOR_GROUPS.preEntrada);
  const autoeficacia = ultimoInquerito(progress, ["autoeficacia"]);
  const pedagogica = pctConcluidas(progress, idsDevidas(INDICATOR_GROUPS.competenciaPedagogica, dia));
  const passaporteValidadas = PASSAPORTE_DIGITAL.filter((c) => progress?.passaporte?.[c.id]?.estado === "validada").length;
  const clareza = ultimoInquerito(progress, ["clareza"]);
  const pertenca = mediaInquerito(progress, ["pertenca"]);
  const satisfacao = mediaInquerito(progress, ["satisfacao"]);

  const dificuldades = progress?.dificuldades || [];
  const abertas = dificuldades.filter((d) => d.estado !== "resolvida").length;
  const resolvidas = dificuldades.length - abertas;
  const pctResolvidas = dificuldades.length ? Math.round((resolvidas / dificuldades.length) * 100) : null;
  const retencao = dia !== null && dia !== undefined && dia >= 90 ? 100 : null;

  return [
    {
      id: "preentrada",
      nome: "Pré-entrada e conformidade",
      objetivos: "O1, O4",
      formula: "Tarefas de pré-entrada e de conformidade concluídas ÷ previstas × 100",
      fonte: "Checklist P1–P4 (contrato, kit, acessos, perfil) e D5 (declaração das políticas)",
      momento: "Dia 1",
      meta: "100% no fim do dia 1",
      valor: preEntrada === null ? "—" : `${preEntrada}%`,
      estado: semaforoPct(preEntrada)
    },
    {
      id: "acessos",
      nome: "Acessos operacionais",
      objetivos: "O4",
      formula: "Acessos funcionais ÷ acessos essenciais × 100",
      fonte: "Teste técnico (P3, D1)",
      momento: "Dia 1",
      meta: "100%",
      valor: acessos === null ? "—" : `${acessos}%`,
      estado: semaforoPct(acessos)
    },
    {
      id: "conclusao",
      nome: "Conclusão do percurso",
      objetivos: "O6",
      formula: "Atividades concluídas ÷ previstas × 100",
      fonte: "Checklist de acompanhamento",
      momento: "Dias 30, 60, 90",
      meta: "100% no dia 90",
      valor: conclusaoTotal === null ? "—" : `${conclusaoTotal}%`,
      detalhe: conclusaoDevidas === null ? null : `${conclusaoDevidas}% das atividades já devidas`,
      estado: semaforoPct(conclusaoDevidas)
    },
    {
      id: "autonomia",
      nome: "Autonomia digital",
      objetivos: "O4",
      formula: "Tarefas digitais sem apoio ÷ previstas × 100",
      fonte: "Portal do docente (S2) e inquérito (autoeficácia)",
      momento: "Dias 7, 30, 90",
      meta: "100% antes da 1.ª aula",
      valor: autonomia === null ? "—" : `${autonomia}%`,
      detalhe: autoeficacia === null ? null : `Autoeficácia no inquérito: ${autoeficacia.toFixed(1)}/5`,
      estado: semaforoPct(autonomia)
    },
    {
      id: "clareza",
      nome: "Clareza de papel",
      objetivos: "O1, O2",
      formula: "Autoavaliação de clareza (escala 1–5)",
      fonte: "Inquérito de balanço",
      momento: "Dias 1, 30",
      meta: "≥ 4",
      valor: clareza === null ? "—" : clareza.toFixed(1),
      estado: semaforoEscala(clareza)
    },
    {
      id: "pertenca",
      nome: "Pertença e cultura",
      objetivos: "O3, O7",
      formula: "Média dos itens de integração e conhecimento institucional (1–5)",
      fonte: "Inquérito de balanço",
      momento: "Dias 30 e 90",
      meta: "≥ 4",
      valor: pertenca === null ? "—" : pertenca.toFixed(1),
      estado: semaforoEscala(pertenca)
    },
    {
      id: "pedagogica",
      nome: "Competência pedagógica",
      objetivos: "O5",
      formula: "Competências validadas ÷ previstas × 100",
      fonte: "Grelha e Passaporte Digital (S3, M2, C2, C6)",
      momento: "Dias 30, 60, 90",
      meta: "100% no dia 90",
      valor: pedagogica === null ? "—" : `${pedagogica}%`,
      detalhe: `Passaporte Digital: ${passaporteValidadas} de ${PASSAPORTE_DIGITAL.length} competências validadas`,
      estado: semaforoPct(pedagogica)
    },
    {
      id: "satisfacao",
      nome: "Satisfação com o onboarding",
      objetivos: "O6",
      formula: "Média das respostas (1–5)",
      fonte: "Inquérito e comentário aberto",
      momento: "Dias 1, 30, 60, 90",
      meta: "≥ 4",
      valor: satisfacao === null ? "—" : satisfacao.toFixed(1),
      estado: semaforoEscala(satisfacao)
    },
    {
      id: "dificuldades",
      nome: "Dificuldades e resposta",
      objetivos: "O6",
      formula: "Dificuldades resolvidas ÷ dificuldades identificadas × 100",
      fonte: "Registo de acompanhamento",
      momento: "Dias 30, 60, 90",
      meta: "≥ 90%",
      valor: pctResolvidas === null ? "—" : `${pctResolvidas}%`,
      detalhe: dificuldades.length ? `${abertas} aberta${abertas === 1 ? "" : "s"} · ${resolvidas} resolvida${resolvidas === 1 ? "" : "s"}` : null,
      estado: semaforoPct(pctResolvidas, 90)
    },
    {
      id: "retencao",
      nome: "Retenção do docente",
      objetivos: "O3, O6",
      formula: "Docentes que permanecem em funções ÷ docentes integrados × 100",
      fonte: "Registos de RH",
      momento: "Dia 90",
      meta: "≥ 90%",
      valor: retencao === null ? "—" : `${retencao}%`,
      detalhe: "Calculado por coorte nos registos de RH; no protótipo há um só docente. Quem sai antes do dia 90 tem entrevista de saída com o RH.",
      estado: semaforoPct(retencao, 90)
    }
  ];
}

export const SEMAFORO = {
  ok: { label: "Na meta", cls: "bg-teal-100 text-teal-800", dot: "bg-teal-500" },
  atencao: { label: "Atenção", cls: "bg-amber-100 text-amber-800", dot: "bg-amber-500" },
  critico: { label: "Abaixo da meta", cls: "bg-red-100 text-red-800", dot: "bg-red-500" },
  sem_dados: { label: "Sem dados", cls: "bg-slate-100 text-slate-500", dot: "bg-slate-300" }
};
