# ADR 0001: Astro estático, TypeScript strict e zero JavaScript no navegador

Status: aceito em 2026-12-03. Spec: `docs/specs/0004-adr-stack.md`.

## Contexto
O site é de conteúdo: apresentação, trabalhos, design system e a página
"Como construí", em português e inglês. É publicado só como arquivos
estáticos em um servidor existente, sem processo rodando.

## Decisão
Astro em modo estático, com TypeScript strict e zero JavaScript no
navegador. JSON-LD é a única exceção.

Zero JavaScript, porque:
- **Escopo proporcional:** um portfólio não precisa da estrutura de uma
  aplicação.
- **Demonstração de domínio:** layout, interações e diagramas são feitos só
  com HTML e CSS.
- **Segurança:** nenhum código é executado no navegador do visitante e
  nenhuma dependência de JavaScript é enviada a ele.
- **Publicação simples:** só arquivos estáticos são copiados para o servidor.
- **Desempenho:** não há script para baixar e executar.

Astro, porque oferece componentes e tipos na construção e entrega só HTML e
CSS. O conteúdo de cada idioma é validado por tipos, e um campo ausente
quebra o build. Os tokens em TypeScript geram as variáveis CSS e a página do
design system.

## Alternativas
- **HTML e CSS à mão:** dispensa o build, mas não tem componentes nem tipos
  no conteúdo, e repete a estrutura entre os idiomas.
- **Gerador sem TypeScript nativo, como Hugo ou Eleventy:** não oferece o
  mesmo contrato de tipos entre conteúdo, tokens e componentes.
- **Framework de aplicação com exportação estática, como Next.js:** envia
  JavaScript ao navegador por padrão.

## Consequências
- Fica de fora o que exige script: lembrar escolhas entre visitas, copiar
  para a área de transferência, demonstrações interativas e players
  incorporados de terceiros.
- Qualquer script exige um novo ADR.
- O CI falha se o build tiver `.js` ou `<script>` executável.
- As versões ficam no `package.json`, a partir da v0.2.
