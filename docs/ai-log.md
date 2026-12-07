# Registro de erros da IA

Erros reais cometidos pela IA neste projeto, como foram percebidos e o que
passou a evitá-los. Começa em 2026-12-01; nada anterior é registrado.

## Formato
Uma seção por erro, da mais recente para a mais antiga:

```markdown
### AAAA-MM-DD: resumo do erro

- **Erro:** o que a IA fez de errado.
- **Como foi pego:** revisão, hook, CI ou teste, e por quem.
- **Prevenção:** link para a regra, o hook ou o commit que evita a repetição;
  ou "pendente", se ainda não houver.
```

## Registros

### 2026-12-07: campo do ruleset trocado sem pedido

- **Erro:** ao incluir o check `ci` no ruleset da `main` (spec 0009), a IA
  escreveu à mão o JSON do `PUT`, que substitui a regra inteira, e omitiu o
  campo `require_extra_approval_for_unattributed_changes`. O GitHub aplicou
  o padrão `true` no lugar do `false` original. O valor foi restaurado com
  um segundo `PUT` segundos depois, antes de qualquer merge.
- **Como foi pego:** pela própria IA, ao ler a resposta da API, e informado
  a Marise.
- **Prevenção:** regra no [`CLAUDE.md`](../CLAUDE.md): mudança de
  configuração no GitHub parte do JSON atual devolvido pela API, e o antes e
  o depois são comparados campo a campo.
