# 0007: Projeto Astro

## Por quê
A v0.2 começa pela base técnica: hooks, CI, tokens e páginas dependem de um
projeto Astro que compila, com tipos estritos e formatação padronizada.

## O quê
- `package.json` e `package-lock.json` com Astro, TypeScript, `@astrojs/check`,
  Prettier e `prettier-plugin-astro`, em versões exatas.
- `astro.config.mjs` com saída estática e `site: "https://marisesan.com"`,
  o endereço canônico.
- `tsconfig.json` estendendo o preset `strictest` do Astro.
- Prettier configurado, com `.prettierignore`.
- Scripts npm: `dev`, `build`, `preview`, `check` (tipos), `format` e
  `format:check`.
- `src/pages/index.astro`: página mínima em português, sem conteúdo do site.
- `.gitignore` com `node_modules/`, `dist/` e `.astro/`.
- `.nvmrc` e `engines` com a versão do Node.
- `CLAUDE.md` e README atualizados: stack, pastas e comandos.

## Decisões
- **npm**, já instalado; o lockfile garante instalações iguais no CI.
- **TypeScript 6.0.3**: o `@astrojs/check` ainda não aceita o 7.
- **Preset `strictest`**, mais rígido que o `strict` pedido na spec 0000.
- **Node 26 (LTS)** fixado no `.nvmrc` e no `engines`.
- Versões exatas, sem `^`, para que a atualização seja sempre uma mudança
  explícita.
- O `site` só define o endereço canônico; redirecionar `.com.br` e `www` é
  configuração do servidor, na v1.0.

## Critérios de aceite
1. `npm ci`, `npm run check`, `npm run format:check` e `npm run build`
   passam em um clone limpo.
2. O build não tem JavaScript executável: nenhum arquivo `.js`, nenhum
   `<script>` (exceto `application/ld+json`), nenhum atributo `on*` e nenhum
   link `javascript:`. Verificado à mão aqui; vira checagem de CI na 0009.
3. Um erro de tipo proposital em um arquivo `.ts` faz o `npm run check`
   falhar; o arquivo é removido depois do teste.
4. Todo comando listado no `CLAUDE.md` e no README roda.
5. O `CLAUDE.md` continua com até 80 linhas.
6. O job `secrets` passa.

## Fora de escopo
Hooks do Claude Code, workflow de CI, tokens, fontes, rotas em inglês,
conteúdo do site e o link da página inicial para o design system (0012).
