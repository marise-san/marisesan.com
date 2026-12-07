# 0008: Hooks do Claude Code

## Por quê
Formatação e tipos podem ser verificados por máquina. Com hooks, o agente
corrige na hora o que o CI só pegaria depois do push.

## O quê
- `.claude/hooks/format.mjs`: roda depois de cada `Edit` ou `Write`. Formata
  o arquivo editado com o Prettier e marca que há checagem de tipos
  pendente.
- `.claude/hooks/typecheck.mjs`: roda ao fim do turno. Se houver checagem
  pendente, roda o `npm run check`; se falhar, impede o encerramento e
  devolve o erro ao agente.
- `.claude/settings.json` com os dois hooks, sem mudar as permissões.
- `CLAUDE.md` e README citando os hooks.

## Decisões
- **Scripts em Node:** o Node já é requisito do projeto e roda igual no
  Windows e no CI; um script de shell dependeria do Git Bash.
- **Checagem só quando há código editado:** o hook de edição grava uma marca
  em `node_modules/.cache/`, que já é ignorada pelo git. Turnos só de
  conversa não pagam os ~6 s do `astro check`.
- **Sem loop infinito:** se o agente já voltou uma vez por causa do hook e
  os tipos ainda falham, o turno encerra e a marca continua. A checagem
  roda de novo no próximo turno, e o CI barra o PR.
- **Arquivos ignorados pelo Prettier** (Markdown, lockfile, `dist/`) não são
  formatados nem marcam checagem.
- Erro do Prettier (arquivo com sintaxe inválida) também volta ao agente.

## Limites
Os hooks só veem edições feitas com `Edit` e `Write`. Arquivos alterados por
comando de shell não passam por eles; o CI da 0009 cobre esse caso.

## Critérios de aceite
1. Em uma sessão nova, editar um `.ts` ou `.astro` com formatação errada
   deixa o arquivo formatado ao fim da edição.
2. Editar um `.md` não altera a formatação dele.
3. Um erro de tipo proposital impede o fim do turno, e o agente recebe a
   mensagem do `astro check`; o arquivo é removido depois do teste.
4. Um turno sem edição de código termina sem rodar o `astro check`.
5. Os scripts passam no `npm run format:check` e no `npm run check`.
6. O job `secrets` passa.

## Fora de escopo
Workflow de CI, checagem de contraste e de zero JavaScript.
