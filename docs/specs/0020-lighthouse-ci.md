# 0020: Lighthouse CI nos PRs

## Por quê
Desempenho, acessibilidade, boas práticas e SEO só são medidos quando
alguém lembra. Um teste no CI impede que um PR piore essas notas sem que
se perceba. A primeira medição (`@lhci/cli` 0.16.1, Lighthouse 13.6.0,
mobile e desktop, três execuções por página) deu desempenho 100 em todas
as páginas e encontrou três falhas:
- SEO 66 em todas, por `is-crawlable`: é o `noindex` proposital do teste;
- boas práticas 96 em todas, por erro no console: falta favicon, e o
  navegador recebe 404 em `/favicon.ico`;
- acessibilidade 96 no design system: a amostra da cor `border-control` é
  texto, e o axe cobra 4.5:1 de uma cor que, por ser de borda, precisa de
  3:1.

## O quê
- `@lhci/cli` como dependência de desenvolvimento, em versão exata, e o
  script `npm run lighthouse`.
- `lighthouserc.json`: as quatro páginas a partir do `dist/`, três
  execuções no perfil mobile padrão, notas da execução mediana,
  `is-crawlable` pulado (o `noindex` é conferido pelo `check-seo`) e
  relatórios gravados em pasta local, sem serviço externo.
- Notas mínimas, definidas por Marise: desempenho 95; acessibilidade, boas
  práticas e SEO 100.
- Job `lighthouse` no workflow `ci`, depois do build, com os relatórios
  enviados como artefato do run (`actions/upload-artifact` fixada por
  SHA).
- Favicon em SVG gerado dos tokens por `src/pages/favicon.svg.ts`: o
  quadrado chanfrado na cor de destaque, como o `AreaMark`, ligado no
  `Base.astro`.
- Amostra das cores de interface no design system: um quadrado só com a
  borda, sem texto.
- O ruleset passa a exigir o check `lighthouse`, pelo procedimento de
  mudança de configuração.
- CLAUDE.md e README atualizados.

## Decisões
- Mobile: é o perfil mais exigente; quem cumpre o mobile cumpre o desktop.
- Mediana de três execuções: uma oscilação do runner não derruba o PR.
- Relatórios como artefato do GitHub, não no armazenamento público do
  Lighthouse: nada sai do GitHub.

## Limites
- O runner do GitHub é mais lento e oscila mais que a máquina local; o
  desempenho no CI pode ficar abaixo de 100.

## Critérios de aceite
1. Localmente, as quatro páginas atingem as notas mínimas.
2. O job `lighthouse` falha quando, de forma temporária, uma página perde
   nota (por exemplo, imagem sem `alt`).
3. O site não pede mais `/favicon.ico`, e o console fica sem erros.
4. O `dist/` continua sem JavaScript, e as demais checagens passam.
5. CI verde, com o job `lighthouse` no PR e os relatórios como artefato.
6. O ruleset exige o check `lighthouse`, conferido pela API.

## Fora de escopo
- Medir no endereço de teste depois do deploy (0021).
- Orçamento de bytes por recurso.
