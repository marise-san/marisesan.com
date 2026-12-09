# marisesan.com

## Projeto
Site pessoal e portfólio de Marise Santana, em português (raiz) e inglês
(`/en/`). O repositório público também é portfólio: mostra o processo com
specs, PRs, hooks e CI. Fonte da verdade: `docs/specs/0000-projeto.md`.
Marcos v0.1 a v1.0 descritos lá; entregue só o marco em andamento.

## Stack
Astro estático, TypeScript strict e zero JavaScript no navegador (JSON-LD é
a única exceção). Motivos e alternativas: `docs/adr/0001-stack.md`. Qualquer
script exige um novo ADR. Node 26 e npm; dependências em versões exatas.
TypeScript 6 (o `@astrojs/check` ainda não aceita o 7). Prettier só no
código; Markdown não é formatado.

## Pastas
- `src/pages/`: rotas, uma por idioma (`/` e `/en/`), com poucas linhas cada;
  `tokens.css.ts` gera as variáveis CSS; `sitemap.xml.ts` e `robots.txt.ts`
  geram o sitemap e o robots; `favicon.svg.ts` gera o favicon dos tokens.
- `src/views/`: a montagem de cada página, compartilhada pelos dois idiomas.
- `src/content/`: textos do site, um YAML por idioma (`home/pt-br.yaml` e
  `home/en.yaml`); o esquema está em `src/content.config.ts`. Campo ausente
  ou item sem par no outro idioma quebra o build. Textos vêm de Marise ou
  são revisados por ela.
- `src/i18n/`: idiomas, rota equivalente no outro idioma e rótulos da
  interface (`ui.ts`), com um tipo único: rótulo faltando quebra o `check`.
- `src/layouts/`: `Base.astro`, com fontes, variáveis, estilos base,
  cabeçalho com troca de idioma e rodapé.
- `src/components/`: componentes. `clip-path` corta o anel de foco: não usar
  em elemento focável nem em volta dele sem desenhar o anel por dentro.
- `src/design/`: tokens (`tokens.ts`: cor, fonte, escala tipográfica,
  espaçamento, forma e efeitos), cálculo de contraste e configuração de
  fontes do Astro (`fonts.ts`). O visual muda só em `tokens.ts`; fora de
  `src/design/`, nada de cor literal, só as variáveis dos semânticos.
- `scripts/`: checagens do build (`check-contrast.ts`, `check-tokens.mjs`,
  `check-no-js.mjs`, `check-confidential.mjs`, `check-seo.mjs`) e geração
  da imagem de compartilhamento (`og-image.ts`).
- `docs/specs/`: uma spec por funcionalidade (`NNNN-nome.md`); modelo em
  `docs/specs/modelo.md`.
- `docs/adr/`: decisões questionáveis.
- `docs/ai-log.md`: erros reais da IA e o que passou a evitá-los.
- `.githooks/`: hook de pre-commit com gitleaks.
- `.github/`: workflows `ci` (com os jobs `lighthouse` e `deploy`) e
  `secrets`, e modelo de PR.
- `lighthouserc.json`: páginas medidas e notas mínimas do Lighthouse.
- `.claude/settings.json`: permissões do agente e hooks.
- `.claude/hooks/`: formata cada arquivo editado com o Prettier e, ao fim do
  turno com código editado, roda `npm run check`; erro volta ao agente.

## Comandos
- Instalar: `npm ci`. Desenvolver: `npm run dev`. Build: `npm run build`
  (falha com par de cores abaixo do contraste mínimo, cor literal fora de
  `src/design/`, JavaScript no `dist/` ou IP, e-mail, porta, domínio
  interno ou caminho de servidor no `dist/`, página sem metadados ou
  sitemap e robots incoerentes com as páginas e com `SITE_INDEX`).
- Indexação: o build gera `noindex` em todas as páginas, a menos que
  `SITE_INDEX=true`; só o build de produção (v1.0) usa a variável. O
  `robots.txt` sempre permite o rastreio, para o `noindex` ser lido.
- Imagem de compartilhamento: `npm run og` regera `public/og.png` com Edge
  ou Chrome headless; rodar quando o visual mudar e versionar o PNG.
- Lighthouse: `npm run lighthouse`, depois do build, mede as quatro páginas
  (mobile, mediana de três execuções) e falha abaixo das notas mínimas:
  desempenho 95; acessibilidade, boas práticas e SEO 100. `is-crawlable`
  é pulado porque o `noindex` do teste é proposital. No Windows, apontar
  `CHROME_PATH` para o Chrome (o Edge não abre pelo launcher). Relatórios
  em `.lighthouseci/`, fora do Git.
- Deploy de teste: cada push na `main` publica o `dist/` aprovado em
  `novo.marisesan.com` (job `deploy`, depois de `ci` e `lighthouse`) e
  confere HTTPS e `noindex`. Endereço, porta, usuário, chave e
  `known_hosts` ficam só nos secrets do environment `test`; no servidor, a
  chave só roda `rrsync` na pasta do site. O agente não cadastra nem lê
  esses valores. Rollback de versão: PR de revert.
- Tipos: `npm run check`. Formatação: `npm run format` e
  `npm run format:check`.
- Ativar o hook em um clone novo: `git config core.hooksPath .githooks`
- Verificar o stage como o hook: `gitleaks git --pre-commit --staged --redact`
- Verificar o histórico como o CI: `gitleaks git --redact .`
- Se o gitleaks não estiver no PATH da sessão (Windows, instalado pelo winget
  depois que o terminal foi aberto), no Bash:
  `export PATH="$(cygpath -u "$LOCALAPPDATA")/Microsoft/WinGet/Packages/Gitleaks.Gitleaks_Microsoft.Winget.Source_8wekyb3d8bbwe:$PATH"`

## Fluxo
1. Mostrar a spec no chat, a partir do modelo, e esperar a aprovação de
   Marise antes de criar qualquer arquivo ou issue.
2. Issue, só com ok explícito.
3. Branch; a spec é o primeiro commit, a implementação vem depois.
4. Push e PR só com ok explícito, usando o modelo de PR. Marcar um critério
   só depois de verificá-lo.
5. CI verde. Merge sempre feito por Marise, com merge commit (sem squash).
6. Cada marco termina com uma tag, também com ok explícito.

O ok vale para a funcionalidade em que foi dado, não para as seguintes.

## Padrões
- Documentação, specs e commits em português; código em inglês; README com
  resumo em inglês.
- Commits convencionais, com `Co-Authored-By` do Claude quando houver.
- Specs com até uma página: por quê, o quê, critérios de aceite.
- Processo proporcional: skill, subagente ou ADR só quando a tarefa se
  repete ou a decisão é questionável.
- O que pode ser verificado por máquina vai para hook ou CI.
- Nada de configuração que não roda.
- Apontar conflitos entre um pedido e a spec 0000 antes de implementar.
- Ao ser corrigido: registrar em `docs/ai-log.md` e propor a regra, o hook
  ou a skill que evita a repetição.

## Restrições
- Nunca executar `ssh`, `scp`, `sftp`, `rsync`, force push nem `gh pr merge`,
  e nunca ler `.env`. Nunca executar comandos no servidor: mostrar o comando,
  o efeito e o rollback para Marise executar.
- Repositório público, commits permanentes: sem segredos, IP, usuário,
  portas, caminhos do servidor, topologia ou nomes de outros serviços. A
  infraestrutura e outros projetos de Marise não entram em arquivo, commit,
  issue ou PR.
- Histórico sem reescrita. Segredo vazado: revogar e avisar Marise.
- Trabalhos em empresas: só arquitetura e decisões; sem código, comandos
  internos, nomes de colegas ou detalhes operacionais.
- Tom de currículo: fatos e verbos concretos, sem slogans nem autopromoção.
- Números só do build, do CI ou informados por Marise.
- Actions de terceiros fixadas por SHA, com permissões mínimas.
- Mudança de configuração no GitHub (ruleset, ajustes do repositório): partir
  do JSON atual devolvido pela API, mostrar o comando a Marise antes e
  comparar o antes e o depois campo a campo.
