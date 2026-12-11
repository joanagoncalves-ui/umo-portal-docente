import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Flag,
  MapPin,
  Target,
  Users
} from "lucide-react";
import {
  PHASES,
  ROLES,
  OBJECTIVES,
  STATUSES,
  getPhaseForDay,
  isOverdue
} from "../data/docente90";

// O que acompanha o docente ao longo das fases (secções 4 a 7 do plano escrito)
const TRILHOS = [
  {
    id: "mentoria",
    label: "Mentoria",
    porFase: { 1: "Mentor atribuído", 2: "Reunião inicial", 3: "Aula experimental", 4: "Semanal", 5: "Quinzenal → a pedido" }
  },
  {
    id: "balanco",
    label: "Inquérito de balanço",
    porFase: { 1: "—", 2: "Dia 1", 3: "—", 4: "Dia 30", 5: "Dias 60 e 90" }
  },
  {
    id: "registo",
    label: "Registo",
    porFase: { 1: "Docente confirma", 2: "Docente confirma", 3: "Atividade + evidência", 4: "+ Passaporte Digital", 5: "Validação final" }
  }
];

const roleLabel = (ids = []) => ids.map((r) => ROLES[r] || r).join(" / ");

function estadoFase(fase, lista, estadoDe, faseAtual) {
  if (lista.length && lista.every((a) => estadoDe(a.id) === "concluido")) return "concluida";
  if (fase.id === faseAtual) return "atual";
  if (fase.id < faseAtual) return "passada";
  return "futura";
}

const NODE_STYLE = {
  concluida: "bg-teal-500 border-teal-500 text-white",
  atual: "bg-blue-700 border-blue-700 text-white ring-4 ring-blue-200",
  passada: "bg-amber-400 border-amber-400 text-white",
  futura: "bg-white border-slate-300 text-slate-500"
};

const ESTADO_LABEL = {
  concluida: "Concluída",
  atual: "Fase atual",
  passada: "Com pendências",
  futura: "Por iniciar"
};

export default function MapaPercurso({ activities, progress, dia, onOpenActivity, onOpenFase, faseSelecionada, onSelectFase }) {
  const faseAtual = getPhaseForDay(dia).id;
  const [selLocal, setSelLocal] = useState(faseAtual);
  const selId = faseSelecionada ?? selLocal;
  const setSelId = (id) => (onSelectFase ? onSelectFase(id) : setSelLocal(id));
  const estadoDe = (id) => progress.atividades?.[id]?.estado || "por_fazer";

  const fases = PHASES.map((f) => {
    const lista = activities.filter((a) => a.fase === f.id);
    const feitas = lista.filter((a) => estadoDe(a.id) === "concluido").length;
    return { ...f, lista, feitas, estado: estadoFase(f, lista, estadoDe, faseAtual) };
  });
  const sel = fases.find((f) => f.id === selId) || fases[0];

  const objetivos = [...new Set(sel.lista.flatMap((a) => a.objetivos || []))].sort();
  const responsaveis = [...new Set(sel.lista.flatMap((a) => a.responsaveis || []))];

  const mover = (delta) => {
    const next = Math.min(PHASES.length, Math.max(1, sel.id + delta));
    setSelId(next);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      mover(1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      mover(-1);
    }
  };

  return (
    <div id="mapa-percurso" className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 scroll-mt-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-600">Mapa do percurso</span>
          <h2 className="text-lg font-bold text-slate-900">Os 90 dias num só olhar</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Clica numa fase para ver o que acontece, quem é responsável e o que marca a passagem para a fase seguinte.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 text-[11px] text-slate-600">
          <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-teal-500" /> Concluída</span>
          <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-blue-700" /> Fase atual</span>
          <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> Com pendências</span>
          <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full border border-slate-300 bg-white" /> Por iniciar</span>
        </div>
      </div>

      {/* Linha das 5 fases */}
      <div className="relative mt-6">
        <div className="hidden md:block absolute left-[10%] right-[10%] top-6 h-1 bg-slate-200 rounded-full" aria-hidden="true" />
        <div
          className="hidden md:block absolute left-[10%] top-6 h-1 bg-teal-500 rounded-full transition-all duration-500"
          style={{ width: `${((Math.min(faseAtual, 5) - 1) / 4) * 80}%` }}
          aria-hidden="true"
        />
        <div role="tablist" aria-label="Fases do DOCENTE 90" onKeyDown={onKeyDown} className="relative grid grid-cols-1 md:grid-cols-5 gap-3 md:gap-2">
          {fases.map((f) => {
            const ativa = f.id === sel.id;
            const pct = f.lista.length ? Math.round((f.feitas / f.lista.length) * 100) : 0;
            return (
              <button
                key={f.id}
                role="tab"
                id={`fase-tab-${f.id}`}
                aria-selected={ativa}
                aria-controls="fase-painel"
                tabIndex={ativa ? 0 : -1}
                onClick={() => setSelId(f.id)}
                className={`group flex md:flex-col items-center md:text-center gap-3 md:gap-2 p-2 rounded-xl text-left transition ${
                  ativa ? "bg-blue-50" : "hover:bg-slate-50"
                }`}
              >
                <span
                  className={`relative w-12 h-12 shrink-0 rounded-full border-2 flex items-center justify-center font-extrabold text-base transition ${NODE_STYLE[f.estado]} ${
                    ativa ? "scale-110" : "group-hover:scale-105"
                  }`}
                >
                  {f.estado === "concluida" ? <CheckCircle2 className="w-6 h-6" /> : f.id}
                  {f.id === faseAtual && progress.dataEntrada && (
                    <span className="absolute -top-5 md:-top-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-bold text-blue-800 flex items-center gap-0.5">
                      <MapPin className="w-3 h-3" /> Estás aqui
                    </span>
                  )}
                </span>
                <span className="min-w-0 flex-1 md:flex-none w-full">
                  <span className={`block text-sm font-bold ${ativa ? "text-blue-900" : "text-slate-900"}`}>{f.verbo}</span>
                  <span className="block text-[11px] text-slate-500">{f.nome} · {f.periodo}</span>
                  <span className="mt-1.5 block h-1.5 bg-slate-100 rounded-full overflow-hidden md:mx-auto md:w-24">
                    <span className="block h-full bg-teal-500 rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
                  </span>
                  <span className="block text-[10px] text-slate-500 mt-0.5">
                    {f.feitas}/{f.lista.length} · {ESTADO_LABEL[f.estado]}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* O que acompanha o docente ao longo das fases */}
      <div className="hidden md:block mt-4 border-t border-slate-100 pt-3 space-y-1.5">
        {TRILHOS.map((t) => (
          <div key={t.id} className="grid grid-cols-[8.5rem_repeat(5,minmax(0,1fr))] gap-2 items-center">
            <span className="text-[11px] font-semibold text-slate-600">{t.label}</span>
            {PHASES.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelId(p.id)}
                className={`text-[11px] text-center rounded-md px-1.5 py-1 transition ${
                  t.porFase[p.id] === "—"
                    ? "text-slate-300"
                    : p.id === sel.id
                    ? "bg-blue-100 text-blue-900 font-semibold"
                    : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                }`}
              >
                {t.porFase[p.id]}
              </button>
            ))}
          </div>
        ))}
      </div>

      {/* Detalhe da fase selecionada */}
      <div
        id="fase-painel"
        role="tabpanel"
        aria-labelledby={`fase-tab-${sel.id}`}
        className="mt-5 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50/70 to-white p-5"
      >
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="lg:w-2/5 space-y-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                Fase {sel.id} · {sel.periodo} · {ESTADO_LABEL[sel.estado]}
              </span>
              <h3 className="text-xl font-bold text-slate-900">
                {sel.nome} — {sel.verbo}
              </h3>
              <p className="text-sm text-slate-600 mt-1">{sel.proposito}</p>
            </div>

            <div className="flex items-start gap-2 bg-white border border-teal-200 rounded-xl p-3">
              <Flag className="w-4 h-4 text-teal-600 mt-0.5 shrink-0" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700">Marco de passagem</p>
                <p className="text-sm text-slate-800">{sel.marco}</p>
              </div>
            </div>

            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                <Target className="w-3.5 h-3.5" /> Objetivos trabalhados
              </p>
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                {objetivos.map((o) => (
                  <span
                    key={o}
                    title={`${OBJECTIVES[o]?.label} (${OBJECTIVES[o]?.c})`}
                    className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-700 cursor-help"
                  >
                    {o} · {OBJECTIVES[o]?.c}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                <Users className="w-3.5 h-3.5" /> Quem está envolvido
              </p>
              <p className="text-xs text-slate-700 mt-1">{roleLabel(responsaveis)}</p>
            </div>

            <div className="md:hidden space-y-1">
              {TRILHOS.map((t) => (
                <p key={t.id} className="text-xs text-slate-600">
                  <span className="font-semibold">{t.label}:</span> {t.porFase[sel.id]}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:w-3/5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
              Atividades da fase ({sel.feitas}/{sel.lista.length} concluídas)
            </p>
            <ul className="space-y-2">
              {sel.lista.map((a) => {
                const estado = estadoDe(a.id);
                const late = isOverdue(a, estado, dia);
                return (
                  <li key={a.id}>
                    <button
                      onClick={() => onOpenActivity(a.id)}
                      className="w-full bg-white border border-slate-200 hover:border-blue-400 hover:shadow-sm rounded-xl px-3 py-2.5 flex items-center justify-between gap-3 text-left transition group"
                    >
                      <span className="flex items-start gap-2.5 min-w-0">
                        {estado === "concluido" ? (
                          <CheckCircle2 className="w-4 h-4 text-teal-600 mt-0.5 shrink-0" />
                        ) : (
                          <Circle className={`w-4 h-4 mt-0.5 shrink-0 ${estado === "em_curso" ? "text-amber-500" : "text-slate-300"}`} />
                        )}
                        <span className="min-w-0">
                          <span className="flex flex-wrap items-center gap-1.5">
                            <span className="text-[11px] font-bold text-blue-800 bg-blue-50 px-1.5 py-0.5 rounded">{a.id}</span>
                            <span className="text-sm font-semibold text-slate-900 group-hover:text-blue-800">{a.titulo}</span>
                          </span>
                          <span className="block text-[11px] text-slate-500 mt-0.5">
                            {a.quando} · {roleLabel(a.responsaveis)}
                          </span>
                        </span>
                      </span>
                      <span className="flex items-center gap-1.5 shrink-0">
                        {late && (
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-red-100 text-red-800">Em atraso</span>
                        )}
                        <span className={`hidden sm:inline text-[10px] font-semibold px-2 py-0.5 rounded-full ${STATUSES[estado].cls}`}>
                          {STATUSES[estado].label}
                        </span>
                        <ChevronRight className="w-4 h-4 text-slate-400" />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            <button
              onClick={() => mover(-1)}
              disabled={sel.id === 1}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronLeft className="w-3.5 h-3.5" /> Fase anterior
            </button>
            <button
              onClick={() => mover(1)}
              disabled={sel.id === PHASES.length}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            >
              Fase seguinte <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <button
            onClick={() => onOpenFase(sel.id)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl umo-cta text-white text-xs font-semibold"
          >
            Abrir a fase no Meu Percurso <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
