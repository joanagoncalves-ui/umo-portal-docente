import React, { useState } from "react";
import { ClipboardCheck, Award, Printer, Plus, AlertCircle, CheckCircle2 } from "lucide-react";
import { ROLES, isOverdue, formatDatePT, toISODate } from "../data/docente90";
import { CHECKLIST_ACOMPANHAMENTO, PASSAPORTE_DIGITAL } from "../data/conteudos";

// ============================================================================
// CHECKLIST DE ACOMPANHAMENTO (secção 5) E PASSAPORTE DIGITAL (secção 4.6)
// Usado no Portal do Docente (separador "Acompanhamento") e no Backoffice RH.
// ============================================================================

const ESTADO_GRUPO = {
  concluida: { label: "Concluída", cls: "bg-teal-100 text-teal-800" },
  em_curso: { label: "Em curso", cls: "bg-amber-100 text-amber-800" },
  pendente: { label: "Pendente", cls: "bg-red-100 text-red-800" },
  por_fazer: { label: "Por fazer", cls: "bg-slate-100 text-slate-600" }
};

export const ESTADOS_PASSAPORTE = {
  por_desenvolver: { label: "Por desenvolver", cls: "bg-slate-100 text-slate-600" },
  em_desenvolvimento: { label: "Em desenvolvimento", cls: "bg-amber-100 text-amber-800" },
  validada: { label: "Validada", cls: "bg-teal-100 text-teal-800" }
};

function estadoGrupo(linha, activities, progress, dia) {
  const regs = linha.ids.map((id) => progress.atividades?.[id] || {});
  const estados = regs.map((r) => r.estado || "por_fazer");
  if (estados.every((e) => e === "concluido")) {
    const datas = regs.map((r) => r.data).filter(Boolean).sort();
    return { estado: "concluida", data: datas[datas.length - 1] || "" };
  }
  const atrasada = linha.ids.some((id, i) => {
    const a = activities.find((x) => x.id === id);
    return a && isOverdue(a, estados[i], dia);
  });
  if (atrasada) return { estado: "pendente", data: "" };
  if (estados.some((e) => e !== "por_fazer")) return { estado: "em_curso", data: "" };
  return { estado: "por_fazer", data: "" };
}

export function resumoPassaporte(progress) {
  const reg = progress.passaporte || {};
  const validadas = PASSAPORTE_DIGITAL.filter((c) => reg[c.id]?.estado === "validada").length;
  return { validadas, total: PASSAPORTE_DIGITAL.length };
}

// ---------------------------------------------------------------------------
// Checklist de acompanhamento
// ---------------------------------------------------------------------------
export function ChecklistAcompanhamento({ progress, activities, dia, mentor, onAddPendencia, onTogglePendencia, onOpenActivity }) {
  const [form, setForm] = useState(null);
  const linhas = CHECKLIST_ACOMPANHAMENTO.map((l) => ({ ...l, ...estadoGrupo(l, activities, progress, dia) }));
  const concluidas = linhas.filter((l) => l.estado === "concluida").length;
  const pendentes = linhas.filter((l) => l.estado === "pendente");
  const pendencias = progress.dificuldades || [];

  const guardar = (e) => {
    e.preventDefault();
    if (!form.texto.trim()) return;
    onAddPendencia({
      id: `dif-${Date.now()}`,
      texto: form.ref ? `${form.ref}: ${form.texto}` : form.texto,
      acao: form.acao,
      responsavel: form.responsavel,
      prazo: form.prazo,
      estado: "aberta",
      criadaEm: toISODate(new Date())
    });
    setForm(null);
  };

  return (
    <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
            <ClipboardCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Checklist de acompanhamento do onboarding</h3>
            <p className="text-xs text-slate-500 max-w-2xl">
              Sintetiza o cronograma, da pré-entrada ao dia 90. Cada linha fica concluída quando todas as atividades que a
              integram estão concluídas (ex.: P1–P2). O estado e a data vêm do que é registado em "O Meu Percurso".
            </p>
          </div>
        </div>
        <button
          onClick={() => window.print()}
          className="print:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold shrink-0"
        >
          <Printer className="w-3.5 h-3.5" /> Imprimir ou guardar em PDF
        </button>
      </div>

      <dl className="mt-5 grid grid-cols-1 sm:grid-cols-4 gap-3 text-sm">
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
          <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Docente</dt>
          <dd className="text-slate-900 font-medium">{progress.nome || "—"}</dd>
        </div>
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
          <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Data de entrada</dt>
          <dd className="text-slate-900 font-medium">{progress.dataEntrada ? formatDatePT(progress.dataEntrada) : "—"}</dd>
        </div>
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
          <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Mentor</dt>
          <dd className="text-slate-900 font-medium">{mentor || "—"}</dd>
        </div>
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
          <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Concluídas</dt>
          <dd className="text-slate-900 font-medium">
            {concluidas} de {linhas.length}
            {pendentes.length > 0 && <span className="text-red-700"> · {pendentes.length} pendente{pendentes.length > 1 ? "s" : ""}</span>}
          </dd>
        </div>
      </dl>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full text-sm min-w-[640px]">
          <thead className="text-left text-[11px] uppercase tracking-wider text-slate-500 border-b border-slate-200">
            <tr>
              <th className="py-2 pr-3 w-20">Ref.</th>
              <th className="py-2 pr-3">Tarefa a confirmar</th>
              <th className="py-2 pr-3">Responsável</th>
              <th className="py-2 w-40">Estado / data</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {linhas.map((l) => (
              <tr key={l.ref} className={l.estado === "pendente" ? "bg-red-50/40" : ""}>
                <td className="py-2.5 pr-3 font-bold text-blue-800 whitespace-nowrap">
                  {onOpenActivity ? (
                    <button onClick={() => onOpenActivity(l.ids[0])} className="hover:underline" title="Abrir a atividade">
                      {l.ref}
                    </button>
                  ) : (
                    l.ref
                  )}
                </td>
                <td className="py-2.5 pr-3 text-slate-800">{l.tarefa}</td>
                <td className="py-2.5 pr-3 text-slate-600 text-xs">{l.responsavel}</td>
                <td className="py-2.5">
                  <span className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-semibold ${ESTADO_GRUPO[l.estado].cls}`}>
                    {ESTADO_GRUPO[l.estado].label}
                  </span>
                  {l.data && <span className="block text-xs text-slate-500 mt-0.5">{formatDatePT(l.data)}</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[11px] text-slate-500 mt-2">
        Legenda: P = pré-entrada; D = primeiro dia; S = primeira semana; M = primeiro mês; C = segundo e terceiro meses.
      </p>

      <div className="mt-6 border-t border-slate-100 pt-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h4 className="font-bold text-slate-900 text-sm">Pendências e medidas</h4>
            <p className="text-xs text-slate-500">Se uma tarefa estiver pendente, regista o motivo, a medida de apoio, o responsável e o prazo.</p>
          </div>
          {onAddPendencia && !form && (
            <button
              onClick={() => setForm({ ref: pendentes[0]?.ref || "", texto: "", acao: "", responsavel: "RH", prazo: "" })}
              className="print:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold shrink-0"
            >
              <Plus className="w-3.5 h-3.5" /> Registar pendência
            </button>
          )}
        </div>

        {pendentes.length > 0 && (
          <p className="mt-3 flex items-start gap-2 text-xs text-red-800 bg-red-50 border border-red-100 rounded-lg p-2.5">
            <AlertCircle className="w-4 h-4 shrink-0" />
            Fora do prazo: {pendentes.map((l) => l.ref).join(", ")}.
          </p>
        )}

        {form && (
          <form onSubmit={guardar} className="mt-4 grid grid-cols-1 sm:grid-cols-4 gap-2.5">
            <select
              aria-label="Tarefa"
              value={form.ref}
              onChange={(e) => setForm({ ...form, ref: e.target.value })}
              className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
            >
              <option value="">Tarefa (opcional)</option>
              {linhas.map((l) => (
                <option key={l.ref} value={l.ref}>{l.ref}</option>
              ))}
            </select>
            <input
              required
              placeholder="Pendência / motivo"
              value={form.texto}
              onChange={(e) => setForm({ ...form, texto: e.target.value })}
              className="sm:col-span-3 px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <input
              placeholder="Medida de apoio"
              value={form.acao}
              onChange={(e) => setForm({ ...form, acao: e.target.value })}
              className="sm:col-span-2 px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <select
              aria-label="Responsável"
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
              aria-label="Data limite"
              value={form.prazo}
              onChange={(e) => setForm({ ...form, prazo: e.target.value })}
              className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <div className="sm:col-span-4 flex gap-2">
              <button type="submit" className="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold">
                Guardar
              </button>
              <button type="button" onClick={() => setForm(null)} className="px-4 py-2 rounded-lg bg-slate-100 text-slate-700 text-sm">
                Cancelar
              </button>
            </div>
          </form>
        )}

        {pendencias.length === 0 ? (
          <p className="mt-3 text-xs text-slate-500">Sem pendências registadas.</p>
        ) : (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-sm min-w-[560px]">
              <thead className="text-left text-[11px] uppercase tracking-wider text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="py-2 pr-3">Pendência / medida</th>
                  <th className="py-2 pr-3">Responsável</th>
                  <th className="py-2 pr-3">Data</th>
                  <th className="py-2">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {pendencias.map((d) => (
                  <tr key={d.id}>
                    <td className="py-2 pr-3">
                      <span className={d.estado === "resolvida" ? "text-slate-400 line-through" : "text-slate-900"}>{d.texto}</span>
                      {d.acao && <span className="block text-xs text-slate-500">Medida: {d.acao}</span>}
                    </td>
                    <td className="py-2 pr-3 text-xs text-slate-600">{ROLES[d.responsavel] || d.responsavel}</td>
                    <td className="py-2 pr-3 text-xs text-slate-600 whitespace-nowrap">{d.prazo ? formatDatePT(d.prazo) : "—"}</td>
                    <td className="py-2">
                      <button
                        onClick={() => onTogglePendencia && onTogglePendencia(d.id)}
                        disabled={!onTogglePendencia}
                        className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                          d.estado === "resolvida" ? "bg-teal-100 text-teal-800" : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {d.estado === "resolvida" ? "Resolvida" : "Aberta"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Passaporte Digital do Docente
// modo "docente": regista evidências e marca "em desenvolvimento"
// modo "rh": o validador (apoio técnico-pedagógico, mentor, coordenação) valida
// ---------------------------------------------------------------------------
function LinhaPassaporte({ comp, registo, modo, onSave }) {
  const [evidencia, setEvidencia] = useState(registo.evidencia || "");
  const estado = registo.estado || "por_desenvolver";
  const podeValidar = modo === "rh";

  const guardar = (alteracoes) => {
    const novo = { estado, evidencia, validadoPor: registo.validadoPor || "", data: registo.data || "", ...alteracoes };
    if (novo.estado === "validada") {
      novo.validadoPor = novo.validadoPor || comp.valida;
      novo.data = novo.data || toISODate(new Date());
    } else {
      novo.validadoPor = "";
      novo.data = "";
    }
    onSave(comp.id, novo);
  };

  return (
    <li className="p-4 rounded-xl border border-slate-200">
      <div className="flex flex-col lg:flex-row lg:items-start gap-3">
        <div className="flex-1">
          <p className="text-sm font-semibold text-slate-900">
            <span className="text-blue-800 mr-1.5">{comp.id}</span>
            {comp.competencia}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            {comp.tipo} · valida: {comp.valida} · trabalhada em {comp.atividades}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {podeValidar || estado !== "validada" ? (
            <select
              aria-label={`Estado da competência ${comp.id}`}
              value={estado}
              onChange={(e) => guardar({ estado: e.target.value })}
              className={`px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold ${ESTADOS_PASSAPORTE[estado].cls}`}
            >
              <option value="por_desenvolver">Por desenvolver</option>
              <option value="em_desenvolvimento">Em desenvolvimento</option>
              {podeValidar && <option value="validada">Validada</option>}
            </select>
          ) : (
            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${ESTADOS_PASSAPORTE.validada.cls}`}>Validada</span>
          )}
        </div>
      </div>
      <div className="mt-3 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-2 items-start">
        <textarea
          rows={2}
          placeholder="Evidência (o que fizeste e onde se pode verificar)"
          value={evidencia}
          onChange={(e) => setEvidencia(e.target.value)}
          onBlur={() => evidencia !== (registo.evidencia || "") && guardar({})}
          disabled={!podeValidar && estado === "validada"}
          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm disabled:bg-slate-50 disabled:text-slate-500"
          aria-label={`Evidência da competência ${comp.id}`}
        />
        <p className="text-xs text-slate-500 md:w-48">
          {estado === "validada" ? (
            <span className="inline-flex items-start gap-1 text-teal-800">
              <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0" />
              Validada por {registo.validadoPor || comp.valida}
              {registo.data ? ` em ${formatDatePT(registo.data)}` : ""}
            </span>
          ) : (
            "Ainda não validada"
          )}
        </p>
      </div>
    </li>
  );
}

export function PassaporteDigital({ progress, modo = "docente", onSave }) {
  const reg = progress.passaporte || {};
  const { validadas, total } = resumoPassaporte(progress);
  return (
    <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
          <Award className="w-5 h-5" />
        </div>
        <div className="flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-lg font-bold text-slate-900">Passaporte Digital do Docente</h3>
            <span className="text-sm font-semibold text-teal-800">
              {validadas} de {total} competências validadas
            </span>
          </div>
          <p className="text-xs text-slate-500 max-w-2xl mt-0.5">
            Complementa a checklist: distingue concluir uma atividade de demonstrar uma competência. Para cada competência
            regista-se a evidência, quem valida, a data e o estado. A validação digital compete ao apoio técnico-pedagógico, a
            pedagógica ao mentor e a de procedimentos à coordenação. A validação é formativa e não substitui a avaliação de
            desempenho.
          </p>
          {modo === "docente" && (
            <p className="text-xs text-blue-800 bg-blue-50 border border-blue-100 rounded-lg p-2.5 mt-3">
              Regista a tua evidência e marca "Em desenvolvimento". Quem valida confirma a competência no Backoffice, nos balanços
              dos dias 30 e 60 (M5, C4) e na verificação final (C6).
            </p>
          )}
        </div>
      </div>
      <div className="mt-4 h-2 rounded-full bg-slate-100 overflow-hidden" aria-hidden="true">
        <div className="h-full bg-teal-500" style={{ width: `${Math.round((validadas / total) * 100)}%` }} />
      </div>
      <ul className="mt-5 space-y-3">
        {PASSAPORTE_DIGITAL.map((c) => (
          <LinhaPassaporte key={`${c.id}-${reg[c.id]?.estado || ""}-${reg[c.id]?.data || ""}`} comp={c} registo={reg[c.id] || {}} modo={modo} onSave={onSave} />
        ))}
      </ul>
    </section>
  );
}
