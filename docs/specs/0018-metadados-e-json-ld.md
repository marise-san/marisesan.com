# 0018: Metadados e JSON-LD

## Por quê
As páginas não têm descrição, canonical, pares de idioma nem dados para
compartilhamento; buscadores e redes sociais mostram o site sem contexto.
O endereço de teste da v0.4 não pode ser indexado, e isso deve ser o
padrão, não um passo fácil de esquecer.

## O quê
- Por página e idioma: `title` e `description` (página inicial no YAML de
  cada idioma; design system em `ui.ts`), `link rel="canonical"` absoluto
  em `https://marisesan.com` e `link rel="alternate"` com `hreflang` para
  `pt-BR`, `en` e `x-default` (a versão em português).
- Open Graph: `og:title`, `og:description`, `og:url`, `og:type`,
  `og:site_name`, `og:locale`, `og:locale:alternate`, `og:image` com
  dimensões e texto alternativo, e `twitter:card` `summary_large_image`.
- Imagem de compartilhamento: `public/og.png`, 1200×630, com o nome, as
  três barras das áreas e `marisesan.com`. Gerada dos tokens e das fontes
  do site por `scripts/og-image.ts` (`npm run og`, com Edge ou Chrome
  headless); o PNG é versionado e o script só roda de novo quando o visual
  mudar.
- JSON-LD `Person` na página inicial: `name`, `url`, `jobTitle` no idioma
  da página, `address` (Fortaleza, BR) e `sameAs` com LinkedIn e GitHub.
- Indexação: variável de build `SITE_INDEX`, tipada com `astro:env`. O
  padrão `false` gera `<meta name="robots" content="noindex, nofollow">`
  em todas as páginas; só `SITE_INDEX=true` libera, na v1.0.
- `scripts/check-seo.mjs` no build: falha se uma página do `dist/` não
  tiver `title` e `description` não vazios, canonical absoluto, os três
  `hreflang`, as tags Open Graph e a meta `robots` coerente com
  `SITE_INDEX`.
- Textos, revisados por Marise:
  - Início: "Marise Santana · Desenvolvedora full-stack" / "Marise
    Santana · Full-stack developer". "Desenvolvedora full-stack em
    Fortaleza. Sistemas em .NET e React, software com IA e produtos de
    IA: arquitetura, decisões e trabalhos." / "Full-stack developer in
    Fortaleza, Brazil. .NET and React systems, software with AI and AI
    products: architecture, decisions and work."
  - Design system: "Design system · Marise Santana". "Design system do
    site, gerado dos tokens: paleta com contraste WCAG calculado,
    tipografia, espaçamento, forma e efeitos." / "The site's design
    system, generated from its tokens: palette with calculated WCAG
    contrast, typography, spacing, shape and effects."

## Decisões
- Uma imagem para os dois idiomas: ela só tem o nome, as barras e o
  domínio, sem texto a traduzir. O idioma vem de `og:title`,
  `og:description` e `og:locale`.
- `noindex` como padrão: um build sem a variável nunca expõe o teste.
- URLs sempre em `https://marisesan.com`, o endereço canônico, mesmo no
  ambiente de teste.
- JSON-LD sem `worksFor` e sem foto: só o que o site já mostra.

## Limites
- No endereço de teste, `og:image` aponta para `marisesan.com`, ainda o
  site antigo: compartilhar um link de teste fica sem imagem até a v1.0.
- `npm run og` depende de Edge ou Chrome instalado; não roda no CI, porque
  o PNG é versionado.

## Critérios de aceite
1. Build sem variável: `noindex, nofollow` em todas as páginas. Com
   `SITE_INDEX=true`: nenhuma meta `robots`.
2. O `check-seo` falha o build quando, de forma temporária, uma página
   fica sem `description`, sem canonical ou sem um `hreflang`.
3. As quatro páginas têm `title`, `description`, canonical, `hreflang` e
   Open Graph no idioma certo.
4. O JSON-LD da página inicial passa no validador do Schema.org, colando o
   HTML gerado; o `dist/` continua sem JavaScript executável.
5. `public/og.png` tem 1200×630, e Marise aprova a imagem.
6. Marise revisou títulos e descrições.
7. CI verde.

## Fora de escopo
- Sitemap e `robots.txt` (0019).
- Lighthouse (0020) e deploy (0021).
- Imagem de compartilhamento por página.
