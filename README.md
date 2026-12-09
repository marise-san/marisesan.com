# marisesan.com

[![CI](https://github.com/marise-san/marisesan.com/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/marise-san/marisesan.com/actions/workflows/ci.yml)

Site pessoal e portfólio de Marise Santana, desenvolvedora de software
full-stack. O site apresenta trabalhos em três áreas (software, software com
IA e produtos de IA), em português e inglês.

O repositório também faz parte do portfólio. Ele mostra um projeto conduzido
desde o início com contexto para agentes de código, specs, padrões e
verificação automatizada. O desenvolvimento é feito com Claude Code: a IA
escreve a maior parte do código; decisões, conteúdo, padrões, revisão e
verificação são de Marise.

*English summary [below](#english-summary).*

## Estado atual
Marco atual: v0.3 (Conteúdo e página inicial). A v0.1 entregou o contexto
do projeto, o processo e a varredura de segredos. A v0.2 trouxe o projeto
Astro, os hooks do agente, o CI, os tokens com checagem de contraste, as
fontes e a página do design system. A v0.3 traz a página inicial em
português e inglês, com textos em YAML validados por esquema, as áreas de
atuação e os trabalhos com diagramas em HTML e CSS, a checagem de
confidencialidade no build e o acabamento visual só com CSS, desligado com
movimento reduzido. Todos os marcos estão na
[spec do projeto](docs/specs/0000-projeto.md).

## Como o projeto é conduzido
1. Cada funcionalidade começa por uma spec curta em [`docs/specs/`](docs/specs/),
   escrita a partir do [modelo](docs/specs/modelo.md) e aprovada antes do código.
2. Uma issue registra a funcionalidade. Na branch, a spec é o primeiro commit.
3. O PR segue o [modelo de PR](.github/pull_request_template.md), com cada
   critério de aceite marcado só depois de verificado.
4. Com o CI verde e a revisão de Marise, o PR entra por merge commit, que
   preserva a spec antes do código no histórico.
5. Cada marco termina com uma tag.

Arquivos que orientam o trabalho:
- [`docs/specs/0000-projeto.md`](docs/specs/0000-projeto.md): escopo,
  restrições e marcos.
- [`CLAUDE.md`](CLAUDE.md): contexto carregado pelo agente em cada sessão.
- [`.claude/settings.json`](.claude/settings.json): o que o agente não pode
  executar ou ler, e o que precisa de confirmação.
- [`docs/adr/`](docs/adr/): decisões questionáveis, como a
  [stack](docs/adr/0001-stack.md).
- [`docs/ai-log.md`](docs/ai-log.md): erros reais da IA, como foram pegos e o
  que passou a evitá-los.

## Estrutura
| Caminho | Conteúdo |
|---|---|
| [`src/pages/`](src/pages/) | rotas em português (raiz) e inglês (`/en/`) |
| [`src/views/`](src/views/) | conteúdo das páginas, compartilhado pelos dois idiomas |
| [`src/i18n/`](src/i18n/) | idiomas e rótulos da interface |
| [`src/content/`](src/content/) | textos do site, um arquivo por idioma, validados contra um [esquema](src/content.config.ts) |
| [`src/layouts/`](src/layouts/) e [`src/components/`](src/components/) | layout base e componentes |
| [`src/design/`](src/design/) | tokens de design, cálculo de contraste e configuração de fontes |
| [`scripts/`](scripts/) | checagens do build |
| [`docs/specs/`](docs/specs/) | specs, uma por funcionalidade |
| [`docs/adr/`](docs/adr/) | registros de decisão |
| [`docs/ai-log.md`](docs/ai-log.md) | registro de erros da IA |
| [`.githooks/`](.githooks/) | hook de pre-commit |
| [`.github/`](.github/) | workflows de CI e modelo de PR |
| [`lighthouserc.json`](lighthouserc.json) | páginas medidas e notas mínimas do Lighthouse |
| [`.claude/`](.claude/) | permissões e hooks do agente |

## Como rodar
Requer Node 26 (versão em [`.nvmrc`](.nvmrc)).

| Comando | O que faz |
|---|---|
| `npm ci` | instala as dependências do lockfile |
| `npm run dev` | servidor local de desenvolvimento |
| `npm run build` | confere o contraste e as cores literais, gera o site estático em `dist/` e confere que não há JavaScript nem dados de infraestrutura e que toda página tem metadados; sem `SITE_INDEX=true`, as páginas saem com `noindex` |
| `npm run preview` | serve o build localmente |
| `npm run check` | checa os tipos |
| `npm run lighthouse` | mede o `dist/` com o Lighthouse e falha abaixo das notas mínimas (requer Chrome; no Windows, `CHROME_PATH`) |
| `npm run og` | regera a imagem de compartilhamento (`public/og.png`) com Edge ou Chrome headless |
| `npm run format` | formata o código com o Prettier |
| `npm run format:check` | confere a formatação sem alterar arquivos |

## Verificações
- **Hooks do agente:** cada arquivo editado pelo Claude Code é formatado com
  o [Prettier](.claude/hooks/format.mjs); ao fim de um turno com código
  editado, a [checagem de tipos](.claude/hooks/typecheck.mjs) roda e, se
  falhar, o agente precisa corrigir antes de encerrar.
- **Pre-commit:** o [hook](.githooks/pre-commit) roda o gitleaks no conteúdo
  em stage e barra o commit se encontrar um segredo ou se o gitleaks não
  estiver instalado. Para ativar em um clone:
  `git config core.hooksPath .githooks`
- **Contraste:** cada cor de texto, borda de controle ou foco declara nos
  [tokens](src/design/tokens.ts) os fundos em que é usada e o mínimo da WCAG
  2.2 (4,5:1 para texto, 3:1 para texto grande e interface). O
  `npm run build` começa pela [checagem](scripts/check-contrast.ts) e falha
  com o par, o valor e o mínimo.
- **Conteúdo:** o build falha se um arquivo de texto não seguir o
  [esquema](src/content.config.ts) ou se um idioma tiver um item sem par no
  outro.
- **Só tokens:** a [checagem](scripts/check-tokens.mjs) falha se um `.astro`
  ou `.css` fora de `src/design/` tiver cor literal (hex, `rgb()` ou
  `hsl()`); páginas e componentes usam só as variáveis dos tokens.
- **Zero JavaScript:** o `npm run build` termina com uma
  [checagem](scripts/check-no-js.mjs) que falha se o `dist/` tiver arquivo
  `.js`, `<script>` (exceto JSON-LD), atributo `on*` ou URL `javascript:`.
- **Confidencialidade:** outra [checagem](scripts/check-confidential.mjs)
  falha se o texto do `dist/` tiver IP, e-mail, host com porta, domínio
  interno ou caminho de servidor.
- **Metadados:** a [checagem](scripts/check-seo.mjs) falha se uma página
  ficar sem título, descrição, canonical, `hreflang`, Open Graph ou com a
  meta `robots` diferente do esperado: `noindex` por padrão, liberado só
  com `SITE_INDEX=true`. Também confere que o sitemap lista exatamente as
  páginas do build, com os pares de idioma, e que o `robots.txt` só anuncia
  o sitemap com `SITE_INDEX=true`.
- **Lighthouse:** o [Lighthouse CI](lighthouserc.json) mede as quatro
  páginas no perfil mobile, três vezes cada, e falha se a mediana ficar
  abaixo de 95 em desempenho ou de 100 em acessibilidade, boas práticas e
  SEO. A auditoria `is-crawlable` é pulada porque o `noindex` do teste é
  proposital e já é conferido pela checagem de metadados.
- **CI:** em cada PR e em cada push na `main`, dois workflows rodam. O
  [`ci`](.github/workflows/ci.yml) instala as dependências do lockfile e roda
  a formatação, os tipos e o build; depois, o job `lighthouse` refaz o build,
  roda o Lighthouse e guarda os relatórios como artefato do run. O
  [`secrets`](.github/workflows/secrets.yml) verifica todo o histórico com o
  gitleaks em versão e checksum fixos. O merge na `main` exige os três checks
  verdes.
- **Publicação de teste:** depois de cada merge, o job `deploy` publica em
  `novo.marisesan.com` o mesmo `dist/` que passou pelas checagens e confere
  que as páginas respondem com HTTPS e `noindex`. Os dados de acesso ficam
  só nos secrets de um environment restrito à `main`, e a chave do deploy só
  consegue gravar na pasta do site.

## Licença
O código, as configurações e a documentação do processo estão sob a
[licença MIT](LICENSE): a estrutura pode ser reutilizada.

Os dados pessoais e o conteúdo do site não estão cobertos pela MIT: textos de
apresentação e trajetória, currículo, fotos e identidade visual. Todos os
direitos reservados.

## English summary
Personal website and portfolio of Marise Santana, a full-stack software
developer, in Portuguese and English. The repository is part of the
portfolio: it shows a project run from the start with context for coding
agents, specs, standards and automated checks. Development is done with
Claude Code; the AI writes most of the code, while decisions, content,
standards, review and verification are Marise's.

Each feature starts from a short spec in [`docs/specs/`](docs/specs/),
approved before any code, and arrives through a pull request merged with a
merge commit. Each milestone ends with a tag. Project scope and milestones:
[`docs/specs/0000-projeto.md`](docs/specs/0000-projeto.md). Agent context:
[`CLAUDE.md`](CLAUDE.md). Stack decision: [`docs/adr/0001-stack.md`](docs/adr/0001-stack.md).
AI mistakes log: [`docs/ai-log.md`](docs/ai-log.md). Secrets are scanned with
gitleaks on pre-commit and in CI; CI also checks formatting, types and the
build, which fails if content breaks its schema or a language misses an item,
if a color pair is below the WCAG contrast minimum, if a
color is hard-coded outside the design tokens, if any JavaScript reaches
the output, if the output shows an IP, e-mail, port, internal domain or
server path, if a page lacks its metadata, or if the sitemap and robots.txt
do not match the built pages. Lighthouse CI then measures every page and
fails below 95 in performance or 100 in accessibility, best practices and
SEO. After each merge, the build that passed is published to
`novo.marisesan.com`, with a key that can only write to the site folder.
Pages are `noindex` unless the
build sets `SITE_INDEX=true`. The `/design-system/` page is generated from the tokens and shows
the calculated contrast of every color pair.

Current milestone: v0.3 (Content and home page). The site is a
static Astro build with strict TypeScript and no client-side JavaScript. The
home page, in Portuguese and English, comes from schema-validated YAML, with
work areas, diagrams in plain HTML and CSS, and CSS-only animations that are
turned off when the user prefers reduced motion. Fonts
are self-hosted from Fontsource packages (Latin subset, preloaded, with
metric-adjusted fallbacks). Run
it with `npm ci` and `npm run dev` (Node 26).

License: code, configuration and process documentation under the
[MIT License](LICENSE). Personal data and site content (texts, résumé,
photos and visual identity) are not covered: all rights reserved.
