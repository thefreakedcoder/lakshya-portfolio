import { Badge, Bar, Bubble, Button, Chart, Collapse, Count, Fly, Segmented, Stage, Text, Thread, Window, type Act, type Rect } from '../../stageshow/kit'
import './logistics.css'

// The hero: the WhatsApp logistics platform. A customer whose delivery failed
// answers the bot on WhatsApp; the answer rides into the ops dashboard as a
// new resolved row and the NDR rate ticks down. Then the dashboard switches
// courier (the unified API: one queue, two partners) and it happens again for
// an address check. The courier switch is the visible cause of the reset; each
// scene resets while it is out of sight.
//
// Gold: subscriptions (a satellite whose action flies a chip into a new row,
// a metric rolling a beat later, a second scene as the reset), on the site's
// mono look (Planner and WorshipSync shots).
//
// Real strings: NDR queue, the two couriers, NDR rate and its value, the
// -28% badge, the bot's question, the two quick replies, the reply, the new
// row's order and status. Everything else is placeholder bars.

type Scene = {
  courier: string
  note: string
  ask: string
  replies: [string, string]
  order: string
  status: string
  rate: number
  history: number[]
}

const SCENES: Scene[] = [
  {
    courier: 'Shadowfax',
    note: 'Delivery failed today.',
    ask: 'Shall we try again tomorrow?',
    replies: ['Tomorrow', 'Pick a date'],
    order: '#48213',
    status: 'Reattempt tomorrow',
    rate: 8.4,
    history: [11.8, 11.6, 11.1, 10.9, 10.2, 9.9, 9.4, 9.1, 8.8, 8.4],
  },
  {
    courier: 'Shipyaari',
    note: 'Out for delivery.',
    ask: 'Is this still the right address?',
    replies: ['Confirm', 'Edit'],
    order: '#77140',
    status: 'Address confirmed',
    rate: 6.9,
    history: [9.6, 9.4, 9.5, 8.9, 8.4, 8.2, 7.8, 7.5, 7.1, 6.9],
  },
]

type S = {
  scene: number
  sent: [boolean, boolean]
  open: [boolean, boolean]
  landed: [boolean, boolean]
  fly: null | { scene: number; from: Rect; to: Rect; go: boolean }
}

const START: S = { scene: 0, sent: [false, false], open: [false, false], landed: [false, false], fly: null }
const POSTER: S = { ...START, sent: [true, false], open: [true, false], landed: [true, false] }

const set2 = <T,>(pair: [T, T], i: number, v: T): [T, T] => (i === 0 ? [v, pair[1]] : [pair[0], v])
const pct = (n: number) => `${n.toFixed(1)}%`

const REST = { wide: { x: 120, y: 380 }, compact: { x: 60, y: 430 } }

async function resolve(a: Act<S>, sc: number) {
  // The customer taps the quick reply on their phone
  await a.move({ at: `reply-${sc}`, x: 0.5, y: 0.55 })
  await a.wait(120)
  await a.click({ at: `reply-${sc}`, x: 0.5, y: 0.55 })
  await a.set((s) => ({ sent: set2(s.sent, sc, true) }))
  await a.wait(700)
  // The answer leaves the chat as the queue's new status: measured where the
  // row will sit once open (top of the list), from the reply bubble
  const list = a.rect(`list-${sc}`, { layout: true })
  const row = a.rect(`row-${sc}`, { layout: true })
  const pill = a.rect(`pill-${sc}`, { layout: true })
  const bubble = a.rect(`sent-${sc}`, { layout: true })
  // The closed Collapse offsets its row, so place the pill from the row's own
  // layout: centered in its 40px box above the 1px rule
  const to = { ...pill, y: list.y + (row.height - 1 - pill.height) / 2 }
  const from = { x: bubble.x + bubble.width - pill.width, y: bubble.y + bubble.height / 2 - pill.height / 2, width: pill.width, height: pill.height }
  await a.set({ fly: { scene: sc, from, to, go: false } })
  await a.wait(220)
  await a.set((s) => ({ open: set2(s.open, sc, true), fly: { ...s.fly!, go: true } }))
  await a.wait(900)
  // Landed: the row's own pill takes over in the frame the chip goes; the
  // rate rolls a beat later
  await a.set((s) => ({ fly: null, landed: set2(s.landed, sc, true) }))
}

async function script(a: Act<S>) {
  await a.wait(1000)
  a.mark('reply')
  await resolve(a, 0)
  a.move(REST[a.layout], { duration: 900 })
  await a.wait(2600)

  a.mark('courier')
  await a.set({ scene: 1 })
  await a.wait(800)
  await a.snap((s) => ({ sent: set2(s.sent, 0, false), open: set2(s.open, 0, false), landed: set2(s.landed, 0, false) }))
  await a.wait(400)
  await resolve(a, 1)
  a.move(REST[a.layout], { duration: 900 })
  await a.wait(2600)

  await a.set({ scene: 0 })
  await a.wait(800)
  await a.snap((s) => ({ sent: set2(s.sent, 1, false), open: set2(s.open, 1, false), landed: set2(s.landed, 1, false) }))
  await a.wait(300)
}

function Chat({ sc, s }: { sc: number; s: S }) {
  const scene = SCENES[sc]
  return (
    <section className="lx-chat" data-in={s.scene === sc || undefined} aria-hidden={s.scene !== sc || undefined}>
      <div className="lx-chat__head">
        <Text className="lx-strong">Delivery assistant</Text>
        <Text className="lx-muted">{scene.order}</Text>
      </div>
      <Thread app="sms" className="lx-thread">
        <Bubble from="them">{scene.note}</Bubble>
        <Bubble from="them">{scene.ask}</Bubble>
        {s.sent[sc] && (
          <Bubble from="me" data-target={`sent-${sc}`}>
            {scene.replies[0]}
          </Bubble>
        )}
      </Thread>
      <div className="lx-replies">
        <Button size="small" data-target={`reply-${sc}`} data-cursor="pointer">
          {scene.replies[0]}
        </Button>
        <Button size="small">{scene.replies[1]}</Button>
      </div>
    </section>
  )
}

const OLD = [
  { id: 44, what: 78, pill: 64 },
  { id: 40, what: 60, pill: 82 },
  { id: 46, what: 70, pill: 58 },
  { id: 42, what: 54, pill: 74 },
]

function Queue({ sc, s, compact }: { sc: number; s: S; compact: boolean }) {
  const scene = SCENES[sc]
  const rate = s.landed[sc] ? scene.rate - 0.1 : scene.rate
  const data = [...scene.history.slice(0, -1), rate]
  return (
    <div className="lx-scene" data-on={s.scene === sc || undefined} aria-hidden={s.scene !== sc || undefined}>
      <div className="lx-metric">
        <div className="lx-metric__text">
          <div className="lx-metric__line">
            <Text className="lx-muted">NDR rate</Text>
            <Badge tone="success">−28%</Badge>
          </div>
          <Count className="lx-rate" value={rate} format={pct} duration={900} />
        </div>
        <Chart data={data} width={compact ? 96 : 132} height={46} className="lx-chart" />
      </div>
      <div className="lx-list" data-target={`list-${sc}`}>
        <Collapse open={s.open[sc]} reveal="clip">
          <div className="lx-row" data-target={`row-${sc}`} data-landed={s.landed[sc] || undefined}>
            <span className="lx-id">{scene.order}</span>
            <span className="lx-what">
              <Bar w={compact ? 40 : 64} h={6} tone={3} />
            </span>
            <span className="lx-pill" data-target={`pill-${sc}`}>
              {scene.status}
            </span>
          </div>
        </Collapse>
        {OLD.map((r, i) => (
          <div key={i} className="lx-row lx-row--old">
            <Bar w={r.id} h={6} tone={3} />
            <span className="lx-what">
              <Bar w={compact ? r.what * 0.6 : r.what} h={6} tone={2} />
            </span>
            <Bar w={r.pill} h={16} r={8} tone={1} />
          </div>
        ))}
      </div>
    </div>
  )
}

export function LogisticsShot({ theme = 'light' }: { theme?: 'light' | 'dark' }) {
  return (
    <Stage<S>
      width={640}
      height={400}
      compact={{ below: 520, width: 358, height: 460 }}
      initial={START}
      poster={POSTER}
      script={script}
      play="loop"
      theme={theme}
      palette="mono"
      cursor={{ at: REST, style: 'touch' }}
      className="lx"
    >
      {(s, _rect, layout) => {
        const compact = layout === 'compact'
        return (
          <>
            <Window className="lx-window" body={{ className: 'lx-body' }}>
              <aside className="lx-rail">
                {[0, 1, 2, 3].map((i) => (
                  <Bar key={i} w={16} h={16} r={5} tone={i === 1 ? 4 : 2} />
                ))}
              </aside>
              <main className="lx-main">
                <div className="lx-head">
                  <Text className="lx-title">NDR queue</Text>
                  <Segmented className="lx-seg" items={SCENES.map((c) => c.courier)} value={s.scene} />
                </div>
                <div className="lx-scenes">
                  <Queue sc={0} s={s} compact={compact} />
                  <Queue sc={1} s={s} compact={compact} />
                </div>
              </main>
            </Window>
            <Chat sc={0} s={s} />
            <Chat sc={1} s={s} />
            {s.fly && (
              <Fly from={s.fly.from} to={s.fly.to} go={s.fly.go} held duration={900}>
                <span className="lx-pill lx-pill--chip">{SCENES[s.fly.scene].status}</span>
              </Fly>
            )}
          </>
        )
      }}
    </Stage>
  )
}
