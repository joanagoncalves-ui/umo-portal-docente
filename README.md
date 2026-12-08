# DOCENTE 90 · Portal do Docente (UMO)

Protótipo académico do programa de onboarding DOCENTE 90 para novos docentes da Universidade Mundial Online (instituição fictícia).

## O que a aplicação mostra

- **O Meu Percurso**: as 26 atividades do plano (P1–C7) organizadas nas 5 fases, cada uma com quando, responsável, objetivo (O1–O7), recursos e verificação. A checklist regista o estado (Por fazer, Em curso, Concluído), a data e a evidência, assinala atrasos e filtra por responsável.
- **Dia X de 90**: a partir da data de entrada, o portal mostra o dia do percurso, a fase atual e as próximas tarefas.
- **Registo de dificuldades**: dificuldade, ação, responsável e prazo (mentoria M4/C1).
- **Inquérito de balanço**: Dia 1, 30, 60 e 90, escala 1–5.
- **Checklist e Passaporte**: checklist de acompanhamento da secção 5 (Ref., tarefa, responsável, estado/data, pendências e medidas), imprimível, e Passaporte Digital da secção 4.6 (evidência, quem valida, data e estado por competência). O docente regista as evidências; a validação faz-se no Backoffice RH.
- **Conhecer a UMO**: missão, visão e valores, modelo pedagógico, quem é quem, funções do docente, políticas obrigatórias (RGPD, ética, propriedade intelectual, segurança informática), Passaporte Digital e perguntas frequentes.
- **Sobre o projeto** (rodapé e ecrã inicial): enquadramento nos 4 C de Bauer, construção do plano, referências e identificação do trabalho.
- **Recursos**: documentos ilustrativos alojados no próprio portal, em `public/recursos/`.
- **Backoffice RH** (com código de acesso): Painel RH com os 8 indicadores do plano, metas e estado; edição dos textos das atividades; agenda, contactos e recursos.

Os dados do plano estão em `src/data/docente90.js`, os indicadores em `src/data/indicadores.js` e os conteúdos institucionais, as perguntas frequentes e a fundamentação em `src/data/conteudos.js`.

## Identificação do grupo

Preencher `PROJECT_INFO` em `src/data/conteudos.js` (UC, curso, docente, ano letivo, elementos do grupo). Enquanto estiver vazio, o bloco não aparece na página "Sobre o projeto".

## Repor os dados padrão

A agenda, os contactos e os recursos ficam gravados no Firestore. Depois de alterar os dados iniciais no código, entrar no Backoffice RH e carregar em **Repor Dados Padrão**. Isto substitui a agenda, os contactos, os recursos e os textos das atividades editados no Backoffice pela versão do código, e apaga registos antigos. O vídeo de boas-vindas mantém-se.

## Demonstração

No Backoffice RH, o botão **Carregar docente de demonstração (dia 35)** preenche um percurso realista (Prof.ª Sara Almeida) para mostrar o painel com dados.

## Código de acesso ao Backoffice

Por omissão é `docente90`. Para o alterar, definir a variável `VITE_ADMIN_CODE` nas definições do projeto na Vercel.

O código só impede o acesso pela interface. Para proteger os dados, as regras do Firestore devem limitar a escrita, por exemplo:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /umo_progress/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
    match /umo_surveys/{id} {
      allow create: if request.auth != null;
    }
    match /{col}/{id} {
      allow read: if true;
      allow write: if false; // conteúdos geridos apenas a partir da consola
    }
  }
}
```

Com esta regra, as edições feitas no Backoffice deixam de ser gravadas na nuvem. Para a apresentação, convém decidir se preferem proteger os dados ou manter a edição ao vivo.

## Desenvolvimento

```
npm install
npm run dev
```
