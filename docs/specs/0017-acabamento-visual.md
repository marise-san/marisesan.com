# 0017: Acabamento visual da página inicial

## Por quê
A página tem o conteúdo, mas o visual ainda é básico. Os detalhes que
davam leveza e personalidade ao site antigo voltam antes da publicação de
teste da v0.4, para que o Lighthouse meça a versão final. Tudo só com CSS,
respeitando tokens, contraste e movimento reduzido.

## O quê
- Ficha do perfil: o comando se digita sozinho, as linhas do YAML
  aparecem em sequência e o cursor pisca no fim.
- Hero: nome grande, com um passo `display` na escala tipográfica que
  cresce com a tela; três barras nas cores das áreas, que se desenham
  embaixo do nome; grade suave no fundo, sumindo para baixo.
- Marca das áreas: quadrado chanfrado na cor neon da área, ao lado dos
  títulos das seções e no índice. Decorativa, fora de qualquer link.
- Trabalhos em destaque: fundo de cartão, mais respiro e o canto cortado
  preenchido na cor da área, no lugar da linha neon do topo.
- Trabalhos menores: a linha do topo ganha a cor da área sob o mouse.
- Botões: o principal (LinkedIn) preenchido em tinta escura, com outra
  cor sob o mouse; o secundário ("Ver trabalhos") com sublinhado neon
  grosso.
- Página: barra de progresso de leitura no topo, nas três cores; seleção
  de texto colorida; rolagem suave até as âncoras.
- Tokens: fundo invertido, fundo de hover e fundo de seleção, cada um com
  par de contraste checado no build; o passo `display`; tempos das
  animações em `effects`.
- Ajustes: a spec 0000 cita o acabamento visual na v0.3; o passo do CI
  vira "Build and run output checks"; sai o rótulo `underConstruction`,
  sem uso.

## Decisões
- Tudo em CSS: largura em `ch` com `steps()` para a digitação, atrasos em
  sequência para as linhas e `animation-timeline: scroll()` para a barra
  de progresso, que não aparece onde não há suporte.
- Animações só com `prefers-reduced-motion: no-preference`. Com
  movimento reduzido, ficha e barras aparecem prontas; barra de progresso
  e rolagem suave ficam desligadas.
- O texto da ficha está inteiro no HTML desde o início; a animação é só
  visual.
- `clip-path` só em elementos decorativos, nunca focáveis nem em volta de
  links (anel de foco).
- O efeito de esmaecer os outros trabalhos sob o mouse, do site antigo,
  fica de fora: com transparência, o texto cairia abaixo do contraste AA.
  No lugar, o trabalho sob o mouse ganha destaque.
- Código escrito do zero; o site antigo é só referência visual.

## Critérios de aceite
1. O build passa com os novos pares de contraste e sem cor literal fora
   de `src/design/`; a página do design system mostra os novos tokens.
2. O `dist/` continua sem JavaScript.
3. Com movimento reduzido emulado no DevTools, a ficha aparece completa e
   parada, as barras aparecem cheias e não há barra de progresso. O HTML
   da ficha no `dist/` tem o comando e todas as linhas.
4. A 360 px e por teclado, o layout não estoura e o anel de foco aparece
   inteiro no botão principal, em "Ver trabalhos", no índice das áreas e
   nos links dos trabalhos.
5. Marise aprova o visual no preview, nos dois idiomas.
6. CI verde, com o passo renomeado.

## Fora de escopo
- Logo ou marca no cabeçalho.
- Mudanças na página do design system além dos novos tokens, que ela
  mostra sozinha.
- Navegação por seções no cabeçalho.
