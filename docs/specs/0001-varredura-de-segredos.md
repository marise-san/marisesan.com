# 0001: Varredura de segredos

## Por quê
O repositório é público e todo commit é tratado como permanente. A varredura
precisa existir antes do restante da v0.1.

## O quê
- `.githooks/pre-commit`: verifica o conteúdo em stage com gitleaks e barra o
  commit se encontrar um segredo ou se o gitleaks não estiver instalado.
- `.github/workflows/secrets.yml`: job `secrets`, em PRs e em push na `main`,
  que verifica todo o histórico.
- `.gitattributes`: força LF no hook, para que funcione no Windows.

## Decisões
- gitleaks 8.30.1 com as regras padrão. Exceções só com um falso positivo real.
- No CI, binário oficial com versão e SHA-256 fixos, sem action de terceiros
  para a varredura.
- `actions/checkout` fixada por SHA, sem persistir credenciais. Permissão do
  workflow: `contents: read`.
- Saída sempre com `--redact`, porque os logs do CI são públicos.
- Hook nativo do git, sem dependência de Node. Ativação por clone:
  `git config core.hooksPath .githooks`.

## Limites
- O hook pode ser ignorado com `--no-verify` ou não estar ativado no clone.
- O CI detecta depois do push: um segredo encontrado ali deve ser revogado.
- Mensagens de commit, nomes de serviços e topologia dependem de revisão.

## Critérios de aceite
Os testes 1 a 4 rodam em um clone temporário sem remoto, descartado ao fim.
O segredo falso é gerado na execução e não fica em nenhum arquivo versionado.

1. Um commit com segredo falso é barrado, e o valor não aparece na saída.
2. Um commit sem segredo passa.
3. Sem o gitleaks no PATH, o commit é barrado com uma mensagem que explica
   como instalar.
4. Com o segredo em um commit e removido no seguinte, o comando usado no CI
   termina com erro.
5. No PR, o job `secrets` verifica todo o histórico e passa.
6. O hook está versionado como executável e com LF.

## Fora de escopo
Regras próprias do gitleaks, outras checagens de CI e permissões do agente.
