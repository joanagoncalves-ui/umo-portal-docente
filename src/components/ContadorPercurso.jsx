import React, { useEffect, useMemo, useState } from "react";
import { CalendarDays, ChevronRight, Clock, Flag, LocateFixed, MapPin, Sparkles } from "lucide-react";
import { PHASES, ROLES, dateForDay, getPhaseForDay, toISODate } from "../data/docente90";

// ---------------------------------------------------------------------------
// Contador interativo do percurso (Início)
// A linha temporal não é proporcional ao tempo: cada fase tem uma largura
// mínima para que o dia 1 e a primeira semana continuem visíveis.
// ---------------------------------------------------------------------------
const DIA_MIN = -14; // primeira atividade da pré-entrada (P1)
const DIA_MAX = 90;

const SEGMENTOS = [
  { fase: 1, de: DIA_MIN - 0.5, ate: 0.5, w: 14 },
  { fase: 2, de: 0.5, ate: 1.5, w: 7 },
  { fase: 3, de: 1.5, ate: 7.5, w: 13 },
  { fase: 4, de: 7.5, ate: 30.5, w: 24 },
  { fase: 5, de: 30.5, ate: 90.5, w: 42 }
];
const TOTAL_W = SEGMENTOS.reduce((s, g) => s + g.w, 0);

function diaParaPct(d) {
  let acc = 0;
  for (const g of SEGMENTOS) {
    if (d <= g.ate) return ((acc + ((Math.max(d, g.de) - g.de) / (g.ate - g.de)) * g.w) / TOTAL_W) * 100;
    acc += g.w;
  }
  return 100;
}

function pctParaDia(p) {
  let acc = 0;
  const alvo = (p / 100) * TOTAL_W;
  for (const g of SEGMENTOS) {
    if (alvo <= acc + g.w) {
      const d = Math.round(g.de + ((alvo - acc) / g.w) * (g.ate - g.de));
      return Math.max(DIA_MIN, Math.min(DIA_MAX, d === 0 && g.fase === 2 ? 1 : d));
    }
    acc += g.w;
  }
  return DIA_MAX;
}

// Momentos-chave do percurso (secções 4 e 6 do plano escrito)
const MARCOS = [
  { dia: 1, label: "Primeiro dia e inquérito do dia 1", curto: "Dia 1", inquerito: true },
  { dia: 4, label: "Aula experimental (S3)", curto: "Aula exp." },
  { dia: 30, label: "Avaliação e inquérito do dia 30 (M5)", curto: "Dia 30", inquerito: true },
  { dia: 60, label: "Avaliação intermédia e inquérito do dia 60 (C4)", curto: "Dia 60", inquerito: true },
  { dia: 90, label: "Balanço final e inquérito do dia 90 (C7)", curto: "Dia 90", inquerito: true }
];

const COR_FASE = ["bg-teal-700", "bg-cyan-700", "bg-blue-700", "bg-indigo-700", "bg-violet-700"];
const COR_FASE_CLARA = ["bg-teal-100", "bg-cyan-100", "bg-blue-100", "bg-indigo-100", "bg-violet-100"];

const plural = (n, s, p) => `${n} ${n === 1 ? s : p}`;

function quandoRelativo(diff) {
  if (diff === 0) return "hoje";
  if (diff === 1) return "amanhã";
  if (diff === -1) return "ontem";
  return diff > 0 ? `daqui a ${plural(diff, "dia", "dias")}` : `há ${plural(-diff, "dia", "dias")}`;
}

function rotuloDia(d) {
  if (d <= 0) return d === 0 ? "Véspera da entrada" : `${-d + 1} dias antes da entrada`;
  return `Dia ${d} de 90`;
}

function formatarData(date) {
  if (!date) return "";
  return date.toLocaleDateString("pt-PT", { weekday: "short", day: "2-digit", month: "2-digit", year: "numeric" });
}

export default function ContadorPercurso({
  dia,
  dataEntrada,
  onSetDataEntrada,
  activities,
  progress,
  onOpenActivity,
  onVerFase
}) {
  const temData = dia !== null && dia !== undefined;
  const hoje = temData ? Math.max(DIA_MIN, Math.min(DIA_MAX, dia)) : 1;
  const [explorado, setExplorado] = useState(hoje);
  useEffect(() => setExplorado(hoje), [hoje]);

  const faseAtual = getPhaseForDay(dia);
  const faseExplorada = getPhaseForDay(explorado);
  const estadoDe = (id) => progress.atividades?.[id]?.estado || "por_fazer";

  // ------------------------------------------------------------- títulos
  let titulo;
  if (!temData) titulo = "Define a tua data de entrada";
  else if (dia <= 0) titulo = `Faltam ${plural(1 - dia, "dia", "dias")} para a entrada`;
  else if (dia > 90) titulo = "Percurso de 90 dias concluído";
  else titulo = `Dia ${dia} de 90`;

  // ------------------------------------------------------------- indicadores
  const proximoMarco = temData ? MARCOS.find((m) => m.dia >= dia) : null;
  const fimFase = temData && dia >= 1 && dia <= 90 ? faseAtual.diaFim - dia : null;
  const pctTempo = temData ? Math.max(0, Math.min(100, Math.round((Math.min(Math.max(dia, 0), 90) / 90) * 100))) : 0;

  // ------------------------------------------------------------- atividades do dia explorado
  const doDia = useMemo(
    () => activities.filter((a) => a.diaInicio <= explorado && explorado <= a.diaFim),
    [activities, explorado]
  );
  const proxima = useMemo(
    () => (doDia.length ? null : [...activities].sort((a, b) => a.diaInicio - b.diaInicio).find((a) => a.diaInicio > explorado)),
    [activities, doDia, explorado]
  );

  const definirInicio = (deslocamento) => {
    const d = new Date();
    d.setDate(d.getDate() + deslocamento);
    onSetDataEntrada(toISODate(d));
  };

  const dataExplorada = dateForDay(dataEntrada, explorado);
  const diffExplorado = temData ? explorado - dia : null;

  const onKeyTrack = (e) => {
    const passos = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 7, PageDown: -7 };
    if (e.key in passos) {
      e.preventDefault();
      setExplorado((v) => Math.max(DIA_MIN, Math.min(DIA_MAX, v + passos[e.key])));
    } else if (e.key === "Home") {
      e.preventDefault();
      setExplorado(DIA_MIN);
    } else if (e.key === "End") {
      e.preventDefault();
      setExplorado(DIA_MAX);
    }
  };

  const clicarTrack = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setExplorado(pctParaDia(((e.clientX - r.left) / r.width) * 100));
  };

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-md border border-slate-100">
      {/* Cabeçalho */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
            DOCENTE 90 · Fase {faseAtual.id} — {faseAtual.verbo}
          </span>
          <h3 className="text-2xl font-bold text-slate-900">{titulo}</h3>
          <p className="text-xs text-slate-500">
            {temData ? `${faseAtual.nome} (${faseAtual.periodo})` : "Escolhe a data ou experimenta um dos atalhos para ver o percurso ganhar datas."}
          </p>
        </div>
        <div className="flex flex-col items-start sm:items-end gap-2">
          <label className="text-xs text-slate-600 flex items-center gap-2">
            Data de entrada
            <input
              type="date"
              value={dataEntrada || ""}
              onChange={(e) => onSetDataEntrada(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs"
            />
          </label>
          <div className="flex flex-wrap gap-1.5">
            {[
              ["Entro hoje", 0],
              ["Daqui a 1 semana", 7],
              ["Há 20 dias", -19]
            ].map(([lbl, off]) => (
              <button
                key={lbl}
                onClick={() => definirInicio(off)}
                className="text-[11px] font-semibold px-2.5 py-1 rounded-full border border-slate-200 bg-slate-50 text-slate-700 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-800 transition"
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Indicadores rápidos */}
      {temData && (
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div className="rounded-xl bg-slate-50 border border-slate-100 p-3 flex items-center gap-3">
            <div
              className="w-11 h-11 rounded-full shrink-0 grid place-items-center"
              style={{ background: `conic-gradient(#1d4ed8 ${pctTempo * 3.6}deg, #e2e8f0 0deg)` }}
              aria-hidden="true"
            >
              <span className="w-8 h-8 rounded-full bg-white grid place-items-center text-[10px] font-bold text-blue-900">{pctTempo}%</span>
            </div>
            <div>
              <p className="text-[11px] text-slate-500">Tempo do percurso</p>
              <p className="text-sm font-semibold text-slate-900">
                {dia > 90 ? "Concluído" : dia <= 0 ? "Ainda não começou" : `Faltam ${plural(90 - dia, "dia", "dias")} para o dia 90`}
              </p>
            </div>
          </div>
          <button
            onClick={() => onVerFase(faseAtual.id)}
            className="rounded-xl bg-slate-50 border border-slate-100 p-3 flex items-center gap-3 text-left hover:border-blue-300 hover:bg-blue-50 transition"
          >
            <Clock className="w-5 h-5 text-blue-700 shrink-0" />
            <div className="min-w-0">
              <p className="text-[11px] text-slate-500">Fase atual · {faseAtual.verbo}</p>
              <p className="text-sm font-semibold text-slate-900">
                {fimFase === null
                  ? dia <= 0
                    ? "Pré-entrada em curso"
                    : "Todas as fases percorridas"
                  : fimFase === 0
                  ? "Termina hoje"
                  : `Termina daqui a ${plural(fimFase, "dia", "dias")}`}
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 ml-auto shrink-0" />
          </button>
          <button
            onClick={() => proximoMarco && setExplorado(proximoMarco.dia)}
            disabled={!proximoMarco}
            className="rounded-xl bg-slate-50 border border-slate-100 p-3 flex items-center gap-3 text-left hover:border-blue-300 hover:bg-blue-50 transition disabled:hover:bg-slate-50 disabled:hover:border-slate-100"
          >
            <Flag className="w-5 h-5 text-teal-600 shrink-0" />
            <div className="min-w-0">
              <p className="text-[11px] text-slate-500">Próximo momento-chave</p>
              <p className="text-sm font-semibold text-slate-900 truncate">
                {proximoMarco ? `${proximoMarco.curto} · ${quandoRelativo(proximoMarco.dia - dia)}` : "Balanço final feito"}
              </p>
            </div>
            {proximoMarco && <ChevronRight className="w-4 h-4 text-slate-400 ml-auto shrink-0" />}
          </button>
        </div>
      )}

      {/* Linha temporal interativa */}
      <div className="mt-6">
        <div className="flex items-center justify-between mb-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Explora o percurso dia a dia</p>
          {temData && explorado !== hoje && (
            <button
              onClick={() => setExplorado(hoje)}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-700 hover:text-blue-900"
            >
              <LocateFixed className="w-3.5 h-3.5" /> Voltar a hoje
            </button>
          )}
        </div>

        <div className="relative pt-7 pb-8">
          {/* Fases (clicáveis) */}
          <div
            className="relative flex h-4 rounded-full overflow-hidden cursor-pointer select-none"
            onClick={clicarTrack}
            role="slider"
            tabIndex={0}
            aria-label="Dia do percurso"
            aria-valuemin={DIA_MIN}
            aria-valuemax={DIA_MAX}
            aria-valuenow={explorado}
            aria-valuetext={`${rotuloDia(explorado)}, ${faseExplorada.nome}`}
            onKeyDown={onKeyTrack}
          >
            {SEGMENTOS.map((g, i) => {
              const ativa = faseExplorada.id === g.fase;
              const passada = temData && g.fase <= faseAtual.id;
              return (
                <div
                  key={g.fase}
                  style={{ width: `${(g.w / TOTAL_W) * 100}%` }}
                  className={`h-full transition-colors ${
                    ativa ? COR_FASE[i] : passada ? `${COR_FASE[i]} opacity-60` : COR_FASE_CLARA[i]
                  } ${i > 0 ? "border-l-2 border-white" : ""}`}
                />
              );
            })}
          </div>

          {/* Marcos */}
          {MARCOS.map((m) => {
            const feito = temData && dia >= m.dia;
            return (
              <button
                key={m.dia}
                onClick={() => setExplorado(m.dia)}
                title={`${m.label}${dataEntrada ? ` · ${formatarData(dateForDay(dataEntrada, m.dia))}` : ""}`}
                className="absolute top-[22px] -translate-x-1/2 group"
                style={{ left: `${diaParaPct(m.dia)}%` }}
              >
                <span
                  className={`block w-3.5 h-3.5 rounded-full border-2 border-white shadow ${
                    explorado === m.dia ? "bg-amber-400 scale-125" : feito ? "bg-teal-500" : "bg-slate-400"
                  } transition group-hover:scale-125`}
                />
                <span className="absolute top-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-semibold text-slate-500 group-hover:text-blue-800 hidden sm:block">
                  {m.curto}
                </span>
              </button>
            );
          })}

          {/* Hoje */}
          {temData && (
            <div
              className="absolute top-0 -translate-x-1/2 flex flex-col items-center pointer-events-none"
              style={{ left: `${diaParaPct(hoje)}%` }}
            >
              <span className="text-[10px] font-bold text-blue-800 flex items-center gap-0.5 whitespace-nowrap">
                <MapPin className="w-3 h-3" /> Hoje
              </span>
              <span className="w-0.5 h-6 bg-blue-800 rounded-full" />
            </div>
          )}

        </div>

        {/* Legenda das fases */}
        <div className="flex -mt-3">
          {SEGMENTOS.map((g) => {
            const p = PHASES[g.fase - 1];
            const ativa = faseExplorada.id === g.fase;
            return (
              <button
                key={g.fase}
                style={{ width: `${(g.w / TOTAL_W) * 100}%` }}
                onClick={() => setExplorado(Math.max(DIA_MIN, p.diaInicio === -30 ? DIA_MIN : p.diaInicio))}
                className={`text-[10px] sm:text-[11px] leading-tight text-left px-0.5 truncate ${
                  ativa ? "font-bold text-blue-900" : "text-slate-500 hover:text-slate-800"
                }`}
              >
                {p.verbo}
              </button>
            );
          })}
        </div>
        {/* Cursor do dia explorado */}
        <input
          type="range"
          min={0}
          max={100}
          step={0.1}
          value={diaParaPct(explorado)}
          onChange={(e) => setExplorado(pctParaDia(Number(e.target.value)))}
          aria-label="Escolher um dia do percurso"
          aria-valuetext={rotuloDia(explorado)}
          className="w-full mt-3 cursor-pointer accent-amber-500"
        />
      </div>

      {/* Detalhe do dia explorado */}
      <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50/60 p-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1">
              <CalendarDays className="w-3.5 h-3.5" />
              {rotuloDia(explorado)}
              {dataExplorada && <span className="normal-case font-semibold"> · {formatarData(dataExplorada)}</span>}
              {diffExplorado !== null && <span className="normal-case font-semibold"> · {quandoRelativo(diffExplorado)}</span>}
            </p>
            <p className="text-base font-bold text-slate-900">
              Fase {faseExplorada.id} — {faseExplorada.nome} · {faseExplorada.verbo}
            </p>
            {MARCOS.find((m) => m.dia === explorado) && (
              <p className="text-xs text-teal-800 font-semibold flex items-center gap-1 mt-0.5">
                <Sparkles className="w-3.5 h-3.5" /> {MARCOS.find((m) => m.dia === explorado).label}
              </p>
            )}
          </div>
          <button
            onClick={() => onVerFase(faseExplorada.id)}
            className="self-start sm:self-center inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 hover:border-blue-400 hover:text-blue-800"
          >
            Ver a fase no mapa <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {doDia.length > 0 ? (
          <ul className="mt-3 flex flex-wrap gap-2">
            {doDia.map((a) => {
              const feito = estadoDe(a.id) === "concluido";
              return (
                <li key={a.id}>
                  <button
                    onClick={() => onOpenActivity(a.id)}
                    title={`${a.quando} · ${(a.responsaveis || []).map((r) => ROLES[r] || r).join(" / ")}`}
                    className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-lg border transition ${
                      feito
                        ? "bg-teal-50 border-teal-200 text-teal-900"
                        : "bg-white border-slate-200 text-slate-800 hover:border-blue-400 hover:text-blue-800"
                    }`}
                  >
                    <span className="font-bold text-blue-800">{a.id}</span>
                    {a.titulo}
                    {feito && <span className="text-teal-700">✓</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="mt-2 text-xs text-slate-600">
            Sem atividades marcadas para este dia.
            {proxima && (
              <>
                {" "}A seguir:{" "}
                <button onClick={() => setExplorado(proxima.diaInicio)} className="font-semibold text-blue-700 hover:underline">
                  {proxima.id} · {proxima.titulo} ({rotuloDia(proxima.diaInicio).toLowerCase()})
                </button>
              </>
            )}
          </p>
        )}
        <p className="mt-3 text-[10px] text-slate-500">
          Arrasta o cursor, clica na linha ou usa as setas do teclado. Os blocos não estão à escala do tempo.
        </p>
      </div>
    </div>
  );
}
