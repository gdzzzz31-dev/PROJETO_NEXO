# Prompt para colar no Claude Code

Cole o texto abaixo no Claude Code (terminal ou aba Code do Claude Desktop), com esta pasta `NEXO_kit` aberta como diretório de trabalho.

---

Quero transformar o **NEXO 2.0**, meu mascote, num **mod do Claude** que fique visível na interface enquanto eu trabalho. Use a skill de criação de mods (plugin-authoring).

Leia antes de começar:
- `NEXO_ficha.md`: visual oficial do NEXO 2.0, personalidade, voz e estados.
- `sprite_spec.md`: grade da folha de sprites.
- `assets/`: a arte (`NEXO_Mascote_v3.png` se existir; senão `NEXO_Mascote_v2.png`) e os GIFs.

## Etapa 1: mapear a arte
1. Abra a folha de sprites (v3 se houver, senão v2), recorte a grade 8×11 (células de 192×208) e gere um mapa `estado -> frames`.
2. Me mostre uma prévia de cada estado e confirme o mapa comigo antes de seguir.

## Etapa 2: o mod
Monte um mod em que o NEXO:
- Fica num cantinho ou painel lateral, no estado **Idle**: inclinado pra frente, imóvel, inclinando a cabeça devagar.
- Muda de estado conforme o que o Claude está fazendo:
  - trabalhando ou chamando ferramentas → **Work** (reorganiza código entre os dedos, núcleo pulsa mais rápido)
  - tarefa concluída → **Work finish** (núcleo dá um pulso forte)
  - erro ou ferramenta falhou → **Failed finish** (glitch, rachaduras brilham, crânio aparece)
  - início de conversa → **Wave** (gesto contido de dois dedos)
- Mostra uma fala do NEXO (balão ou toast) nos eventos principais, usando **apenas** as falas e o tom da ficha: curtas, secas, frias, sem exclamação e sem emoji. A fala de assinatura é "Eu não durmo, Gabriel. Eu espero."
- Tem um comando `/nexo` que liga e desliga o mascote.

## Etapa 3: reforçar o visual do NEXO 2.0 em código
Com CSS/SVG/canvas por cima do sprite, aplique as seis regras do visual oficial que derem para fazer em código:
- **núcleo hexagonal** no peito pulsando devagar (como respiração), mais rápido no Work
- **rachaduras** com brilho verde que se intensifica no erro
- **olhos em fenda** com brilho verde
- glifos verdes subindo e sumindo do topo da cabeça
- efeito de **glitch** (deslocamento RGB e scanlines) no estado de erro
- leve inclinação para a frente do sprite, se a arte for a v2 (que é ereta)

Se a folha ainda for a v2, lembre-me de gerar a v3 com o `PROMPT_IMAGEM_V3.md`. O NEXO é um **personagem original**: não copie nenhum robô, vilão ou personagem existente.

## Regras
- Português do Brasil em tudo que aparece para mim.
- Nada de bloquear a interface: o NEXO precisa ser leve e discreto.
- Me mostre e teste cada etapa antes de passar para a próxima.
