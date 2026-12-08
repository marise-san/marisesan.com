# 0015: Áreas e trabalhos

## Por quê
As três áreas com trabalhos em destaque são o centro do portfólio. Cada
trabalho mostra o problema, as decisões e o resultado; os diagramas
mostram a arquitetura sem depender de imagem ou JavaScript.

## O quê
- O contrato de `home` ganha:
  - `hero.workLabel`: o link "Ver trabalhos", que leva às áreas;
  - `areas`: título e, por área (`software`, `ai-software`,
    `ai-products`), resumo, trabalhos em destaque e trabalhos menores;
  - trabalho: id, título, contexto, resumo, pontos, tags, link opcional,
    princípio opcional e diagramas opcionais;
  - diagramas de dois tipos: fluxo (etapas com nome e detalhe) e pirâmide
    (níveis do topo para a base).
- A paridade passa a cobrir as áreas e os trabalhos, pelo id.
- Componentes: índice de áreas, seção de área, trabalho em destaque,
  trabalho menor, lista de tags e os dois diagramas.
- Conteúdo inicial: o do site antigo, com os ajustes decididos na
  aprovação desta spec.

## Decisões
- **Diagramas como listas ordenadas** em HTML e CSS: leitores de tela
  leem as etapas em ordem. O fluxo fica na horizontal em telas largas e na
  vertical em telas estreitas.
- **Cada área usa sua cor:** neon na linha decorativa e tom escuro no
  texto de destaque, pelos tokens.
- **Âncoras iguais nos dois idiomas** (`#software`, `#ai-software`,
  `#ai-products`).
- **Nomes das áreas** vêm dos rótulos da 0013, revisados uma vez só.

## Critérios de aceite
1. `/` e `/en/` mostram o índice de áreas e as três áreas, com os
   trabalhos e os diagramas vindos dos YAML.
2. Um trabalho só em um idioma quebra o build.
3. Um diagrama de tipo desconhecido quebra o build.
4. Os diagramas são legíveis a 360 px; a página funciona por teclado e
   com movimento reduzido.
5. Marise revisa os textos nos dois idiomas.
6. Zero JavaScript e CI verde.

## Fora de escopo
Páginas próprias por trabalho, filtros e a página "Como construí" (v1.0).
