# 0010: Tokens e contraste

## Por quê
A paleta precisa mudar em um só lugar, e nenhuma troca de cor pode
deixar texto ilegível sem que o build avise.

## O quê
- `src/design/tokens.ts`: primitivos (valores) e semânticos (uso). Cada
  semântico de texto, borda de controle ou foco declara em que fundos é
  usado e o mínimo exigido.
- `src/design/contrast.ts`: contraste pela fórmula da WCAG 2.2, reaproveitado
  pela página do design system (0012).
- `scripts/check-contrast.ts`: confere todos os pares declarados e falha
  com o par, o valor e o mínimo. Roda no início do `npm run build`.
- `src/pages/tokens.css.ts`: gera o `/tokens.css` com as variáveis CSS dos
  semânticos. A página `/` passa a usá-lo.
- `CLAUDE.md` e README atualizados.

## Decisões
- **Mínimos:** texto 4,5:1; texto grande 3:1; borda de controle e foco 3:1.
- **Neons fora dos pares:** são decorativos (barras, fios, detalhes) e
  nunca carregam texto ou informação sozinhos.
- **Só os semânticos viram variáveis CSS:** componentes não têm como usar um
  primitivo direto.
- **Script em TypeScript:** o Node 26 roda `.ts` sem compilação, e o
  `astro check` confere os tipos.
- **Cores** (contraste contra o fundo e a superfície, truncado em uma casa):

| Token | Cor | Contraste |
|---|---|---|
| Fundo da página | `#F6F7F9` | — |
| Superfície | `#FFFFFF` | — |
| Texto | `#15171C` | 16,7 / 17,9 |
| Texto secundário | `#4B5260` | 7,3 / 7,8 |
| Borda de controle | `#7B8291` | 3,5 / 3,8 |
| Divisor (decorativo) | `#D6DAE1` | — |
| Foco | `#00687A` | 6,0 / 6,4 |
| Software: neon / texto | `#00E1F0` / `#00687A` | — / 6,0 / 6,4 |
| Software com IA: neon / texto | `#FF2BD1` / `#A1127E` | — / 6,7 / 7,2 |
| Produtos de IA: neon / texto | `#FFE500` / `#7A5C00` | — / 5,8 / 6,2 |

## Critérios de aceite
1. `npm run build` passa com a paleta acima.
2. Trocar o texto secundário por uma cor abaixo de 4,5:1 quebra o build com
   o par, o valor e o mínimo.
3. Trocar um primitivo em `tokens.ts` muda a variável no `/tokens.css` sem
   mexer em outro arquivo.
4. O `/tokens.css` só tem variáveis de semânticos.
5. Os valores calculados batem com os de uma ferramenta externa de
   contraste em três pares.
6. CI verde.

## Fora de escopo
Fontes (0011), espaçamento, forma e efeitos (0012), tema escuro.
