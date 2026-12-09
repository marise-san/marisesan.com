# 0019: Sitemap e robots

## Por quê
Buscadores encontram as páginas e os pares de idioma pelo sitemap e sabem
o que rastrear pelo `robots.txt`. No teste, o `robots.txt` não pode
atrapalhar o `noindex` da 0018: para respeitá-lo, o buscador precisa
rastrear a página e ler a meta.

## O quê
- `src/i18n/locales.ts`: lista `pagePaths` (`/` e `/design-system/`), da
  qual vem o tipo `PagePath`; uma página nova entra no sitemap sem passo
  extra.
- `src/pages/sitemap.xml.ts`: `/sitemap.xml` com as quatro URLs absolutas
  em `https://marisesan.com`, cada uma com os pares `xhtml:link` (`pt-BR`,
  `en`, `x-default`), iguais aos do `<head>`.
- `src/pages/robots.txt.ts`: `/robots.txt` conforme `SITE_INDEX`:
  - padrão (teste): `User-agent: *` e `Allow: /`, sem `Sitemap`;
  - `SITE_INDEX=true` (produção, v1.0): também
    `Sitemap: https://marisesan.com/sitemap.xml`.
- `scripts/check-seo.mjs` falha também se: uma página do `dist/` não está
  no sitemap, ou o sitemap lista uma URL que não existe no `dist/`; uma
  URL do sitemap fica sem os três pares; o `robots.txt` não bate com
  `SITE_INDEX`.
- README e CLAUDE.md citam sitemap e robots.

## Decisões
- Rotas próprias, sem `@astrojs/sitemap`: são quatro páginas, e o padrão
  já existe em `tokens.css.ts`. Sem dependência nova.
- Sem `Disallow: /` no teste: bloquear o rastreio impede o buscador de ler
  o `noindex`, e uma URL citada em outro lugar poderia aparecer sem
  descrição. A proteção é o `noindex` em cada página; o cabeçalho
  `X-Robots-Tag` no servidor fica como reforço opcional na 0021.
- Sem `lastmod`: o build não sabe quando o conteúdo mudou de fato.

## Critérios de aceite
1. `dist/sitemap.xml` é XML válido, com as quatro URLs e os três pares em
   cada uma.
2. `dist/robots.txt` padrão sem a linha `Sitemap`; com `SITE_INDEX=true`,
   com ela.
3. O `check-seo` falha o build quando, de forma temporária, uma página sai
   do sitemap ou o `robots.txt` fica incoerente com `SITE_INDEX`.
4. O `dist/` continua sem JavaScript, e as demais checagens passam.
5. CI verde.

## Fora de escopo
- Lighthouse (0020) e deploy (0021).
- Envio do sitemap ao Google Search Console (v1.0, com o domínio de
  produção).
