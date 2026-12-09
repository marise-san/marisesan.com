# 0021: Deploy de teste em novo.marisesan.com

## Por quê
O site precisa rodar no ambiente real antes de substituir o atual (v1.0).
Um deploy automático a cada merge mantém o endereço de teste igual à
`main`, sem passo manual. A spec 0000 exige chave exclusiva, limitada à
pasta do site, e nenhuma alteração no que já existe no servidor.

## O quê
- Job `deploy` no workflow `ci`: só em push na `main`, depois de `ci` e
  `lighthouse`; publica o `dist/` gerado pelo job `ci` (artefato do run)
  com `rsync --delete` por SSH, só com ferramentas do runner, sem actions
  de terceiros.
- Environment `test` no GitHub, liberado só para a `main`, com os secrets
  `DEPLOY_HOST`, `DEPLOY_PORT`, `DEPLOY_USER`, `DEPLOY_KEY` e
  `DEPLOY_KNOWN_HOSTS`; nenhum desses valores no repositório.
- Conferência depois do deploy: o job busca as quatro páginas, o sitemap e
  o robots em `https://novo.marisesan.com` e falha se algum não responder
  200 com certificado válido ou se uma página estiver sem `noindex`.
- No servidor, executado por Marise com comandos mostrados no chat (com
  placeholders, efeito e rollback): usuário sem privilégios
  administrativos, pasta do site de teste, chave pública com `restrict` e
  `command="rrsync -wo <pasta>"`, e roteamento de `novo.marisesan.com` para
  a pasta, com HTTPS.
- Fora do servidor, também por Marise: chave gerada na máquina dela,
  secrets cadastrados com `gh secret set --env test` e `known_hosts`
  conferido pela impressão digital do servidor.
- CLAUDE.md e README atualizados.

## Decisões
- `rrsync` em vez de shell restrito ou chroot: já vem com o `rsync`, prende
  a chave na pasta e não exige mudar a configuração existente do SSH.
- O `dist/` publicado é o mesmo que passou pelas checagens e pelo
  Lighthouse.
- Host verificado: `known_hosts` vindo de secret e `StrictHostKeyChecking`
  ligado.
- Rollback de versão: PR de revert na `main`, que republica a anterior sem
  reescrever o histórico. Rollback total (roteamento, usuário, pasta e
  chave): comandos mostrados no chat.

## Limites
- A troca não é atômica: por alguns segundos, durante a cópia, o site de
  teste pode misturar arquivos das duas versões.
- O agente não acessa o servidor nem o site atual; quem confere que o site
  atual e os demais serviços seguem no ar é Marise.

## Critérios de aceite
1. Em um PR, o job `deploy` aparece como pulado, e o environment `test` só
   aceita a `main`, conferido pela API.
2. Depois do merge, o job `deploy` publica e a conferência passa: as quatro
   páginas, o sitemap e o robots respondem 200 com HTTPS válido, e as
   páginas têm `noindex`.
3. Com a chave do deploy, uma tentativa de abrir shell e outra de gravar
   fora da pasta são recusadas (teste executado por Marise).
4. O site atual e os demais serviços seguem no ar, confirmado por Marise.
5. Nenhum endereço, usuário, porta, caminho ou chave no repositório; os
   valores ficam só nos secrets do environment.
6. CI verde.

## Fora de escopo
- Troca do site em `marisesan.com`, redirecionamentos e remoção do
  endereço de teste (v1.0).
- Lighthouse medido no endereço de teste.
- Cabeçalhos HTTP (`X-Robots-Tag`, cache).
