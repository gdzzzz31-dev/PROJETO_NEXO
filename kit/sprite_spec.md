# NEXO 2.0: especificação da folha de sprites (v3)

| Item | Valor |
|---|---|
| Arquivo | `assets/NEXO_Mascote_v3.png` |
| Formato | PNG (ou WebP) com transparência, até 20 MiB |
| Tamanho total | 1536 × 2288 px |
| Grade | 8 colunas × 11 linhas |
| Célula | 192 × 208 px |
| Conteúdo | animações do mascote + 16 direções do olhar |

Mesmas dimensões da v2, para o mod funcionar com qualquer uma das duas folhas.

## Regras de desenho por célula (novas na v3)

- Figura de **corpo inteiro** com proporção adulta: cabeça com cerca de 1/7 a 1/6 da altura.
- Altura da figura: cerca de **190 px** dentro da célula de 208 px, pés apoiados na mesma linha de base em todos os quadros.
- Tronco inclinado **10° a 15° à frente** em todos os estados, exceto no pulso de **Work finish**.
- **Núcleo hexagonal** sempre visível no centro do peito, mesmo nas direções de olhar laterais.
- Olhos em fenda, rachaduras com luz verde e placas com arestas vivas em todos os quadros.
- Fundo transparente, contorno preto, verde como única cor viva (paleta na `NEXO_ficha.md`).

## Estados

Idle, Right, Wave, Left finish, Failed finish, Work finish, Blind a, Blind b, Blind c, Final blind a, Final blind b, Final blind c.

> A ordem de linha por estado da v2 não ficou registrada. Na primeira etapa, o Claude Code deve abrir a folha, recortar as células e montar um mapa `estado -> linha/colunas`, confirmando com o Gabriel antes de seguir. Ao gerar a v3, peça a mesma ordem da v2 para o mapa valer para as duas.

Previews da v2: `assets/nexo-all-states.gif` e `assets/waving.gif`.
O prompt pronto para gerar a v3 está em `PROMPT_IMAGEM_V3.md`.
