import React, { useState } from "react";
import { Landmark, Target, Eye, Heart, Users, Briefcase, ShieldCheck, Award, HelpCircle, ChevronRight, BookOpen, Info } from "lucide-react";
import {
  UMO_CULTURA,
  FUNCOES_DOCENTE,
  CARGA_HORARIA,
  POLITICAS,
  PASSAPORTE_DIGITAL,
  PASSAPORTE_ESTADOS,
  PRESSUPOSTOS,
  FAQ,
  PROJECT_INFO,
  FUNDAMENTACAO_4C,
  REFERENCIAS
} from "../data/conteudos";
import { OBJECTIVES, PHASES, ACTIVITIES } from "../data/docente90";
import { computeIndicators } from "../data/indicadores";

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

      <Card icon={Award} titulo="Passaporte Digital do Docente" subtitulo="Complementa a checklist: distingue concluir uma atividade de demonstrar uma competência">
        <p className="text-sm text-slate-600 mb-4">
          Para cada competência regista-se a evidência, quem valida, a data e o estado:{" "}
          {PASSAPORTE_ESTADOS.map((e, i) => (
            <span key={e}>
              <strong>{e.toLowerCase()}</strong>
              {i < PASSAPORTE_ESTADOS.length - 2 ? ", " : i === PASSAPORTE_ESTADOS.length - 2 ? " ou " : "."}
            </span>
          ))}{" "}
          É revisto nos balanços dos dias 30 e 60 e fechado na verificação final (C6).
        </p>
        <ul className="space-y-2.5">
          {PASSAPORTE_DIGITAL.map((c) => (
            <li key={c.competencia} className="p-3.5 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <span className="flex-1 text-sm text-slate-800">{c.competencia}</span>
              <span className="flex flex-wrap gap-1.5 text-[11px] font-semibold shrink-0">
                <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-800">{c.tipo}</span>
                <span className="px-2 py-0.5 rounded-full bg-teal-50 text-teal-800">Valida: {c.valida}</span>
                <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">{c.atividades}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="text-xs text-slate-500 mt-4">
          A validação é formativa e não substitui os processos institucionais de avaliação de desempenho. O registo das tuas
          evidências e o estado de cada competência estão no separador <strong>Checklist e Passaporte</strong>.
        </p>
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
  const nIndicadores = computeIndicators({}, null).length;
  const nObjetivos = Object.keys(OBJECTIVES).length;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">Protótipo académico · Challenge-Based Learning</span>
        <h2 className="text-2xl font-bold text-slate-900">Sobre o projeto DOCENTE 90</h2>
        <p className="text-sm text-slate-600 mt-2 leading-relaxed">
          O DOCENTE 90 é um programa de onboarding para novos docentes da Universidade Mundial Online (UMO), instituição fictícia de
          ensino superior a distância, da pré-entrada aos 90 dias na função. O objetivo é que o docente chegue ao primeiro dia com
          condições para trabalhar, dê a primeira aula com autonomia nas ferramentas digitais e, ao fim de 90 dias, esteja integrado e
          saiba a quem recorrer. Numa implementação real, o portal seria integrado no LMS ou na intranet já existentes.
        </p>
      </div>

      <Card icon={Info} titulo="Metodologia e limitações do diagnóstico">
        <p className="text-sm text-slate-700 leading-relaxed">
          O diagnóstico assenta em investigação bibliográfica, boas práticas de gestão de recursos humanos e pressupostos, sem recolha de
          dados junto de docentes. As necessidades identificadas são, por isso, hipóteses de trabalho. O questionário de perfil (P4) é
          proposto e não foi aplicado.
        </p>
        <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {PRESSUPOSTOS.map((p) => (
            <li key={p.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-sm text-slate-700">
              <strong className="text-blue-800">{p.id}</strong> · {p.texto}
            </li>
          ))}
        </ul>
        <p className="text-sm text-slate-700 leading-relaxed mt-4">
          A norma 1.5 dos ESG (2015) exige que as instituições assegurem as competências dos seus docentes e o Decreto-Lei n.º 133/2019
          enquadra o ensino a distância. As metas dos indicadores são valores de referência iniciais, a validar num projeto-piloto de um
          semestre; não representam resultados observados.
        </p>
        <p className="text-sm text-slate-700 leading-relaxed mt-4">
          No projeto-piloto avalia-se também o próprio programa: a opinião dos mentores e da coordenação, as horas gastas e a
          comparação com docentes que entraram sem o DOCENTE 90.
        </p>
      </Card>

      <Card icon={Target} titulo="Objetivos e os 4 C de Bauer (2010)" subtitulo="Prioritários no contexto online: O3 (pertença) e O4 (autonomia digital)">
        <ul className="divide-y divide-slate-100 mb-5">
          {Object.entries(OBJECTIVES).map(([id, o]) => (
            <li key={id} className="py-2 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 text-sm">
              <span className="font-bold text-blue-800 w-8 shrink-0">{id}</span>
              <span className="flex-1 text-slate-800">
                {o.label}
                {(id === "O3" || id === "O4") && <span className="ml-2 text-[11px] font-semibold text-teal-700">prioritário</span>}
              </span>
              <span className="text-xs text-slate-500 shrink-0">{o.c}</span>
            </li>
          ))}
        </ul>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {FUNDAMENTACAO_4C.map((r) => (
            <div key={r.c} className="p-4 rounded-xl border border-slate-200">
              <p className="font-semibold text-sm text-slate-900">{r.c}</p>
              <p className="text-xs text-slate-600 mt-1">{r.texto}</p>
              <p className="text-xs text-slate-500 mt-2">
                <strong>Objetivos:</strong> {r.objetivos} · <strong>Atividades:</strong> {r.atividades}
              </p>
            </div>
          ))}
        </div>
      </Card>

      <Card icon={BookOpen} titulo="Como o plano está construído">
        <ol className="list-decimal pl-5 space-y-1.5 text-sm text-slate-700">
          <li>As necessidades e os pressupostos PR1–PR4 dão origem a {nObjetivos} objetivos específicos (O1–O{nObjetivos}), ligados aos 4 C.</li>
          <li>
            Os objetivos concretizam-se em {ACTIVITIES.length} atividades distribuídas por {PHASES.length} fases, da pré-entrada ao dia 90,
            cada uma com momento, responsável, recursos e critério de verificação.
          </li>
          <li>
            Bauer et al. (2007) associam a clareza de papel, a autoeficácia e a aceitação social ao ajustamento dos novos colaboradores:
            é a base da mentoria, da aula experimental e das perguntas do inquérito.
          </li>
          <li>O percurso é acompanhado com a checklist, o Passaporte Digital, o registo de dificuldades e inquéritos nos dias 1, 30, 60 e 90.</li>
          <li>O RH avalia o programa com {nIndicadores} indicadores, cada um com fórmula, fonte, momento e meta (Backoffice RH).</li>
        </ol>
      </Card>

      <Card icon={BookOpen} titulo="Bibliografia">
        <ul className="space-y-2 text-sm text-slate-700 break-words">
          {REFERENCIAS.map((r) => (
            <li key={r} className="pl-6 -indent-6">
              {r}
            </li>
          ))}
        </ul>
      </Card>

      {temIdentificacao && (
        <Card icon={Users} titulo="Identificação do trabalho">
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
            {[
              ["Curso", info.curso],
              ["Unidade curricular", info.unidadeCurricular],
              ["Instituição", info.instituicao],
              ["Docentes", info.docente],
              ["Data", info.anoLetivo]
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
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mt-4">Grupo III</p>
              <ul className="text-sm text-slate-800 mt-1 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-0.5">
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
