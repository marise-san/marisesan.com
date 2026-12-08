# 0016: Revisão de confidencialidade

## Por quê
O site e o repositório são públicos, e os textos falam de trabalhos em
empresas. A spec 0000 permite mostrar só arquitetura e decisões, sem IP,
usuário, portas, caminhos do servidor ou topologia. Parte disso uma
máquina verifica a cada build; o restante depende de julgamento e é
decidido por Marise.

## O quê
- `scripts/check-confidential.mjs`: lê o `dist/` (texto visível, valores
  de atributos e JSON-LD, que chega na v0.4) e falha, com arquivo e
  trecho, ao encontrar:
  - endereço IPv4 ou IPv6;
  - e-mail;
  - host com porta (`localhost:4321`, `exemplo.com:8080`);
  - domínio interno (`localhost`, `.local`, `.internal`, `.lan`, `.corp`,
    `.intranet`);
  - caminho de servidor: Unix (`/etc/`, `/var/`, `/srv/`, `/opt/`,
    `/home/`, `/root/`, `/usr/`), Windows (`C:\`) ou de rede
    (`\\servidor\`).
- A checagem roda no `build`, depois do `astro build`, ao lado do
  `check-no-js`.
- Revisão dos textos: lista no PR, trabalho por trabalho, com o que cada
  um revela; Marise libera cada item ou pede ajuste, aplicado nos dois
  YAMLs.
- CLAUDE.md cita a nova checagem no comando de build.

## Decisões
- Ler o `dist/`, não os YAMLs: é exatamente o que vai ao ar, incluindo os
  rótulos de `ui.ts` e o que os componentes montam.
- O CSS embutido (`<style>`) fica fora da leitura, para evitar falso
  positivo com valores de CSS.
- Sem lista de exceções. Um falso positivo leva a ajustar o padrão, com o
  motivo registrado aqui.

## Limites
- A checagem não entende contexto: nome de cliente, de colega ou detalhe
  operacional depende da revisão de Marise.
- Specs, ADRs e o ai-log não são lidos. Segredos neles já são cobertos
  pelo gitleaks; o restante segue a regra do CLAUDE.md.

## Revisão dos textos
1. Plataforma de crédito (Credimil): "legado em ASP clássico",
   "pipelines para homologação e produção" e "publicação no IIS e no
   Azure" mostram a tecnologia e os ambientes da empresa.
2. Agente de consulta (Sete): usuário dedicado, somente leitura e
   políticas no banco que bloqueiam escrita.
3. Integração de leads (Credimil): n8n, webhook, gravação no banco e
   cruzamento com os dados da operação.
4. Controle de acesso (Sete): CIPP, já liberado por ser dado público;
   prefeituras sem nomes.
5. Números: "aproximadamente 130 pessoas" (informado por Marise); "20
   testes" e "últimas cinco interações" (textos do site antigo).
6. Nomes das empresas: Credimil e Sete Tecnologia no resumo, na
   trajetória e nos trabalhos.

Resultado: Marise liberou os seis itens sem ajuste.

## Critérios de aceite
1. `npm run build` falha com cada padrão (IPv4, IPv6, e-mail, host com
   porta, domínio interno, caminho Unix, Windows e de rede) inserido de
   forma temporária num YAML, mostrando o arquivo e o trecho.
2. Os textos atuais passam, incluindo URLs, versões como "Node 26" e
   nomes como "ASP.NET" e ".NET".
3. O CI roda a checagem dentro do `build`.
4. Marise liberou cada item da revisão, e os ajustes pedidos estão nos
   dois idiomas.
5. O CLAUDE.md cita a checagem no comando de build.

## Fora de escopo
- Acabamento visual (0017).
- Remoção do rótulo `underConstruction`, sem uso (0017, que mexe nos
  mesmos arquivos).
