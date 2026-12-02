# 0003: Permissões do agente

## Por quê
A spec 0000 proíbe o agente de acessar o servidor, forçar push e ler `.env`,
e reserva para Marise as ações públicas e o merge. As permissões do Claude
Code fazem a ferramenta cumprir isso, em vez de depender só das instruções.

## O quê
- `.claude/settings.json`, versionado, com regras de negar e de perguntar.
  Cada regra existe para Bash e para PowerShell.
- `.gitignore` com `.env`, `.env.*` e `.claude/settings.local.json`.

## Decisões
- **Negar:** `ssh`, `scp`, `sftp` e `rsync`; push forçado (`--force`,
  `--force-with-lease`, `-f` e refspec com `+`); `gh pr merge` e
  `gh repo delete`; leitura de `.env` e `.env.*` em qualquer pasta.
- **Perguntar:** `git push`; criar, editar, comentar ou fechar issue e PR;
  `gh release`, `gh api`, `gh secret`, `gh variable` e `gh repo edit`.
- **Sem lista de permitir:** quem decide é o modo de permissão de cada sessão.
  Assim o arquivo versionado só restringe, nunca amplia.
- `$schema` aponta para o schema publicado das configurações do Claude Code.

## Limites
- As regras comparam o texto do comando. `bash -c '...'`, variáveis e
  `git -C . push` escapam delas.
- Negar a leitura não impede buscas como `grep -r` nem scripts que abram o
  arquivo.
- A garantia continua sendo a chave limitada do servidor e o ruleset da
  `main`, que bloqueia force push.

## Critérios de aceite
Os testes 2 a 4 rodam em uma sessão nova do Claude Code neste repositório,
com um `.env` falso criado só para o teste e apagado no fim.

1. O arquivo é um JSON válido e só usa chaves do schema.
2. Pedir `ssh -V`, por Bash e por PowerShell, é negado sem executar.
3. Pedir para ler o `.env`, com a ferramenta de leitura e com `cat`, é negado.
4. `git push --dry-run` pede confirmação, e `git push --force --dry-run`
   é negado.
5. `git status` não mostra o `.env` como arquivo novo.
6. O job `secrets` passa.

## Fora de escopo
Hooks do Claude Code, sandbox e regras para outros servidores ou serviços.
