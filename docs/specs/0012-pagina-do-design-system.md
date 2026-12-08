# 0012: Página do design system

## Por quê
O design system mostra, gerado dos tokens, as decisões visuais e o
contraste calculado de cada par. É a prova de que a paleta muda em um só
lugar e continua acessível.

## O quê
- `src/layouts/Base.astro`: `<head>` comum (fontes, `/tokens.css`, estilos
  base e foco visível), usado por `/` e pela nova página.
- Novos tokens em `tokens.ts`:
  - escala tipográfica: tamanhos e alturas de linha de títulos e texto;
  - espaçamento: escala de 4 px (4, 8, 12, 16, 24, 32, 48 e 64);
  - forma: tamanho do canto chanfrado e espessura de borda;
  - efeitos: linha neon da área e duração das transições.
- `/design-system/`, em português, com as seções:
  - **Paleta:** cada cor semântica, com o nome do token, o hex e o uso;
  - **Contraste:** tabela de todos os pares, com valor calculado, mínimo,
    nível e resultado;
  - **Tipografia, espaçamento, forma e efeitos:** exemplos gerados dos
    tokens;
  - **Componentes:** link, card de área com canto chanfrado e linha neon,
    e código.
- Link para a página a partir de `/`.
- `scripts/check-tokens.mjs`, no build: falha se um `.astro` ou `.css` fora
  de `src/design/` tiver cor literal (hex, `rgb()` ou `hsl()`).
- `CLAUDE.md` e README atualizados.

## Decisões
- **Tudo gerado dos tokens:** a página percorre os tokens; não há valor
  digitado nela.
- **Contraste da página = contraste do build:** as duas usam o
  `contrast.ts`, com valores truncados.
- **Movimento:** com `prefers-reduced-motion`, a duração das transições vai
  a zero.
- **Só em português:** a versão em `/en/` entra na v0.3, com a troca de
  idioma.

## Critérios de aceite
1. A página mostra as 13 cores semânticas e os 14 pares, com os mesmos
   valores da checagem do build.
2. Trocar um primitivo em `tokens.ts` muda a amostra, a tabela e o CSS, sem
   editar outro arquivo.
3. Uma cor literal em um `.astro` fora de `src/design/` quebra o build.
4. A página funciona a partir de 360 px, por teclado, com foco visível.
5. Zero JavaScript e CI verde.

## Fora de escopo
Versão em inglês, menu, componentes das seções (v0.3) e tema escuro.
