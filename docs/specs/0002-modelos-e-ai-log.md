# 0002: Modelos de spec e de PR, e registro de erros da IA

## Por quê
Cada funcionalidade nasce de uma spec e chega por PR. Modelos mantêm o
formato igual entre elas. O registro de erros da IA precisa existir antes
da próxima correção, para não depender de registros retroativos.

## O quê
- `docs/specs/modelo.md`: modelo de spec com Por quê, O quê, Critérios de
  aceite e Fora de escopo, e as seções opcionais Decisões e Limites.
- `.github/pull_request_template.md`: issue fechada, spec, o que muda,
  verificação e uma lista de conferência.
- `docs/ai-log.md`: formato das entradas e nenhum registro.

## Decisões
- Cada entrada do `ai-log` tem data, erro, como foi pego e o que passou a
  evitá-lo, com link para a regra, o hook ou o commit.
- Uma entrada sem prevenção fica marcada como pendente, sem inventar regra.
- Contam as correções feitas a partir de 2026-12-01. Nada anterior entra.
- A lista do PR cobre: spec aprovada antes do código, nada de segredos ou
  infraestrutura, e correções da IA registradas no `ai-log`.
- Não haverá modelo de issue: as issues seguem curtas e apontam para a spec.

## Critérios de aceite
1. Um PR aberto neste repositório já vem com o modelo preenchido.
2. A spec 0003 é escrita a partir de `docs/specs/modelo.md`.
3. O `ai-log` explica o formato e não tem nenhuma entrada.
4. O job `secrets` passa.

## Fora de escopo
Permissões do agente, `CLAUDE.md` e modelo de issue.
