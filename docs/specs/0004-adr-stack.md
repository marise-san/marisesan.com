# 0004: ADR da stack

## Por quê
Zero JavaScript no navegador é uma restrição incomum para o portfólio de uma
desenvolvedora e limita o que o site pode fazer. O ADR registra o motivo
antes do código da v0.2.

## O quê
- `docs/adr/0001-stack.md`, com Contexto, Decisão, Alternativas e
  Consequências.

## Decisões
- **Contexto:** site de conteúdo, em dois idiomas, publicado só como
  arquivos estáticos em um servidor existente, sem processo rodando.
- **Decisão:** Astro em modo estático, TypeScript strict e zero JavaScript
  no navegador, com JSON-LD como única exceção.
- **Por que zero JavaScript:**
  - Escopo proporcional: um portfólio não precisa da estrutura de uma
    aplicação.
  - Demonstração de domínio: layout, interações e diagramas só com HTML e CSS.
  - Segurança: sem código executado no navegador do visitante nem
    dependências de JavaScript enviadas a ele.
  - Publicação simples: só arquivos estáticos copiados para o servidor.
  - Desempenho: sem script para baixar e executar.
- **Por que Astro:** componentes e tipos na construção, HTML e CSS puros no
  resultado; o conteúdo por idioma é validado por tipos e um campo ausente
  quebra o build; os tokens em TypeScript geram as variáveis CSS e a página
  do design system.
- **Alternativas:**
  - HTML e CSS à mão: sem build, mas sem componentes, sem tipos no conteúdo e
    com repetição entre os idiomas.
  - Gerador sem TypeScript nativo, como Hugo ou Eleventy: sem o mesmo
    contrato de tipos entre conteúdo, tokens e componentes.
  - Framework de aplicação com exportação estática, como Next.js: envia
    JavaScript ao navegador por padrão.
- **Consequências:**
  - Fica de fora o que exige script: lembrar escolhas entre visitas, copiar
    para a área de transferência, demonstrações interativas e players
    incorporados de terceiros.
  - Qualquer script exige um novo ADR.
  - O CI falha se o build tiver `.js` ou `<script>` executável.
- O ADR não fixa versões: elas ficam no `package.json` da v0.2.
- Não haverá modelo de ADR enquanto houver um só.

## Critérios de aceite
1. O ADR tem as quatro seções e cabe em uma página.
2. Os motivos do zero JavaScript são exatamente os listados nesta spec.
3. Cada alternativa tem o motivo de ter sido descartada.
4. O ADR não contradiz a spec 0000.
5. O job `secrets` passa.

## Fora de escopo
Instalar o Astro, configurar o TypeScript e as verificações de CI, que
ficam na v0.2.
