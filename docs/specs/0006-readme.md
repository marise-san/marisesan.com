# 0006: README

## Por quê
O README é a primeira página do repositório. Quem chega precisa entender o
que é o projeto, como ele é conduzido e onde encontrar cada parte, em
português ou em inglês.

## O quê
- `README.md` na raiz, com as seções: apresentação, estado atual, como o
  projeto é conduzido, estrutura, verificações, licença e resumo em inglês.
- `LICENSE` com o texto padrão da MIT, em nome de Marise Santana, 2026.

## Decisões
- **Apresentação:** site pessoal e portfólio de Marise Santana, e o próprio
  repositório como parte do portfólio, nos termos da spec 0000.
- **Estado atual:** v0.1 (Fundação) concluída; o site ainda não existe.
- **Como é conduzido:** spec, issue, PR e versão, com links para a spec
  0000, o modelo de spec, o ADR, o `CLAUDE.md` e o `ai-log`.
- **Estrutura:** só as pastas que existem hoje.
- **Verificações:** pre-commit e CI com gitleaks, e como ativar o hook.
- **Licença:** MIT para o código, as configurações e a documentação do
  processo. Textos do site, currículo, fotos e identidade visual ficam com
  todos os direitos reservados. O README explica essa divisão.
- **Resumo em inglês:** um parágrafo e os mesmos links, sem traduzir o resto.
- Sem selos: o selo do CI entra na v0.2, junto com o CI completo.
- Sem número que não venha do build, do CI ou de Marise.

## Critérios de aceite
1. Todo link relativo do README aponta para um arquivo que existe.
2. O resumo em inglês cobre o que é o projeto, como é conduzido e onde
   estão os arquivos principais.
3. O README não contradiz a spec 0000 nem o `CLAUDE.md`.
4. O job `secrets` passa.
5. O `LICENSE` é o texto MIT padrão, e o GitHub reconhece a licença.

## Fora de escopo
Selos e instruções de build, que entram na v0.2.
