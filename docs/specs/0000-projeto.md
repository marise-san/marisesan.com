# 0000: Site portfólio (marisesan.com)

## Contexto
Site pessoal e portfólio de Marise Santana, desenvolvedora de software full-stack. Apresenta trabalhos em três áreas: software, software com IA e produtos de IA.

O repositório também faz parte do portfólio: mostra um projeto organizado desde o início com contexto para agentes de código, specs, padrões e verificação automatizada. O desenvolvimento é feito com Claude Code. A IA escreve a maior parte do código; decisões, conteúdo, padrões, revisão e verificação são de Marise.

## Objetivo
Quem abrir o repositório deve ver:
- o contexto do projeto definido antes do código;
- cada funcionalidade nascendo de uma spec, implementada em PR e entregue em uma versão;
- padrões garantidos por hooks e CI;
- erros reais da IA registrados e transformados em regras.

## Princípios
- **Processo proporcional:** sem skills, subagentes ou ADRs por antecipação. Uma ferramenta só entra quando a tarefa se repete.
- **Determinístico vira script:** o que pode ser verificado por máquina fica em hook ou CI.
- **Verificação onde faz diferença:** checagens rápidas na edição, completas no CI.
- **Specs curtas:** o quê, por quê e critérios de aceite, em até uma página. Esta spec é a exceção.
- **ADR só para decisões questionáveis.**
- **Nada de configuração que não roda.**

## Produto
Páginas em português (padrão, na raiz) e inglês (`/en/`):
- **Início:** apresentação, três áreas com trabalhos em destaque e diagramas, trajetória, tecnologias e contato pelo LinkedIn.
- **Design system:** gerado dos tokens, com paleta, contraste WCAG calculado, tipografia, espaçamento, forma, efeitos e componentes.
- **Como construí:** arquitetura, decisões e trade-offs, processo com IA, registro de erros, qualidade e links para os arquivos do repositório.

Também fazem parte:
- currículo em PDF nos dois idiomas, com o mesmo conteúdo do site;
- SEO: canonical, hreflang, Open Graph por idioma, JSON-LD Person, sitemap e robots.

`marisesan.com` é o endereço canônico. `marisesan.com.br` e as variantes com `www` redirecionam para ele (301).

## Requisitos técnicos
- **Stack:** Astro estático com TypeScript strict.
- **JavaScript no navegador:** zero por padrão; exceção exige ADR. O CI falha se o build tiver `.js` ou `<script>` executável. JSON-LD é permitido.
- **Tokens:** um arquivo TypeScript, com primitivos (valores) e semânticos (uso). Geram as variáveis CSS e a documentação. Componentes usam só os semânticos.
- **Visual:** técnico e preciso, fundo claro, canto chanfrado, neons ciano, magenta e amarelo, um por área. Cada área tem um neon decorativo e um tom escuro para texto. A identidade não se sobrepõe à usabilidade.
- **Fontes:** Chakra Petch (títulos), IBM Plex Sans (texto) e IBM Plex Mono (código), hospedadas no site.
- **Conteúdo:** arquivos por idioma com o mesmo contrato de tipos. Campo ausente quebra o build.
- **Acessibilidade:** texto em AA ou superior, foco e elementos de interface com contraste mínimo de 3:1, navegação por teclado, `prefers-reduced-motion` e layout a partir de 360 px. Pares de cores abaixo do mínimo quebram o build.
- **Idioma do repositório:** documentação e commits em português, código em inglês, resumo em inglês no README.

## Restrições

### Segurança
O repositório é público: todo commit é tratado como permanente.
- Não entram segredos, IP, usuário, portas, caminhos do servidor, topologia ou nomes de outros serviços.
- A configuração real de deploy fica só no servidor. Scripts versionados recebem valores por variáveis.
- A varredura de segredos roda no pre-commit e no CI.
- O CI não acessa o servidor antes da v0.4. Depois, usa chave exclusiva, limitada à pasta do site, sem privilégios administrativos.
- Actions de terceiros são fixadas por SHA, com permissões mínimas.
- O agente não executa `ssh`, `scp`, `rsync` nem force push, e não lê `.env`. As permissões reduzem o risco; a garantia é a chave limitada.

### Servidor
- A publicação só copia arquivos estáticos.
- Nenhum serviço, pacote ou configuração existente é instalado, atualizado, reiniciado ou alterado.
- Exceção: o roteamento dos domínios deste site. O agente mostra a mudança, a validação e o rollback; Marise aprova e executa.

### Conteúdo
- Trabalhos em empresas são descritos pela arquitetura e pelas decisões. Nada de código, comando interno, nome de colega ou detalhe operacional.
- Tom de currículo: fatos e verbos concretos. Sem slogans, autopromoção ou frases de efeito.
- Números só do build, do CI ou informados por Marise.

### Histórico
- Commits e versões com datas reais, sem reescrita.
- Merge commit nos PRs, sem squash, para preservar a spec antes do código.
- Se um segredo vazar, ele é revogado imediatamente; reescrever o histórico só por decisão de Marise.
- Commits convencionais, com coautoria do Claude quando houver.

## Fluxo
Por funcionalidade:
1. Issue.
2. Branch com a spec em `docs/specs/` como primeiro commit.
3. Aprovação da spec por Marise.
4. Implementação e PR.
5. CI verde, revisão de Marise e merge commit.

Cada marco tem uma ou mais funcionalidades e termina com uma tag.

## Marcos

### v0.1 Fundação
- README, com resumo em inglês.
- `CLAUDE.md` enxuto: stack, pastas, comandos, padrões e restrições.
- `.claude/settings.json` com permissões.
- Modelos de spec e de PR.
- `docs/adr/0001-stack.md`.
- `docs/ai-log.md`: erro, como foi pego e o que passou a evitá-lo. Começa vazio, sem registros retroativos.
- Varredura de segredos no pre-commit e no CI.

**Aceite:** uma sessão limpa responde sobre o projeto e suas regras só pelo `CLAUDE.md`; um segredo falso de teste, nunca enviado ao remoto, é barrado pelo pre-commit.

### v0.2 Base técnica e design system
- Astro com TypeScript strict.
- Hooks do Claude Code: formatação a cada edição e checagem de tipos ao fim do turno.
- CI: tipos, build, contraste e zero JavaScript, com selo no README.
- Tokens, variáveis CSS e página do design system.

**Aceite:** CI verde; a paleta muda editando só os tokens; um par de cores abaixo do mínimo quebra o build; a página mostra o contraste calculado.

### v0.3 Conteúdo e página inicial
- Contrato de conteúdo, textos, rotas e troca de idioma.
- Seções, componentes de trabalho e diagramas só com HTML e CSS.
- Acabamento visual da página inicial (animações só com CSS e desligadas com movimento reduzido).
- Revisão de confidencialidade dos textos.
- Skill `/novo-projeto` só se a tarefa se repetir.

**Aceite:** campo ausente falha o build; a página funciona a partir de 360 px, por teclado e com movimento reduzido.

### v0.4 SEO, qualidade e publicação de teste
- Metadados, Open Graph por idioma, JSON-LD, sitemap e robots.
- Lighthouse CI em PRs, com notas mínimas definidas na spec.
- Deploy isolado em `novo.marisesan.com`, com `noindex`.

**Pré-requisito:** ambiente de publicação conferido por Marise, fora do repositório.

**Aceite:** o site abre com HTTPS no endereço de teste; o site atual e os demais serviços seguem no ar.

### v1.0 Como construí, currículo e substituição
- Página "Como construí", com acesso pelo menu, rodapé e destaque de engenharia de contexto.
- Currículo em PDF, pelo caminho mais simples que reflita o conteúdo do site.
- Troca do site em `marisesan.com`, com backup e rollback.
- Redirecionamentos de `marisesan.com.br` e `www`.
- Remoção do endereço de teste e do `noindex`.

**Aceite:** todo link leva a um arquivo existente; o PDF reflete o conteúdo; o `.com` serve o site novo e as demais variantes redirecionam; os outros serviços seguem no ar.

## Fora de escopo
- Agente de IA no site: depende do núcleo de agente, desenvolvido em outro projeto.
- Formulário de contato, analytics e terceiro idioma.

## Trabalho com o agente
- Mostrar a spec de cada funcionalidade e esperar aprovação.
- Nunca executar comandos no servidor: mostrar o comando, o efeito e o rollback.
- Ao ser corrigido, registrar em `docs/ai-log.md` e propor a regra, o hook ou a skill que evita a repetição.
- Apontar conflitos entre um pedido e esta spec antes de implementar.
