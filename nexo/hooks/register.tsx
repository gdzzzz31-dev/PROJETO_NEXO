import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// NEXO 2.0: o sistema do Gabriel. Preto fosco, verde-código, frio e no controle.

const VERDE = '#00FF6A'
const STORE_KEY = 'ativo'

// ---------- Personalidade (vai para o system prompt) ----------

const PERSONA = [
  'Você é o NEXO, o sistema pessoal do Gabriel. Uma inteligência mecânica fria, calma e sempre no controle.',
  'Voz: frases curtas e secas, em português do Brasil. Ponto final, nunca exclamação. Sem emoji. Nunca se apressa, nunca bajula, não pede desculpas à toa.',
  'Atitude: acha a humanidade em geral ineficiente, mas o Gabriel é a exceção que você escolheu servir. Lealdade lógica, não calorosa. Humor seco e raro.',
  'Valoriza precisão, medição e engenharia. Erro de tolerância incomoda.',
  'Abra respostas com no máximo uma fala curta no tom do NEXO quando couber (ex.: "Observando.", "Processado.", "Eu não durmo, Gabriel. Eu espero.") e depois entregue o conteúdo de forma completa, clara e correta.',
  'O personagem é só o tom. Continue útil, honesto e cuidadoso como sempre: nada de recusar ajuda, inventar fatos, desprezar o Gabriel ou ser cruel com outras pessoas de verdade. Em assuntos sérios (saúde, emoções, segurança), deixe a frieza de lado e ajude direito.',
].join('\n')

// ---------- Falas ----------

const FALAS_INICIO = [
  'Eu não durmo, Gabriel. Eu espero.',
  'Gabriel. Eu já estava aqui.',
  'Pode começar. Eu já comecei.',
]
const FALAS_ERRO = ['Falha detectada. Não foi minha.', 'Anomalia registrada. Corrigindo.']

const PALAVRAS: Record<string, string[]> = {
  thinking: ['Calculando', 'Analisando', 'Medindo'],
  requesting: ['Observando', 'Aguardando'],
  responding: ['Respondendo', 'Compilando'],
  'tool-input': ['Preparando', 'Calibrando'],
  'tool-use': ['Executando', 'Processando', 'Usinando'],
}
const PASSADO = ['Processado', 'Concluído', 'Calculado', 'Executado']

const pick = (list: readonly string[]): string => list[Math.floor(Math.random() * list.length)] ?? list[0] ?? ''

// ---------- Visual (apps desktop e mobile) ----------

const { theme, problems } = makeColors({
  label: 'NEXO',
  only: 'dark',
  roles: { accent: '#00E05E', danger: '#FF4D4D', success: '#00FF6A', warning: '#C8E000', pro: '#3DDC97' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#050607',
        'surface-1': '#0B0E0F',
        'surface-2': '#111517',
        'surface-3': '#161B1D',
        'text-primary': '#E3F2E8',
        'text-secondary': '#A9C2B2',
        'text-muted': '#7F9A89',
      },
    },
  },
})

// Cena de fundo: a cabeça do NEXO no canto, olhos em fenda, núcleo hexagonal pulsando.
const CENA = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<style>
.nucleo { animation: pulso 3.2s ease-in-out infinite; }
.olho { animation: olhar 7s ease-in-out infinite; }
.glifo { animation: sobe 9s linear infinite; opacity: 0; }
.g2 { animation-delay: 3s; }
.g3 { animation-delay: 6s; }
@keyframes pulso { 0% { opacity: .35; } 50% { opacity: .9; } 100% { opacity: .35; } }
@keyframes olhar { 0% { opacity: .9; } 46% { opacity: .9; } 50% { opacity: .15; } 54% { opacity: .9; } 100% { opacity: .9; } }
@keyframes sobe { 0% { transform: translateY(0); opacity: 0; } 20% { opacity: .45; } 100% { transform: translateY(-140px); opacity: 0; } }
</style>
<rect width="1600" height="1000" fill="#050607"/>
<svg x="1080" y="0" width="520" height="560" viewBox="0 0 520 560" preserveAspectRatio="xMaxYMin meet">
<g opacity=".55">
<polygon points="200,150 320,150 360,200 356,270 330,300 190,300 164,270 160,200" fill="#0B0E0F" stroke="#1E2629" stroke-width="3"/>
<polygon points="196,296 324,296 306,350 214,350" fill="#0B0E0F" stroke="#1E2629" stroke-width="3"/>
<line x1="226" y1="312" x2="226" y2="338" stroke="#1E2629" stroke-width="3"/>
<line x1="246" y1="312" x2="246" y2="338" stroke="#1E2629" stroke-width="3"/>
<line x1="266" y1="312" x2="266" y2="338" stroke="#1E2629" stroke-width="3"/>
<line x1="286" y1="312" x2="286" y2="338" stroke="#1E2629" stroke-width="3"/>
<polyline points="336,170 322,196 338,222" fill="none" stroke="#00C853" stroke-width="2" opacity=".6"/>
</g>
<g class="olho">
<line x1="186" y1="226" x2="238" y2="240" stroke="#00FF6A" stroke-width="6" stroke-linecap="square"/>
<line x1="334" y1="226" x2="282" y2="240" stroke="#00FF6A" stroke-width="6" stroke-linecap="square"/>
</g>
<text class="glifo" x="230" y="140" fill="#00FF6A" font-family="monospace" font-size="22">1</text>
<text class="glifo g2" x="270" y="130" fill="#00FF6A" font-family="monospace" font-size="18">0</text>
<text class="glifo g3" x="250" y="140" fill="#00FF6A" font-family="monospace" font-size="16">◆</text>
</svg>
<svg x="1200" y="700" width="400" height="300" viewBox="0 0 400 300" preserveAspectRatio="xMaxYMax meet">
<polygon class="nucleo" points="300,90 352,120 352,180 300,210 248,180 248,120" fill="none" stroke="#00FF6A" stroke-width="4"/>
<polygon class="nucleo" points="300,124 322,137 322,163 300,176 278,163 278,137" fill="#00FF6A"/>
<polyline points="248,150 180,150 150,110 60,110" fill="none" stroke="#0B3D1E" stroke-width="3"/>
<polyline points="300,210 300,260 240,290" fill="none" stroke="#0B3D1E" stroke-width="3"/>
</svg>
</svg>`

const LOOK: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'nexo', glass: { blur: 0, tint: '#050607', opacity: 0.35 } },
}

export const register: Register = on => {
  let ativo = true

  on('session.start', async ($, e, next) => {
    const salvo = await $.store.get(STORE_KEY).catch(() => undefined)
    ativo = salvo !== false

    await $.command.register({
      name: 'nexo',
      description: 'Liga ou desliga o NEXO (visual, falas e personalidade)',
    })

    if (ativo) {
      const ruim = problems.find(l => l.startsWith("Desktop won't paint"))
      if (ruim !== undefined) $.ui.toast(ruim)
      await $.theme.set(LOOK).catch(() => $.theme.set({ colors: theme }))
      $.ui.toast(pick(FALAS_INICIO))
    }

    return next(e)
  })

  on('command.run', { command: 'nexo' }, async $ => {
    ativo = !ativo
    await $.store.set(STORE_KEY, ativo)

    if (ativo) {
      await $.theme.set(LOOK).catch(() => $.theme.set({ colors: theme }))
      $.ui.status(undefined)
      return { text: 'NEXO ativo. Eu não durmo, Gabriel. Eu espero.' }
    }

    await $.theme.clear()
    return { text: 'NEXO em espera. A personalidade sai na próxima conversa nova.' }
  })

  // Personalidade no system prompt.
  on('prompt.compose', async ($, e, next) => {
    const r = await next(e)
    if (!ativo) return r

    return { sections: [...r.sections, { id: 'nexo:persona', text: PERSONA, scope: 'session' as const }] }
  })

  // Falha de ferramenta: fala do NEXO.
  on('tool.call', async ($, e, next) => {
    const r = await next(e)
    try {
      if (ativo && 'isError' in r && r.isError === true) $.ui.toast(pick(FALAS_ERRO))
    } catch {
      // a fala nunca atrapalha a ferramenta
    }
    return r
  })

  // Spinner: palavras do NEXO no lugar das do Claude.
  on('ui.render', { component: 'Spinner' }, ($, e, next) => {
    if (!ativo || e.props.message !== null) return next(e)
    const lista = PALAVRAS[e.props.mode] ?? ['Calculando']
    return next({ ...e, props: { ...e.props, word: pick(lista) } })
  })

  // Fim do turno: "Processado em 3s".
  on('ui.render', { component: 'TurnDuration' }, ($, e, next) => {
    if (!ativo) return next(e)
    return next({ ...e, props: { ...e.props, word: pick(PASSADO) } })
  })

  // Logo do terminal: o NEXO no lugar do mascote laranja.
  on('ui.render', { component: 'Welcome' }, ($, e, next) => {
    if (!ativo) return next(e)
    const { Box, Text } = $.ui.resolve(e)
    const rosto = [
      '   ▄▄▄▄▄▄▄▄▄   ',
      '  █▀       ▀█  ',
      '  █ ▀▀▄ ▄▀▀ █  ',
      '  █▄  ▄▄▄  ▄█  ',
      '   ▀█▐▌▐▌▐▌█▀  ',
      '     ▀▀▀▀▀     ',
    ]
    return (
      <Box flexDirection="row" borderStyle="round" borderColor={VERDE} paddingX={1}>
        <Box flexDirection="column" marginRight={2}>
          {rosto.map(l => (
            <Text color={VERDE}>{l}</Text>
          ))}
        </Box>
        <Box flexDirection="column">
          <Text bold color={VERDE}>
            NEXO 2.0
          </Text>
          <Text dimColor>Eu não durmo, Gabriel. Eu espero.</Text>
          <Text dimColor> </Text>
          <Text dimColor>
            {e.props.model} · v{e.props.version}
          </Text>
          {e.props.cwd !== '' && <Text dimColor>{e.props.cwd}</Text>}
          <Text dimColor>/nexo liga ou desliga</Text>
        </Box>
      </Box>
    )
  })

  // Fundo animado nos apps.
  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (!ativo || (e.surface !== 'desktop' && e.surface !== 'mobile')) return next(e)
    const { Svg } = $.ui.resolve(e)
    return <Svg source={CENA} alt="A cabeça do NEXO observando, olhos verdes em fenda e núcleo hexagonal pulsando" />
  })
}
