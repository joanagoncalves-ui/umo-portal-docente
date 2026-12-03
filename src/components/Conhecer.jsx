import React, { useState } from "react";
import { Landmark, Target, Eye, Heart, Users, Briefcase, ShieldCheck, Award, HelpCircle, ChevronRight, BookOpen, Info } from "lucide-react";
import {
  UMO_CULTURA,
  FUNCOES_DOCENTE,
  CARGA_HORARIA,
  POLITICAS,
  PASSAPORTE_DIGITAL,
  FAQ,
  PROJECT_INFO,
  FUNDAMENTACAO_4C,
  REFERENCIAS
} from "../data/conteudos";
import { OBJECTIVES, PHASES, ACTIVITIES } from "../data/docente90";

function Card({ icon: Icon, titulo, subtitulo, children }) {
  return (
    <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">{titulo}</h3>
          {subtitulo && <p className="text-xs text-slate-500">{subtitulo}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

// ---------------------------------------------------------------------------
// Separador "Conhecer a UMO": cultura, funções, políticas, Passaporte, FAQ
// ---------------------------------------------------------------------------
export default function ConhecerUMO({ onOpenResources }) {
  const [aberta, setAberta] = useState(null);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900">Conhecer a UMO</h2>
        <p className="text-sm text-slate-500 mt-1">
          Quem somos, como ensinamos, o que se espera de ti e as regras que todos cumprimos. Complementa o manual de acolhimento (P2) e a sessão institucional do dia 1 (D2).
        </p>
      </div>

      <Card icon={Landmark} titulo="Missão, visão e valores" subtitulo="Cultura da Universidade Mundial Online">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
            <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700 flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5" /> Missão
            </p>
            <p className="text-sm text-slate-800 mt-1">{UMO_CULTURA.missao}</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
            <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700 flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5" /> Visão
            </p>
            <p className="text-sm text-slate-800 mt-1">{UMO_CULTURA.visao}</p>
          </div>
        </div>
        <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700 flex items-center gap-1.5 mt-5">
          <Heart className="w-3.5 h-3.5" /> Valores
        </p>
        <ul className="mt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {UMO_CULTURA.valores.map((v) => (
            <li key={v.nome} className="p-3.5 rounded-xl border border-slate-200">
              <p className="font-semibold text-sm text-slate-900">{v.nome}</p>
              <p className="text-xs text-slate-600 mt-0.5">{v.texto}</p>
            </li>
          ))}
        </ul>
      </Card>

      <Card icon={BookOpen} titulo="Modelo pedagógico online" subtitulo="Como se ensina na UMO">
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
          {UMO_CULTURA.modeloPedagogico.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </Card>

      <Card icon={Users} titulo="Quem é quem" subtitulo="Estrutura e papéis no teu onboarding">
        <ul className="divide-y divide-slate-100">
          {UMO_CULTURA.estrutura.map((e) => (
            <li key={e.orgao} className="py-2.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
              <span className="sm:w-56 shrink-0 font-semibold text-sm text-slate-900">{e.orgao}</span>
              <span className="text-sm text-slate-600">{e.papel}</span>
            </li>
          ))}
        </ul>
        <p className="text-xs text-slate-500 mt-3">Os nomes e e-mails estão no separador Comunidade.</p>
      </Card>

      <Card icon={Briefcase} titulo="As tuas funções" subtitulo="O que se espera de um docente da UMO">
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
          {FUNCOES_DOCENTE.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <p className="mt-4 p-3.5 rounded-xl bg-blue-50/60 border border-blue-100 text-sm text-slate-700">
          <strong>Carga horária:</strong> {CARGA_HORARIA}
        </p>
      </Card>

      <Card icon={ShieldCheck} titulo="Políticas obrigatórias" subtitulo="Apresentadas pelo RH no dia 1 (D5), com declaração de tomada de conhecimento">
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {POLITICAS.map((p) => (
            <li key={p.nome} className="p-4 rounded-xl border border-slate-200">
              <p className="font-semibold text-sm text-slate-900">{p.nome}</p>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">{p.texto}</p>
            </li>
          ))}
        </ul>
        <button onClick={onOpenResources} className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900">
          Ver o documento "Políticas institucionais" em Recursos <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </Card>

      <Card icon={Award} titulo="Passaporte Digital" subtitulo="Competências a validar até ao dia 90 (revisto em M5, C4 e C6)">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-[11px] uppercase tracking-wider text-slate-500">
              <tr>
                <th className="py-2 pr-4">Competência</th>
                <th className="py-2">Onde se trabalha</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {PASSAPORTE_DIGITAL.map((c) => (
                <tr key={c.competencia}>
                  <td className="py-2 pr-4 text-slate-800">{c.competencia}</td>
                  <td className="py-2 text-slate-500 whitespace-nowrap">{c.atividades}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card icon={HelpCircle} titulo="Perguntas frequentes" subtitulo="As mesmas respostas que o Assistente dá">
        <ul className="divide-y divide-slate-100">
          {FAQ.map((f, i) => (
            <li key={f.pergunta}>
              <button
                onClick={() => setAberta(aberta === i ? null : i)}
                aria-expanded={aberta === i}
                className="w-full py-3 flex items-center justify-between gap-3 text-left"
              >
                <span className="text-sm font-semibold text-slate-900">{f.pergunta}</span>
                <ChevronRight className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${aberta === i ? "rotate-90" : ""}`} />
              </button>
              {aberta === i && <p className="pb-3 text-sm text-slate-600 leading-relaxed">{f.resposta}</p>}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

// ---------------------------------------------------------------------------
// "Sobre o projeto": fundamentação do trabalho académico
// ---------------------------------------------------------------------------
export function SobreProjeto() {
  const info = PROJECT_INFO;
  const temIdentificacao =
    info.unidadeCurricular || info.curso || info.instituicao || info.docente || info.anoLetivo || info.grupo.length > 0;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">Protótipo académico</span>
        <h2 className="text-2xl font-bold text-slate-900">Sobre o projeto DOCENTE 90</h2>
        <p className="text-sm text-slate-600 mt-2 leading-relaxed">
          O DOCENTE 90 é uma proposta de programa de onboarding para novos docentes de uma universidade 100% online fictícia, a
          Universidade Mundial Online (UMO). Este portal mostra o plano em funcionamento: o percurso do docente, a agenda do dia 1, a
          mentoria, os inquéritos de balanço e o painel de indicadores do RH.
        </p>
      </div>

      <Card icon={Info} titulo="Como o plano está construído">
        <ol className="list-decimal pl-5 space-y-1.5 text-sm text-slate-700">
          <li>
            O enquadramento teórico é o modelo dos 4 C de Bauer (2010): Compliance, Clarification, Culture e Connection.
          </li>
          <li>
            Os 4 C traduzem-se em {Object.keys(OBJECTIVES).length} objetivos específicos (O1–O{Object.keys(OBJECTIVES).length}).
          </li>
          <li>
            Os objetivos concretizam-se em {ACTIVITIES.length} atividades distribuídas por {PHASES.length} fases, da pré-entrada ao dia 90,
            cada uma com prazo, responsável, recursos e critério de verificação.
          </li>
          <li>
            O acompanhamento faz-se com uma checklist com evidências, o registo de dificuldades na mentoria e inquéritos nos dias 1, 30, 60 e
            90.
          </li>
          <li>O RH avalia o programa com 8 indicadores, cada um com fórmula, fonte, momento e meta (Backoffice RH).</li>
        </ol>
      </Card>

      <Card icon={Target} titulo="Os 4 C no DOCENTE 90">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-[11px] uppercase tracking-wider text-slate-500">
              <tr>
                <th className="py-2 pr-4">Dimensão</th>
                <th className="py-2 pr-4">Objetivos</th>
                <th className="py-2 pr-4">Atividades principais</th>
                <th className="py-2">Foco</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {FUNDAMENTACAO_4C.map((r) => (
                <tr key={r.c}>
                  <td className="py-2 pr-4 font-semibold text-slate-900 whitespace-nowrap">{r.c}</td>
                  <td className="py-2 pr-4 text-slate-600 whitespace-nowrap">{r.objetivos}</td>
                  <td className="py-2 pr-4 text-slate-600">{r.atividades}</td>
                  <td className="py-2 text-slate-600">{r.texto}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card icon={BookOpen} titulo="Referências">
        <ul className="space-y-2 text-sm text-slate-700">
          {REFERENCIAS.map((r) => (
            <li key={r} className="pl-6 -indent-6">
              {r}
            </li>
          ))}
        </ul>
      </Card>

      {temIdentificacao && (
        <Card icon={Users} titulo="Identificação do trabalho">
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {[
              ["Unidade curricular", info.unidadeCurricular],
              ["Curso", info.curso],
              ["Instituição", info.instituicao],
              ["Docente", info.docente],
              ["Ano letivo", info.anoLetivo]
            ]
              .filter(([, v]) => v)
              .map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{k}</dt>
                  <dd className="text-slate-800">{v}</dd>
                </div>
              ))}
          </dl>
          {info.grupo.length > 0 && (
            <>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mt-4">Grupo</p>
              <ul className="text-sm text-slate-800 mt-1 space-y-0.5">
                {info.grupo.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
            </>
          )}
        </Card>
      )}
    </div>
  );
}
