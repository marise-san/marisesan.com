# 0011: Fontes

## Por quê
As fontes da identidade precisam carregar do próprio site, rápido e sem a
troca visível entre a fonte de reserva e a definitiva.

## O quê
- Pacotes do Fontsource em versão exata: `@fontsource/chakra-petch`,
  `@fontsource/ibm-plex-sans` e `@fontsource/ibm-plex-mono`.
- `src/design/tokens.ts` ganha os tokens de fonte: família, pesos, estilos,
  reserva e a variável CSS de cada papel (títulos, texto e código).
- `astro.config.mjs` monta a configuração de fontes do Astro a partir
  desses tokens.
- A página `/` carrega as fontes e aplica as de texto e de títulos.
- `CLAUDE.md` e README atualizados.

## Decisões
- **API de fontes do Astro, com o provedor `npm` sem rede:** os arquivos vêm
  de `node_modules`, na versão do lockfile; o build não baixa nada.
- **Arquivos:** Chakra Petch 600; IBM Plex Sans 400, 400 itálico e 600;
  IBM Plex Mono 400. Só o subconjunto latino, em WOFF2.
- **Preload** só do que aparece na primeira tela: Plex Sans 400 e Chakra
  Petch 600.
- **Reserva ajustada:** o Astro gera uma `@font-face` de reserva com
  `size-adjust` e medidas de altura calculadas para cada fonte, o que reduz
  o salto do texto quando a fonte definitiva chega.
- **`font-display: swap`:** o texto aparece logo, com a reserva ajustada.

## Critérios de aceite
1. O `dist/` tem só os cinco arquivos WOFF2 latinos, servidos pelo site.
2. O HTML tem preload só para Plex Sans 400 e Chakra Petch 600.
3. O CSS tem as `@font-face` de reserva com `size-adjust`.
4. Nenhuma URL externa de fonte no `dist/`.
5. Trocar o peso de títulos nos tokens muda o arquivo carregado, sem
   mexer em outro arquivo.
6. Marise confere no `npm run preview` as três fontes e que não há salto
   visível no carregamento.
7. CI verde, com a checagem de zero JavaScript passando.

## Fora de escopo
Escala tipográfica, espaçamento e a página do design system (0012).
