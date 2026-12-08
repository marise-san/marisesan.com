# 0013: Rotas e troca de idioma

## Por quê
O site é bilíngue: português na raiz e inglês em `/en/`. A estrutura de
idiomas precisa existir antes do conteúdo, para que cada texto já nasça
nos dois idiomas.

## O quê
- Configuração de idiomas do Astro: português padrão, sem prefixo; inglês
  em `/en/`.
- `src/i18n/`: lista de idiomas, rótulos da interface por idioma (com o
  mesmo tipo para os dois) e função que dá a rota equivalente no outro
  idioma.
- `Base.astro` recebe o idioma: `<html lang>` (`pt-BR` ou `en`), cabeçalho
  e rodapé.
- Cabeçalho: nome do site (link para o início), link para o design system
  e link de troca de idioma para a página equivalente.
- Rodapé: link para o repositório no GitHub.
- Rotas: `/`, `/design-system/`, `/en/` e `/en/design-system/`. O texto da
  página do design system passa para os rótulos por idioma.
- `CLAUDE.md` e README atualizados.

## Decisões
- **Troca por link**, sem detecção automática: zero JavaScript e nada de
  configuração no servidor.
- **Link de troca no idioma de destino**, com `lang` e `hreflang`
  ("English" na versão em português, "Português" na versão em inglês).
- **Rótulos da interface em TypeScript:** um rótulo faltando em um idioma
  quebra o `npm run check` e o CI. O conteúdo (0014) segue a regra da spec
  0000 e quebra o próprio build.
- **Uma página por rota, com componentes compartilhados:** a versão em
  inglês não duplica a marcação.

## Critérios de aceite
1. O build gera as quatro rotas, cada uma com o `lang` certo.
2. Em cada página, o link de troca leva à página equivalente no outro
   idioma.
3. Remover um rótulo de um idioma quebra o `npm run check`.
4. Cabeçalho e rodapé funcionam a partir de 360 px e por teclado.
5. Zero JavaScript e CI verde.

## Fora de escopo
Conteúdo da página inicial (0014 e 0015), `hreflang` no `<head>`,
canonical e sitemap (v0.4).
