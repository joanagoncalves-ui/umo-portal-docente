import React from "react";
import { BarChart3, AlertCircle } from "lucide-react";
import { computeIndicators, SEMAFORO } from "../data/indicadores";
import { ACTIVITIES, ROLES, STATUSES, isOverdue, getPhaseForDay, formatDatePT } from "../data/docente90";

// ---------------------------------------------------------------------------
// Painel RH: os 8 indicadores do plano (secção 6) + pendências por responsável
// ---------------------------------------------------------------------------
export default function PainelRH({ progress, dia, activities = ACTIVITIES, onLoadDemo }) {
  const indicadores = computeIndicators(progress, dia);
  const fase = getPhaseForDay(dia);
  const estadoDe = (id) => progress.atividades?.[id]?.estado || "por_fazer";

  const pendentes = activities.filter((a) => isOverdue(a, estadoDe(a.id), dia));
  const porResponsavel = Object.keys(ROLES)
    .map((r) => ({
      r,
      total: activities.filter((a) => a.responsaveis.includes(r)).length,
      feitas: activities.filter((a) => a.responsaveis.includes(r) && estadoDe(a.id) === "concluido").length
    }))
    .filter((x) => x.total > 0);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-teal-600" /> Painel RH — indicadores DOCENTE 90
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              {progress.nome || "Docente sem nome"}
              {progress.dataEntrada ? ` · entrada a ${formatDatePT(progress.dataEntrada)}` : " · sem data de entrada"}
              {dia !== null ? ` · dia ${dia} · fase ${fase.id} (${fase.verbo})` : ""}
            </p>
          </div>
          <button
            onClick={onLoadDemo}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shrink-0"
          >
            Carregar docente de demonstração (dia 35)
          </button>
        </div>
        <p className="text-xs text-slate-400 mt-3">
          As metas são propostas iniciais, a validar num projeto-piloto; não representam resultados observados.
        </p>
      </div>

      {/* Indicadores */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-[11px] uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-4 py-3">Indicador</th>
              <th className="px-4 py-3">Medição e fonte</th>
              <th className="px-4 py-3">Momento</th>
              <th className="px-4 py-3">Meta</th>
              <th className="px-4 py-3">Valor atual</th>
              <th className="px-4 py-3">Estado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {indicadores.map((i) => (
              <tr key={i.id} className="align-top">
                <td className="px-4 py-3">
                  <p className="font-semibold text-slate-900">{i.nome}</p>
                  <p className="text-xs text-slate-500">{i.objetivos}</p>
                </td>
                <td className="px-4 py-3 text-xs text-slate-600">
                  {i.formula}
                  <br />
                  <span className="text-slate-400">{i.fonte}</span>
                </td>
                <td className="px-4 py-3 text-xs text-slate-600">{i.momento}</td>
                <td className="px-4 py-3 text-xs text-slate-600">{i.meta}</td>
                <td className="px-4 py-3">
                  <p className="font-bold text-slate-900">{i.valor}</p>
                  {i.detalhe && <p className="text-xs text-slate-500">{i.detalhe}</p>}
                </td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full ${SEMAFORO[i.estado].cls}`}>
                    <span className={`w-2 h-2 rounded-full ${SEMAFORO[i.estado].dot}`} />
                    {SEMAFORO[i.estado].label}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pendências */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <h3 className="font-bold text-slate-900 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-600" /> Atividades em atraso ({pendentes.length})
          </h3>
          {pendentes.length === 0 ? (
            <p className="text-sm text-slate-500 mt-3">Sem atividades em atraso.</p>
          ) : (
            <ul className="mt-3 divide-y divide-slate-100">
              {pendentes.map((a) => (
                <li key={a.id} className="py-2.5 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {a.id} · {a.titulo}
                    </p>
                    <p className="text-xs text-slate-500">
                      {a.responsaveis.map((r) => ROLES[r]).join(" / ")} · {a.quando}
                    </p>
                  </div>
                  <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${STATUSES[estadoDe(a.id)].cls}`}>
                    {STATUSES[estadoDe(a.id)].label}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Conclusão por responsável */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <h3 className="font-bold text-slate-900">Conclusão por responsável</h3>
          <ul className="mt-4 space-y-3">
            {porResponsavel.map(({ r, total, feitas }) => {
              const pct = Math.round((feitas / total) * 100);
              return (
                <li key={r}>
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-slate-700">{ROLES[r]}</span>
                    <span className="text-slate-500">
                      {feitas}/{total} · {pct}%
                    </span>
                  </div>
                  <div className="mt-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-teal-500 rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
