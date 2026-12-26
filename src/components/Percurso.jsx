import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Clock,
  ChevronRight,
  AlertCircle,
  Target,
  User,
  Package,
  ClipboardCheck,
  Plus,
  Square,
  CheckSquare,
  Flag,
  RotateCcw,
  X
} from "lucide-react";
import {
  PHASES,
  ROLES,
  OBJECTIVES,
  STATUSES,
  getPhaseForDay,
  isOverdue,
  isConfirmacao,
  estadoFromChecklist,
  toISODate,
  formatDatePT,
  dateForDay
} from "../data/docente90";

const roleLabel = (ids = []) => ids.map((r) => ROLES[r] || r).join(" / ");

// ---------------------------------------------------------------------------
// Barra "Dia X de 90" — usada no Início e no topo do Percurso
// ---------------------------------------------------------------------------
export function JourneyBar({ dia, dataEntrada, onSetDataEntrada, compact = false }) {
  const fase = getPhaseForDay(dia);
  const pct = dia === null ? 0 : Math.max(0, Math.min(100, Math.round((Math.min(dia, 90) / 90) * 100)));

  let titulo;
  if (dia === null) titulo = "Define a tua data de entrada";
  else if (dia <= 0) titulo = `Faltam ${1 - dia} dia${1 - dia === 1 ? "" : "s"} para a entrada`;
  else if (dia > 90) titulo = "Percurso de 90 dias concluído";
  else titulo = `Dia ${dia} de 90`;

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
            DOCENTE 90 · Fase {fase.id} — {fase.verbo}
          </span>
          <h3 className="text-xl font-bold text-slate-900">{titulo}</h3>
          <p className="text-xs text-slate-500">
            {fase.nome} ({fase.periodo})
          </p>
        </div>
        {!compact && (
          <label className="text-xs text-slate-600 flex items-center gap-2">
            Data de entrada
            <input
              type="date"
              value={dataEntrada || ""}
              onChange={(e) => onSetDataEntrada(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs"
            />
          </label>
        )}
      </div>

      {/* Linha temporal das 5 fases */}
      <div className="mt-4 grid grid-cols-5 gap-1.5" aria-hidden="true">
        {PHASES.map((p) => (
          <div key={p.id}>
            <div
              className={`h-2 rounded-full ${
                p.id < fase.id ? "bg-teal-500" : p.id === fase.id ? "bg-blue-700" : "bg-slate-200"
              }`}
            />
            <p
              className={`mt-1.5 text-[10px] sm:text-[11px] leading-tight ${
                p.id === fase.id ? "font-bold text-blue-900" : "text-slate-500"
              }`}
            >
              {p.verbo}
            </p>
          </div>
        ))}
      </div>
      <p className="sr-only">Progresso temporal: {pct}% dos 90 dias.</p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Próximas tarefas (Início)
// ---------------------------------------------------------------------------
export function NextActivities({ activities, progress, dia, onOpen, limit = 3 }) {
  const pending = activities
    .filter((a) => (progress.atividades?.[a.id]?.estado || "por_fazer") !== "concluido")
    .slice(0, limit);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-100">
      <span className="text-xs font-bold uppercase tracking-wider text-blue-700">Próximas tarefas</span>
      {pending.length === 0 ? (
        <p className="text-xs text-slate-500 mt-2">Todas as atividades estão concluídas.</p>
      ) : (
        <ul className="mt-3 space-y-2.5">
          {pending.map((a) => {
            const estado = progress.atividades?.[a.id]?.estado || "por_fazer";
            const late = isOverdue(a, estado, dia);
            return (
              <li key={a.id}>
                <button onClick={() => onOpen(a.id)} className="w-full text-left group">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-blue-800 bg-blue-50 px-1.5 py-0.5 rounded">{a.id}</span>
                    <span className="text-sm font-semibold text-slate-900 group-hover:text-blue-800">
                      {a.titulo}
                    </span>
                  </div>
                  <p className={`text-xs mt-0.5 ${late ? "text-red-700 font-semibold" : "text-slate-500"}`}>
                    {late ? (isConfirmacao(a) ? "Por confirmar · " : "Em atraso · ") : ""}
                    {a.quando} · {roleLabel(a.responsaveis)}
                  </p>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Registo de dificuldades (mentoria) — alimenta o indicador "Dificuldades e resposta"
// ---------------------------------------------------------------------------
function DificuldadesPanel({ dificuldades = [], onAdd, onToggle }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ texto: "", acao: "", responsavel: "MENTOR", prazo: "" });

  const submit = (e) => {
    e.preventDefault();
    if (!form.texto.trim()) return;
    onAdd({
      id: `dif-${Date.now()}`,
      ...form,
      estado: "aberta",
      criadaEm: toISODate(new Date())
    });
    setForm({ texto: "", acao: "", responsavel: "MENTOR", prazo: "" });
    setOpen(false);
  };

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-slate-900 text-sm">Registo de dificuldades</h3>
          <p className="text-xs text-slate-500">Regista o que te está a custar. Cada dificuldade fica com ação, responsável e prazo, e é acompanhada nas sessões de mentoria.</p>
        </div>
        <button
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold"
        >
          <Plus className="w-3.5 h-3.5" /> Registar
        </button>
      </div>

      {open && (
        <form onSubmit={submit} className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <input
            required
            placeholder="Dificuldade (ex.: configurar grelha de avaliação)"
            value={form.texto}
            onChange={(e) => setForm({ ...form, texto: e.target.value })}
            className="sm:col-span-2 px-3 py-2 rounded-lg border border-slate-300 text-sm"
          />
          <input
            placeholder="Ação acordada"
            value={form.acao}
            onChange={(e) => setForm({ ...form, acao: e.target.value })}
            className="sm:col-span-2 px-3 py-2 rounded-lg border border-slate-300 text-sm"
          />
          <select
            aria-label="Responsável pela ação"
            value={form.responsavel}
            onChange={(e) => setForm({ ...form, responsavel: e.target.value })}
            className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
          >
            {Object.entries(ROLES).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
          <input
            type="date"
            value={form.prazo}
            onChange={(e) => setForm({ ...form, prazo: e.target.value })}
            className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
            aria-label="Prazo"
          />
          <button type="submit" className="sm:col-span-2 px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold">
            Guardar dificuldade
          </button>
        </form>
      )}

      {dificuldades.length > 0 && (
        <ul className="mt-4 divide-y divide-slate-100">
          {dificuldades.map((d) => (
            <li key={d.id} className="py-2.5 flex items-start justify-between gap-3">
              <div>
                <p className={`text-sm font-medium ${d.estado === "resolvida" ? "text-slate-400 line-through" : "text-slate-900"}`}>
                  {d.texto}
                </p>
                <p className="text-xs text-slate-500">
                  {d.acao ? `${d.acao} · ` : ""}
                  {ROLES[d.responsavel] || d.responsavel}
                  {d.prazo ? ` · prazo ${formatDatePT(d.prazo)}` : ""}
                </p>
              </div>
              <button
                onClick={() => onToggle(d.id)}
                className={`shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                  d.estado === "resolvida" ? "bg-teal-100 text-teal-800" : "bg-amber-100 text-amber-800"
                }`}
                title="Alternar estado"
              >
                {d.estado === "resolvida" ? "Resolvida" : "Aberta"}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Checklist de confirmação (fases 1 e 2): a instituição assegura, o docente confirma
// ---------------------------------------------------------------------------
function ChecklistConfirmacao({ activity, registo, onSave, onAddDificuldade, onRemoveDificuldade }) {
  const itens = registo?.itens || {};
  const reportados = registo?.reportados || {};

  const guardar = (novosItens, novosReportados = reportados) => {
    const estado = estadoFromChecklist(activity, novosItens);
    onSave(activity.id, {
      ...(registo || {}),
      estado,
      data: estado === "concluido" ? registo?.data || toISODate(new Date()) : "",
      evidencia: estado === "concluido" ? "Confirmado pelo docente" : "",
      itens: novosItens,
      reportados: novosReportados
    });
  };

  const reportar = (i, item) => {
    onAddDificuldade?.({
      id: `dif-${Date.now()}`,
      texto: `Em falta (${activity.id}): ${item}`,
      acao: "",
      responsavel: activity.responsaveis[0],
      prazo: "",
      estado: "aberta",
      criadaEm: toISODate(new Date())
    });
    guardar(itens, { ...reportados, [i]: true });
  };

  // Anular um "Em falta" carregado por engano: volta a aparecer o botão e a pendência aberta é retirada
  const anularReporte = (i, item) => {
    onRemoveDificuldade?.(`Em falta (${activity.id}): ${item}`);
    const { [i]: _removido, ...resto } = reportados;
    guardar(itens, resto);
  };

  return (
    <ul className="space-y-1.5">
      {activity.checklist.map((item, i) => {
        const ok = Boolean(itens[i]);
        return (
          <li key={i} className="flex items-center justify-between gap-3">
            <button
              type="button"
              role="checkbox"
              aria-checked={ok}
              onClick={() => guardar({ ...itens, [i]: !ok })}
              className="flex items-start gap-2.5 text-left group"
            >
              {ok ? (
                <CheckSquare className="w-5 h-5 text-teal-600 shrink-0" />
              ) : (
                <Square className="w-5 h-5 text-slate-300 group-hover:text-blue-500 shrink-0" />
              )}
              <span className={`text-sm ${ok ? "text-slate-500" : "text-slate-800"}`}>{item}</span>
            </button>
            {!ok &&
              (reportados[i] ? (
                <button
                  type="button"
                  onClick={() => anularReporte(i, item)}
                  className="shrink-0 inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 hover:text-slate-600 group/rep"
                  title="Anular o aviso e voltar a mostrar Em falta"
                >
                  <span className="group-hover/rep:hidden">Reportado</span>
                  <span className="hidden group-hover/rep:inline">Anular aviso</span>
                  <X className="w-3 h-3" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => reportar(i, item)}
                  className="shrink-0 inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-red-700"
                  title={`Avisar ${roleLabel(activity.responsaveis)} de que isto está em falta`}
                >
                  <Flag className="w-3 h-3" /> Em falta
                </button>
              ))}
          </li>
        );
      })}
    </ul>
  );
}

// ---------------------------------------------------------------------------
// Vista de detalhe de uma atividade
// ---------------------------------------------------------------------------
function ActivityDetail({ activity, registo, dataEntrada, dia, onBack, onSave, onAddDificuldade, onRemoveDificuldade }) {
  if (isConfirmacao(activity)) {
    return (
      <ConfirmDetail
        activity={activity}
        registo={registo}
        dataEntrada={dataEntrada}
        onBack={onBack}
        onSave={onSave}
        onAddDificuldade={onAddDificuldade}
        onRemoveDificuldade={onRemoveDificuldade}
      />
    );
  }
  return <TaskDetail activity={activity} registo={registo} dataEntrada={dataEntrada} dia={dia} onBack={onBack} onSave={onSave} />;
}

function ConfirmDetail({ activity, registo, dataEntrada, onBack, onSave, onAddDificuldade, onRemoveDificuldade }) {
  const prazo = dateForDay(dataEntrada, activity.diaFim);
  return (
    <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-md border border-slate-200">
      <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-slate-100">
        <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-900 font-bold text-xs">{activity.id}</span>
        <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-700 font-semibold text-xs">
          Fase {activity.fase} · {PHASES.find((p) => p.id === activity.fase)?.verbo} · checklist
        </span>
      </div>
      <h2 className="text-2xl font-bold text-slate-900 mt-5">{activity.titulo}</h2>
      {activity.descricao && <p className="text-sm text-slate-600 mt-2 leading-relaxed">{activity.descricao}</p>}
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="flex gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
          <Clock className="w-4 h-4 text-teal-700 mt-0.5 shrink-0" />
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Quando</p>
            <p className="text-sm text-slate-800">{activity.quando}{prazo ? ` · até ${formatDatePT(prazo)}` : ""}</p>
          </div>
        </div>
        <div className="flex gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
          <User className="w-4 h-4 text-teal-700 mt-0.5 shrink-0" />
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Quem trata disto</p>
            <p className="text-sm text-slate-800">{roleLabel(activity.responsaveis)}</p>
          </div>
        </div>
      </div>
      <div className="mt-6 p-5 rounded-2xl border border-blue-100 bg-blue-50/40">
        <h3 className="font-bold text-slate-900 text-sm">Confirma o que recebeste e o que fizeste</h3>
        <p className="text-xs text-slate-500 mb-3">
          Nesta etapa a UMO prepara quase tudo. As tarefas que são tuas: assinar o contrato e entregar a documentação (P1), responder ao questionário de perfil (P4) e, no dia 1, assinar a declaração das políticas (D5). Marca o que já recebeste ou fizeste. Se faltar alguma coisa, carrega em "Em falta" para avisar quem é responsável.
        </p>
        <ChecklistConfirmacao activity={activity} registo={registo} onSave={onSave} onAddDificuldade={onAddDificuldade}
        onRemoveDificuldade={onRemoveDificuldade} />
      </div>
      <div className="mt-6 pt-5 border-t border-slate-100">
        <button
          onClick={onBack}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm transition"
        >
          <ArrowLeft className="w-4 h-4" /> Voltar
        </button>
      </div>
    </div>
  );
}

function TaskDetail({ activity, registo, dataEntrada, dia, onBack, onSave }) {
  const [estado, setEstado] = useState(registo?.estado || "por_fazer");
  const [data, setData] = useState(registo?.data || "");
  const [evidencia, setEvidencia] = useState(registo?.evidencia || "");
  const late = isOverdue(activity, registo?.estado || "por_fazer", dia);
  const prazo = dateForDay(dataEntrada, activity.diaFim);

  const rows = [
    { icon: Clock, label: "Quando", value: `${activity.quando}${prazo ? ` · até ${formatDatePT(prazo)}` : ""}` },
    { icon: User, label: "Responsável", value: roleLabel(activity.responsaveis) },
    {
      icon: Target,
      label: "Para quê",
      value:
        activity.objetivos.length >= Object.keys(OBJECTIVES).length ? (
          "Fazer o balanço de todos os objetivos do percurso."
        ) : (
          <ul className="list-disc pl-4 space-y-0.5">
            {activity.objetivos.map((o) => (
              <li key={o}>{OBJECTIVES[o]?.label || o}</li>
            ))}
          </ul>
        )
    },
    { icon: Package, label: "Recursos", value: activity.recursos },
    { icon: ClipboardCheck, label: "Verificação", value: activity.verificacao }
  ];

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-md border border-slate-200">
      <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-slate-100">
        <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-900 font-bold text-xs">{activity.id}</span>
        <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-700 font-semibold text-xs">
          Fase {activity.fase} · {PHASES.find((p) => p.id === activity.fase)?.verbo}
        </span>
        {late && (
          <span className="px-2.5 py-1 rounded-full bg-red-100 text-red-800 font-semibold text-xs inline-flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" /> Em atraso
          </span>
        )}
      </div>

      <h2 className="text-2xl font-bold text-slate-900 mt-5">{activity.titulo}</h2>
      {activity.descricao && <p className="text-sm text-slate-600 mt-2 leading-relaxed">{activity.descricao}</p>}

      <dl className="mt-6 grid grid-cols-1 gap-3">
        {rows.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
            <Icon className="w-4 h-4 text-teal-700 mt-0.5 shrink-0" />
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{label}</dt>
              <dd className="text-sm text-slate-800">{value}</dd>
            </div>
          </div>
        ))}
      </dl>

      {/* Registo na checklist */}
      <div className="mt-6 p-5 rounded-2xl border border-blue-100 bg-blue-50/40">
        <h3 className="font-bold text-slate-900 text-sm">Registo na checklist</h3>
        <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Estado">
          {Object.entries(STATUSES).map(([k, s]) => (
            <button
              key={k}
              type="button"
              role="radio"
              aria-checked={estado === k}
              onClick={() => {
                setEstado(k);
                if (k === "concluido" && !data) setData(toISODate(new Date()));
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                estado === k ? "bg-blue-700 border-blue-700 text-white" : "bg-white border-slate-300 text-slate-700 hover:border-blue-500"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <label className="text-xs text-slate-600">
            Data de conclusão
            <input
              type="date"
              value={data}
              onChange={(e) => setData(e.target.value)}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </label>
          <label className="text-xs text-slate-600 sm:col-span-2">
            Evidência
            <input
              placeholder={activity.verificacao}
              value={evidencia}
              onChange={(e) => setEvidencia(e.target.value)}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </label>
        </div>
      </div>

      <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm transition"
        >
          <ArrowLeft className="w-4 h-4" /> Voltar
        </button>
        <button
          onClick={() => onSave(activity.id, { estado, data: estado === "concluido" ? data : data, evidencia })}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm text-white shadow bg-blue-700 hover:bg-blue-800 transition"
        >
          <CheckCircle2 className="w-4 h-4" /> Guardar registo
        </button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Separador "O Meu Percurso"
// ---------------------------------------------------------------------------
export default function Percurso({
  activities,
  progress,
  dia,
  selectedId,
  onSelect,
  onSaveActivity,
  onSetDataEntrada,
  onAddDificuldade,
  onRemoveDificuldade,
  onToggleDificuldade,
  onResetProgress,
  mentor,
  initialFase = null
}) {
  const [filtroResp, setFiltroResp] = useState("todos");
  const [faseAberta, setFaseAberta] = useState(initialFase);

  // Vindo do mapa do percurso (Início): abrir e mostrar a fase escolhida
  useEffect(() => {
    if (!initialFase) return;
    setFaseAberta(initialFase);
    const t = setTimeout(() => {
      document.getElementById(`percurso-fase-${initialFase}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 150);
    return () => clearTimeout(t);
  }, [initialFase]);

  const selected = activities.find((a) => a.id === selectedId);
  if (selected) {
    return (
      <ActivityDetail
        key={selected.id}
        activity={selected}
        registo={progress.atividades?.[selected.id]}
        dataEntrada={progress.dataEntrada}
        dia={dia}
        onBack={() => onSelect(null)}
        onAddDificuldade={onAddDificuldade}
        onRemoveDificuldade={onRemoveDificuldade}
        onSave={(id, reg) => {
          onSaveActivity(id, reg);
          if (!isConfirmacao(selected)) onSelect(null);
        }}
      />
    );
  }

  const faseAtual = getPhaseForDay(dia).id;
  const estadoDe = (id) => progress.atividades?.[id]?.estado || "por_fazer";
  const concluidas = activities.filter((a) => estadoDe(a.id) === "concluido").length;
  const pct = activities.length ? Math.round((concluidas / activities.length) * 100) : 0;
  const atrasadas = activities.filter((a) => isOverdue(a, estadoDe(a.id), dia)).length;

  const filtradas = activities.filter((a) => filtroResp === "todos" || a.responsaveis.includes(filtroResp));

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">O Meu Percurso DOCENTE 90</h2>
          <p className="text-sm text-slate-500 mt-1">
            26 atividades em 5 fases, da pré-entrada ao dia 90. Nas fases 1 e 2 a UMO prepara quase tudo: tu assinas o contrato, respondes ao questionário de perfil e confirmas, numa checklist, o que recebeste. A partir da fase 3 registas as tuas atividades.
          </p>
        </div>
        <div className="text-right shrink-0">
          <span className="text-2xl font-extrabold text-blue-800">{pct}%</span>
          <p className="text-xs text-slate-500">
            {concluidas}/{activities.length} concluídas
          </p>
          {atrasadas > 0 && <p className="text-xs font-semibold text-red-700">{atrasadas} em atraso</p>}
        </div>
      </div>

      <JourneyBar dia={dia} dataEntrada={progress.dataEntrada} onSetDataEntrada={onSetDataEntrada} />

      {/* Mentor */}
      <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-800 text-white font-bold flex items-center justify-center shrink-0">
            {mentor.iniciais}
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">O teu mentor</span>
            <h3 className="font-bold text-slate-900">{mentor.nome}</h3>
            <p className="text-xs text-slate-600">
              Acompanha a tua integração até ao dia 90: semanal no 1.º mês, quinzenal no 2.º mês e a pedido no 3.º mês.
            </p>
          </div>
        </div>
        <a
          href={`mailto:${mentor.email}`}
          className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-blue-800 font-semibold text-xs shrink-0 transition"
        >
          Contactar mentor
        </a>
      </div>

      <DificuldadesPanel
        dificuldades={progress.dificuldades || []}
        onAdd={onAddDificuldade}
        onToggle={onToggleDificuldade}
      />

      {/* Filtro por responsável */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-600">Responsável:</span>
        {[["todos", "Todos"], ...Object.entries(ROLES)].map(([k, v]) => (
          <button
            key={k}
            onClick={() => setFiltroResp(k)}
            className={`px-3 py-1 rounded-full text-xs font-semibold border transition ${
              filtroResp === k ? "bg-blue-700 border-blue-700 text-white" : "bg-white border-slate-300 text-slate-700 hover:border-blue-500"
            }`}
          >
            {v}
          </button>
        ))}
      </div>

      {/* Fases */}
      <div className="space-y-4">
        {PHASES.map((fase) => {
          const lista = filtradas.filter((a) => a.fase === fase.id);
          if (!lista.length) return null;
          const feitas = lista.filter((a) => estadoDe(a.id) === "concluido").length;
          const aberta = faseAberta === null ? fase.id === faseAtual || filtroResp !== "todos" : faseAberta === fase.id;
          return (
            <section key={fase.id} id={`percurso-fase-${fase.id}`} className="bg-white rounded-2xl border border-slate-200 overflow-hidden scroll-mt-24">
              <button
                onClick={() => setFaseAberta(aberta ? -1 : fase.id)}
                aria-expanded={aberta}
                className="w-full p-5 flex items-center justify-between gap-4 text-left hover:bg-slate-50"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                    Fase {fase.id} · {fase.periodo}
                    {fase.id === faseAtual ? " · fase atual" : ""}
                  </span>
                  <h3 className="font-bold text-slate-900 text-lg">
                    {fase.nome} — {fase.verbo}
                  </h3>
                  {fase.confirmacao && (
                    <p className="text-xs text-slate-500 mt-0.5">Checklist · a UMO prepara, tu confirmas o que recebeste ou fizeste</p>
                  )}
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs font-semibold text-slate-600">
                    {feitas}/{lista.length}
                  </span>
                  <ChevronRight className={`w-5 h-5 text-slate-400 transition-transform ${aberta ? "rotate-90" : ""}`} />
                </div>
              </button>

              {aberta && fase.confirmacao && (
                <ul className="border-t border-slate-100 divide-y divide-slate-100">
                  {lista.map((a) => {
                    const estado = estadoDe(a.id);
                    const late = isOverdue(a, estado, dia);
                    return (
                      <li key={a.id} className="p-4 sm:px-5">
                        <div className="flex items-start justify-between gap-3 mb-2.5">
                          <button onClick={() => onSelect(a.id)} className="text-left group">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[11px] font-bold text-blue-800 bg-blue-50 px-1.5 py-0.5 rounded">{a.id}</span>
                              <span className="font-semibold text-sm text-slate-900 group-hover:text-blue-800">{a.titulo}</span>
                            </div>
                            <p className="text-xs text-slate-500 mt-0.5">
                              {a.quando} · tratado por {roleLabel(a.responsaveis)}
                            </p>
                          </button>
                          <div className="flex items-center gap-2 shrink-0">
                            {late && (
                              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-red-100 text-red-800">Por confirmar</span>
                            )}
                            {estado === "concluido" && (
                              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-teal-100 text-teal-800">Tudo recebido</span>
                            )}
                          </div>
                        </div>
                        <div className="pl-1">
                          <ChecklistConfirmacao
                            activity={a}
                            registo={progress.atividades?.[a.id]}
                            onSave={onSaveActivity}
                            onAddDificuldade={onAddDificuldade}
        onRemoveDificuldade={onRemoveDificuldade}
                          />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}

              {aberta && !fase.confirmacao && (
                <ul className="border-t border-slate-100 divide-y divide-slate-100">
                  {lista.map((a) => {
                    const estado = estadoDe(a.id);
                    const late = isOverdue(a, estado, dia);
                    return (
                      <li key={a.id}>
                        <button
                          onClick={() => onSelect(a.id)}
                          className="w-full p-4 sm:px-5 flex items-center justify-between gap-4 text-left hover:bg-blue-50/40"
                        >
                          <div className="flex items-start gap-3">
                            <div className="mt-0.5 shrink-0">
                              {estado === "concluido" ? (
                                <CheckCircle2 className="w-5 h-5 text-teal-600" />
                              ) : (
                                <Circle className={`w-5 h-5 ${estado === "em_curso" ? "text-amber-500" : "text-slate-300"}`} />
                              )}
                            </div>
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-[11px] font-bold text-blue-800 bg-blue-50 px-1.5 py-0.5 rounded">{a.id}</span>
                                <span className="font-semibold text-sm text-slate-900">{a.titulo}</span>
                              </div>
                              <p className="text-xs text-slate-500 mt-0.5">
                                {a.quando} · {roleLabel(a.responsaveis)}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            {late && (
                              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-red-100 text-red-800">Em atraso</span>
                            )}
                            <span className={`hidden sm:inline text-[11px] font-semibold px-2 py-0.5 rounded-full ${STATUSES[estado].cls}`}>
                              {STATUSES[estado].label}
                            </span>
                            <ChevronRight className="w-4 h-4 text-slate-400" />
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          );
        })}
      </div>

      {onResetProgress && (
        <div className="text-center pt-2">
          <button
            type="button"
            onClick={() => {
              if (window.confirm("Apagar todo o teu progresso (data de entrada, confirmações, avisos \"Em falta\", dificuldades e Passaporte) e recomeçar do zero?")) onResetProgress();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-red-700 underline underline-offset-2"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Recomeçar o percurso (apagar o meu progresso)
          </button>
        </div>
      )}
    </div>
  );
}
