# 0014: Contrato de conteúdo e seções de apresentação

## Por quê
O conteúdo precisa de um contrato que quebre o build quando falta um
campo ou quando um idioma fica para trás. As seções sobre Marise
(apresentação, trajetória, tecnologias e contato) são a base da página
inicial; as áreas e os trabalhos entram na 0015.

## O quê
- `src/content.config.ts`: coleção `home` do Astro com o esquema do
  conteúdo; um arquivo YAML por idioma em `src/content/home/`.
- Campos:
  - apresentação: nome, cargo, cidade, resumo, rótulo do LinkedIn e uma
    ficha de perfil em estilo terminal (chave e valores);
  - trajetória: título e itens (id, período, título, lugar, texto
    opcional);
  - tecnologias: título e grupos (id, nome, itens);
  - contato: título, texto e rótulos dos links.
- Links de LinkedIn e GitHub em um só lugar, iguais nos dois idiomas.
- Checagem de paridade no build: os dois idiomas têm os mesmos itens de
  trajetória e grupos de tecnologias, pelo id.
- Componentes `Hero`, `ProfileCard`, `Timeline`, `Stack` e `Contact`; a
  página inicial passa a mostrar as quatro seções.
- Texto inicial: o do site antigo, nos dois idiomas, revisado por Marise
  neste PR.

## Decisões
- **YAML com esquema do Astro:** campo ausente ou de tipo errado quebra
  o build, com o arquivo e o campo.
- **Paridade pelo id:** um item em um idioma sem o par no outro quebra o
  build.
- **Ficha de perfil só com HTML e CSS**, como no site antigo.
- **Área "Software com IA" em inglês: "Software with AI"**, o termo do
  site antigo.

## Critérios de aceite
1. `/` e `/en/` mostram apresentação, trajetória, tecnologias e contato,
   vindos dos arquivos de conteúdo.
2. Remover um campo obrigatório de um YAML quebra o `npm run build`,
   indicando o arquivo e o campo.
3. Um item de trajetória só em um idioma quebra o build.
4. A página funciona a partir de 360 px, por teclado e com movimento
   reduzido.
5. Marise revisa os textos nos dois idiomas.
6. Zero JavaScript e CI verde.

## Fora de escopo
Áreas, trabalhos e diagramas (0015); descrição para buscadores e Open
Graph (v0.4).
