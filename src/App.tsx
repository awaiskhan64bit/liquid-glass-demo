import { HugeiconsIcon } from '@hugeicons/react'
import { CloudIcon, NavigationIcon, PencilIcon, RotateCcwIcon } from '@hugeicons/core-free-icons'
import { useEffect, useState, useSyncExternalStore, type CSSProperties } from 'react'

import {
  GlassActionButton,
  GlassBadge,
  GlassButton,
  GlassCard,
  GlassCounter,
  GlassSlideToConfirm,
  GlassTabs,
} from '@/components/liquid-glass'
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
  GlassDialogTrigger,
} from '@/components/liquid-glass/glass-dialog'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/* ------------------------------------------------------------------ */
/* Colourful moving background: flat-colour shapes, translate only,   */
/* so the glass has something to bend.                                 */
/* ------------------------------------------------------------------ */
const SHAPES = [
  { bg: '#0a84ff', w: 340, h: 340, r: '50%', top: '4%', left: '-4%', dx: 60, dy: 40, s: 26 },
  { bg: '#ff375f', w: 260, h: 260, r: '50%', top: '18%', left: '78%', dx: -70, dy: 50, s: 32 },
  { bg: '#30d158', w: 200, h: 200, r: '24px', top: '44%', left: '8%', dx: 90, dy: -30, s: 22 },
  { bg: '#ffd60a', w: 300, h: 180, r: '90px', top: '62%', left: '62%', dx: -60, dy: -60, s: 28 },
  { bg: '#bf5af2', w: 220, h: 220, r: '50%', top: '80%', left: '20%', dx: 70, dy: 30, s: 24 },
  { bg: '#ff6b3d', w: 180, h: 180, r: '24px', top: '30%', left: '45%', dx: -50, dy: 70, s: 30 },
]

function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden" style={{ background: '#101018' }}>
      {SHAPES.map((sh, i) => (
        <span
          key={i}
          className="absolute"
          style={{
            background: sh.bg,
            width: sh.w,
            height: sh.h,
            borderRadius: sh.r,
            top: sh.top,
            left: sh.left,
            animation: `drift-${i} ${sh.s}s ease-in-out infinite alternate`,
          }}
        />
      ))}
      <style>{SHAPES.map((sh, i) => `@keyframes drift-${i} { from { transform: translate(0, 0); } to { transform: translate(${sh.dx}px, ${sh.dy}px); } }`).join('\n')}</style>
    </div>
  )
}

function Section({ title, verb, children }: { title: string; verb: string; children: React.ReactNode }) {
  return (
    <section className="rounded-[28px] border border-white/15 bg-black/25 p-6 backdrop-blur-sm sm:p-8">
      <h2 className="text-xl font-semibold tracking-tight text-white">{title}</h2>
      <p className="mt-1 text-sm text-white/60">{verb}</p>
      <div className="mt-6 flex justify-center">{children}</div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Demos below are copied from the Liquid Glass docs demos, as-is.     */
/* ------------------------------------------------------------------ */

function ButtonsDemo() {
  return (
    <div className="flex flex-col items-center gap-10">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <GlassButton material="tinted" size="lg" className="bg-blue-600 text-white">
          Continue
        </GlassButton>
        <GlassButton material="tinted" size="lg" className="bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
          Publish
        </GlassButton>
        <GlassButton material="tinted" size="lg" className="bg-rose-600 text-white">
          Delete
        </GlassButton>
        <GlassButton material="tinted" size="lg" className="border border-black/15 bg-white text-neutral-900">
          Cancel
        </GlassButton>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <GlassButton material="tinted" size="sm" className="bg-emerald-600 text-white">
          Small
        </GlassButton>
        <GlassButton material="tinted" size="md" className="bg-emerald-600 text-white">
          Medium
        </GlassButton>
        <GlassButton material="tinted" size="lg" className="bg-emerald-600 text-white">
          Large
        </GlassButton>
        <GlassButton material="tinted" size="xl" className="bg-emerald-600 text-white">
          Extra large
        </GlassButton>
      </div>
    </div>
  )
}

const BLUE = ['#0b3fb8', '#0a6cff', '#5aa9ff', '#d6e9ff']

function ActionButtonDemo() {
  const [run, setRun] = useState(0)
  return (
    <div className="flex flex-col items-center gap-6">
      <GlassActionButton
        resetKey={run}
        size="lg"
        material="tinted"
        className="bg-[#0a6cff] text-white"
        pendingLabel="Deploying"
        successLabel="Deployed"
        onAction={() => wait(1400)}
        sweep={{ from: 'center', colors: BLUE }}
      >
        Deploy to production
      </GlassActionButton>
      <button
        type="button"
        onClick={() => setRun((n) => n + 1)}
        className="flex cursor-pointer items-center gap-1.5 text-sm text-white/70 hover:text-white"
      >
        <HugeiconsIcon icon={RotateCcwIcon} className="size-3.5" />
        Start over
      </button>
    </div>
  )
}

const distance = { day: 8.4, week: 52.1, month: 214, year: 2480 }
const NARROW = '(max-width: 359px)'
const watchNarrow = (change: () => void) => {
  const query = matchMedia(NARROW)
  query.addEventListener('change', change)
  return () => query.removeEventListener('change', change)
}

function TabsDemo() {
  const [range, setRange] = useState<keyof typeof distance>('week')
  const narrow = useSyncExternalStore(watchNarrow, () => matchMedia(NARROW).matches, () => false)
  return (
    <div className="flex flex-col items-center gap-8">
      <div className="text-center">
        <p className="text-6xl font-semibold tracking-tight text-white tabular-nums">
          <GlassCounter value={distance[range]} locales="en-US" />
          <span className="ml-1.5 text-2xl font-medium text-white/50">km</span>
        </p>
        <p className="mt-2 text-sm text-white/60">Distance this {range}</p>
      </div>
      <GlassTabs
        aria-label="Range"
        size={narrow ? 'sm' : 'lg'}
        value={range}
        onValueChange={setRange}
        options={[
          { value: 'day', label: 'Day' },
          { value: 'week', label: 'Week' },
          { value: 'month', label: 'Month' },
          { value: 'year', label: 'Year' },
        ]}
      />
    </div>
  )
}

function BadgeDemo() {
  const [month, setMonth] = useState('Kasım')
  useEffect(() => {
    setMonth(new Intl.DateTimeFormat('tr-TR', { month: 'long' }).format(new Date()))
  }, [])
  return (
    <div className="relative w-full max-w-xs rounded-[28px] border border-white/20 bg-white/10 p-6">
      <p className="text-2xl text-white">{month}</p>
      <p className="mt-2 text-sm leading-relaxed text-white/70">Sliders, switches and checkboxes, now in liquid glass.</p>
      <GlassBadge className="absolute -top-2.5 -right-2.5 bg-orange-600">New</GlassBadge>
    </div>
  )
}

const colours = ['#0a84ff', '#ff6b3d', '#30d158', '#ff375f', '#ffd60a', '#bf5af2']

function Row({ shift, seconds, reverse = false }: { shift: number; seconds: number; reverse?: boolean }) {
  const pills = [...colours, ...colours].map((_, i) => colours[(i + shift) % colours.length])
  return (
    <div
      data-glass-marquee
      className="flex w-max"
      style={{ '--glass-marquee-duration': `${seconds}s`, animationDirection: reverse ? 'reverse' : undefined } as CSSProperties}
    >
      {[0, 1].map((half) => (
        <div key={half} className="flex gap-3 pr-3">
          {pills.map((colour, i) => (
            <span key={i} className="h-12 w-24 shrink-0 rounded-full" style={{ background: colour }} />
          ))}
        </div>
      ))}
    </div>
  )
}

const FADE = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 1" preserveAspectRatio="none"><linearGradient id="f"><stop offset="0" stop-opacity="0"/><stop offset=".1"/><stop offset=".9"/><stop offset="1" stop-opacity="0"/></linearGradient><rect width="100" height="1" fill="url(#f)"/></svg>',
)}")`
const fade: CSSProperties = {
  maskImage: FADE,
  WebkitMaskImage: FADE,
  maskSize: '100% 100%',
  WebkitMaskSize: '100% 100%',
  maskRepeat: 'no-repeat',
  WebkitMaskRepeat: 'no-repeat',
}

function useToday() {
  const [today, setToday] = useState<Date | null>(null)
  useEffect(() => setToday(new Date()), [])
  return today
}

function CardDemo() {
  const today = useToday()
  const events = [
    { title: 'Design review', note: '10:00 · Studio', colour: '#0a84ff' },
    { title: 'Team standup', note: '14:30 · Room 4', colour: '#ff6b3d' },
  ]
  return (
    <div data-bleed className="@container relative flex w-full items-center justify-center gap-5 py-14">
      <div aria-hidden className="absolute inset-0 flex flex-col justify-center gap-3 overflow-hidden" style={fade}>
        <Row shift={0} seconds={40} />
        <Row shift={3} seconds={48} reverse />
      </div>

      <GlassCard live className="flex size-44 flex-col justify-between p-4">
        <div>
          <p className="flex items-center gap-1 text-[13px] font-semibold">
            Istanbul
            <HugeiconsIcon icon={NavigationIcon} className="size-2.5 fill-current" />
          </p>
          <p className="mt-0.5 text-[44px] leading-none font-light tracking-[-0.04em]">16°</p>
        </div>
        <div className="text-[12px] leading-snug font-semibold">
          <HugeiconsIcon icon={CloudIcon} className="mb-1 size-4 fill-current" />
          <p>Cloudy</p>
          <p className="opacity-60">H:19° L:15°</p>
        </div>
      </GlassCard>

      <GlassCard live className="hidden h-44 w-64 flex-col justify-between p-5 @min-[452px]:flex">
        <div className="flex items-baseline justify-between">
          <p className="text-[14px] font-semibold">{today ? today.toLocaleDateString(undefined, { weekday: 'long' }) : 'Today'}</p>
          <p className="text-[34px] leading-none font-semibold tracking-[-0.05em] tabular-nums">{today?.getDate()}</p>
        </div>
        <ul className="flex flex-col gap-2">
          {events.map((e) => (
            <li key={e.title} className="flex items-stretch gap-2.5">
              <span className="w-1 shrink-0 rounded-full" style={{ background: e.colour }} />
              <span>
                <span className="block text-[13px] leading-tight font-semibold">{e.title}</span>
                <span className="block text-[11px] font-medium opacity-60">{e.note}</span>
              </span>
            </li>
          ))}
        </ul>
      </GlassCard>
    </div>
  )
}

function SlideToConfirmDemo() {
  return (
    <GlassSlideToConfirm className="max-w-64" size="xl" pendingLabel="Sending" successLabel="Sent" resetAfter={2600} onConfirm={() => wait(1400)}>
      Send
    </GlassSlideToConfirm>
  )
}

function ControlsDemo() {
  const [brightness, setBrightness] = useState(40)
  const [on, setOn] = useState(true)
  const [remember, setRemember] = useState(true)
  return (
    <div className="flex w-full max-w-sm flex-col gap-8">
      <RangeSlider label="Brightness" value={brightness} onChange={setBrightness} startIcon="moon" endIcon="sun" />
      <Switch label="Notifications" description="Banners and sounds" checked={on} onChange={setOn} />
      <div className="flex flex-col gap-4">
        <Checkbox label="Remember this device" checked={remember} onChange={setRemember} />
        <Checkbox label="Circle" shape="circle" checked={false} />
      </div>
    </div>
  )
}

const COLS = 13
const ROWS = 7
const gridFade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

function DialogDemo() {
  const [name, setName] = useState('Spring launch')
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: gridFade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-white/15" />
            <span className="absolute inset-y-0 left-0 w-px bg-white/15" />
          </span>
        ))}
      </div>
      <GlassDialog>
        <GlassDialogTrigger size="lg" icon={<HugeiconsIcon icon={PencilIcon} />} iconPosition="start">
          {name}
        </GlassDialogTrigger>
        <GlassDialogContent>
          <GlassDialogTitle>Rename Board</GlassDialogTitle>
          <GlassDialogDescription>Everyone on the team will see the new name.</GlassDialogDescription>
          <form method="dialog" className="flex flex-col gap-4" onSubmit={(event) => setName(String(new FormData(event.currentTarget).get('name')).trim())}>
            <input
              name="name"
              aria-label="Board name"
              defaultValue={name}
              required
              autoComplete="off"
              className="text-white -mx-2 h-12 rounded-full bg-current/8 px-5 outline-none placeholder:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]"
            />
            <GlassDialogFooter>
              <GlassDialogClose>Cancel</GlassDialogClose>
              <GlassDialogClose type="submit" variant="solid">
                Save
              </GlassDialogClose>
            </GlassDialogFooter>
          </form>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  )
}

export default function App() {
  return (
    <div className="dark relative min-h-screen">
      <Background />
      <main className="relative mx-auto flex max-w-4xl flex-col gap-6 px-4 py-12">
        <header className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Liquid Glass UI</h1>
          <p className="mt-3 text-base text-white/70">
            Glass React components drawn in WebGL2. Press, drag, flip and slide them — the glass bends the colour moving behind it.
          </p>
        </header>

        <Section title="GlassButton" verb="Press — swells under the pointer, bends the page behind it.">
          <ButtonsDemo />
        </Section>

        <Section title="GlassActionButton" verb="Merge — press it and the arrow droplet melts into the button.">
          <ActionButtonDemo />
        </Section>

        <Section title="GlassTabs" verb="Travel — the selection slides as a lens that bends the labels it passes.">
          <TabsDemo />
        </Section>

        <Section title="GlassBadge" verb="Flow — text flows through the glass.">
          <BadgeDemo />
        </Section>

        <Section title="GlassCard" verb="Hold — frosted glass over sliding rows of colour.">
          <CardDemo />
        </Section>

        <Section title="GlassSlideToConfirm" verb="Drag — drag the glass thumb to the end to confirm.">
          <SlideToConfirmDemo />
        </Section>

        <Section title="RangeSlider · Switch · Checkbox" verb="Slide, flip and tick — glass controls with their own lenses.">
          <ControlsDemo />
        </Section>

        <Section title="GlassDialog" verb="Rise — a pane of glass rises over the whole page.">
          <DialogDemo />
        </Section>

        <footer className="pb-4 text-center text-xs text-white/40">
          Liquid Glass UI (MIT) · components copied verbatim from github.com/bilalgursen/liquid-glass · @ui-sdk/core + @ui-sdk/react 0.1.0-beta.13
        </footer>
      </main>
    </div>
  )
}
