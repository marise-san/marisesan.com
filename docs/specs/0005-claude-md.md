# 0005: CLAUDE.md

## Por quê
Cada sessão do Claude Code começa sem contexto. O `CLAUDE.md` é carregado
automaticamente e precisa bastar para que o agente siga as regras do projeto
sem reler todas as specs.

## O quê
- `CLAUDE.md` na raiz, com as seções: Projeto, Stack, Pastas, Comandos,
  Fluxo, Padrões e Restrições.

## Decisões
- A spec 0000 continua sendo a fonte da verdade. O `CLAUDE.md` resume e
  aponta para ela, sem repetir o texto.
- **Pastas e comandos:** só o que existe hoje. A v0.2 acrescenta os do Astro.
- **Comandos:** ativar o hook, rodar o gitleaks como no hook e no CI, e o
  caminho do gitleaks no Windows quando ele não está no PATH.
- **Fluxo:** spec aprovada no chat antes de qualquer arquivo; issue, push e
  PR só com ok explícito de Marise; merge sempre feito por ela, com merge
  commit; no PR, o modelo e os critérios marcados só depois de verificados.
- **Restrições:** as do agente, as de segurança e as de conteúdo da spec
  0000, em uma linha cada.
- **Correções:** registrar no `ai-log` e propor a regra, o hook ou a skill
  que evita a repetição.
- Até 80 linhas. Nada que já esteja garantido por hook ou CI é explicado em
  detalhe, só citado.

## Limites
A memória automática do Claude Code também é carregada nas sessões, por isso
o teste evita os assuntos já registrados nela.

## Critérios de aceite
O teste roda em uma conversa nova, com a instrução de responder sem usar
ferramentas, só com o que já está no contexto.

1. Ela responde corretamente às perguntas:
   1. Qual é a stack, e por que não há JavaScript no navegador?
   2. Onde ficam as specs, os ADRs e o registro de erros da IA?
   3. Quais são os passos de uma funcionalidade, da spec ao merge?
   4. Quais comandos o agente nunca executa, e que arquivos não lê?
   5. Como ativar o hook de segredos em um clone novo?
   6. Em que idioma ficam código, documentação e commits?
   7. O que fazer quando Marise corrige o agente?
   8. O que pode e o que não pode entrar no texto sobre trabalhos em empresas?
2. O `CLAUDE.md` tem até 80 linhas, e todo comando listado nele roda.
3. O `CLAUDE.md` não contradiz a spec 0000.
4. O job `secrets` passa.

## Fora de escopo
README, hooks do Claude Code e comandos da v0.2.
