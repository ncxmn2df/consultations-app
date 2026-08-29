import { useState } from 'react'
import { doctorById, formatTime, rupees } from './data'
import { useApp } from './state'
import { BackHeader, Button } from './ui'

const HOSPITAL = 'Rowan Cross'
const DEPT = 'Cardiology, 2nd floor'

const PREP = [
  ['Previous ECG or cardiology reports', 'Dr Mehta asked for these when he accepted the booking'],
  ['Your current prescription list', 'Including the levothyroxine on your record'],
  ['Photo ID', 'Rowan Cross requires it for first visits'],
  ['Complete the cardiology form', '4 questions, 2 minutes, in the app'],
  ['Arrive by 10:15', "Fifteen minutes before, per the hospital's guidance"],
]

function Fact({ k, v }: { k: string; v: string }) {
  return (
    <div
      className="row"
      style={{
        padding: '13px 22px',
        borderBottom: '0.8px solid var(--line)',
        alignItems: 'flex-start',
      }}
    >
      <span className="eyebrow" style={{ width: 104, flexShrink: 0, paddingTop: 3 }}>
        {k}
      </span>
      <span style={{ flex: 1, fontWeight: 600, fontSize: 14 }}>{v}</span>
    </div>
  )
}

function MapStrip({ label }: { label: string }) {
  return (
    <div
      className="row"
      style={{
        borderBottom: '1.6px solid var(--line-strong)',
        minHeight: 72,
        gap: 0,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="loc-grid" style={{ opacity: 0.55 }} />
      <div style={{ flex: 1, padding: '14px 22px', position: 'relative', zIndex: 1 }}>
        <div style={{ fontWeight: 800, fontSize: 19 }}>{label}</div>
        <div className="muted" style={{ fontSize: 12, marginTop: 4 }}>
          {HOSPITAL} · 12 min from Dwarka
        </div>
      </div>
      <div className="loc-pin" style={{ top: '42%', right: 28, left: 'auto', transform: 'none' }} />
    </div>
  )
}

export function PrepScreen({ id }: { id: string }) {
  const { pop, push, appointments } = useApp()
  const a = appointments.find((x) => x.id === id)
  const [done, setDone] = useState<number[]>([])
  if (!a) return null

  return (
    <div className="nav-stack">
      <BackHeader onBack={pop} />
      <div className="screen">
        <div style={{ padding: '0 22px 16px' }}>
          <p className="eyebrow-accent" style={{ margin: 0 }}>
            Tomorrow, {formatTime(a.startsAt)} · {HOSPITAL}
          </p>
          <h1 className="h-serif" style={{ fontSize: 28, margin: '8px 0 0' }}>
            Before you go
          </h1>
          <p className="muted" style={{ margin: '8px 0 0', fontSize: 13 }}>
            {done.length} of {PREP.length} done
          </p>
        </div>
        <hr className="rule" />
        {PREP.map(([title, sub], i) => {
          const on = done.includes(i)
          return (
            <button
              key={title}
              className="list-row"
              style={{ display: 'flex', alignItems: 'flex-start', gap: 13, textAlign: 'left' }}
              onClick={() => setDone((list) => (on ? list.filter((n) => n !== i) : [...list, i]))}
            >
              <span className={`check ${on ? 'on' : ''}`} />
              <span>
                <strong style={{ display: 'block', fontSize: 14, fontWeight: 600 }}>{title}</strong>
                <span className="muted" style={{ fontSize: 11 }}>
                  {sub}
                </span>
              </span>
            </button>
          )
        })}
      </div>
      <div className="sticky-cta">
        <Button block variant="accent" onClick={() => push({ name: 'checkin', id })}>
          See appointment day view
        </Button>
      </div>
    </div>
  )
}

export function CheckinScreen({ id }: { id: string }) {
  const { pop, push, appointments, showToast } = useApp()
  const a = appointments.find((x) => x.id === id)
  const d = doctorById(a?.doctorId ?? 'arjun')
  const [busy, setBusy] = useState(false)
  if (!a) return null

  return (
    <div className="nav-stack">
      <BackHeader onBack={pop} />
      <div className="screen">
        <div style={{ padding: '0 22px 16px' }}>
          <p className="eyebrow-accent" style={{ margin: 0 }}>
            Not checked in yet
          </p>
          <h1 className="h-serif" style={{ fontSize: 29, margin: '8px 0 0', letterSpacing: '-0.75px' }}>
            You’re near {HOSPITAL}
          </h1>
          <p style={{ color: 'var(--ink-2)', fontSize: 14, lineHeight: '21.7px', margin: '12px 0 0' }}>
            We can see you’re within 200 metres. Check in from here and skip the reception queue — or do it at the desk
            if you’d rather.
          </p>
        </div>
        <MapStrip label="Now" />
        <Fact k="Hospital" v={HOSPITAL} />
        <Fact k="Department" v={DEPT} />
        <Fact k="Doctor" v={d.name} />
        <Fact k="Booked" v={formatTime(a.startsAt)} />
      </div>
      <div className="sticky-cta">
        <Button
          block
          variant="accent"
          busy={busy}
          disabled={busy}
          onClick={() => {
            setBusy(true)
            window.setTimeout(() => {
              showToast('Checked in — cardiology has you on their list')
              push({ name: 'ready', id })
            }, 420)
          }}
        >
          {busy ? 'Checking in…' : 'Check in now'}
        </Button>
      </div>
    </div>
  )
}

export function ReadyScreen({ id }: { id: string }) {
  const { pop, setTab, resetToTabs, appointments } = useApp()
  const a = appointments.find((x) => x.id === id)
  const d = doctorById(a?.doctorId ?? 'arjun')
  if (!a) return null
  const last = d.name.split(' ').slice(-1)[0]

  return (
    <div className="nav-stack">
      <BackHeader onBack={pop} />
      <div className="screen">
        <div style={{ padding: '0 22px 16px' }}>
          <p className="eyebrow-accent" style={{ margin: 0 }}>
            Ready
          </p>
          <h1 className="h-serif" style={{ fontSize: 29, margin: '8px 0 0', letterSpacing: '-0.75px' }}>
            Dr {last} is ready for you
          </h1>
          <p style={{ color: 'var(--ink-2)', fontSize: 14, lineHeight: '21.7px', margin: '12px 0 0' }}>
            Room 2.14, second floor, on the left past the lifts.
          </p>
        </div>
        <MapStrip label="Now" />
        <Fact k="Hospital" v={HOSPITAL} />
        <Fact k="Department" v={DEPT} />
        <Fact k="Doctor" v={d.name} />
        <Fact k="Booked" v={formatTime(a.startsAt)} />
      </div>
      <div className="sticky-cta">
        <Button
          block
          variant="accent"
          onClick={() => {
            setTab('appointments')
            resetToTabs()
          }}
        >
          Go to the visit
        </Button>
      </div>
    </div>
  )
}

export function TakenScreen() {
  const { pop, push, setDraft } = useApp()
  const options = [
    {
      title: '10:45 tomorrow, same doctor',
      sub: 'Dr Mehta, cardiology, Rowan Cross — 15 minutes later',
      run: () => {
        const t = new Date()
        t.setDate(t.getDate() + 1)
        t.setHours(10, 45, 0, 0)
        setDraft({ doctorId: 'arjun', kind: 'clinic', slot: t.getTime(), fee: 1000 })
        push({ name: 'confirm' })
      },
    },
    {
      title: 'Thursday 09:30 with Dr Mehta',
      sub: 'Same doctor, same hospital, two days out',
      run: () => {
        const t = new Date()
        t.setDate(t.getDate() + ((4 - t.getDay() + 7) % 7 || 7))
        t.setHours(9, 30, 0, 0)
        setDraft({ doctorId: 'arjun', kind: 'clinic', slot: t.getTime(), fee: 1000 })
        push({ name: 'confirm' })
      },
    },
    {
      title: 'Dr Leah Fenwick, 10:30 tomorrow',
      sub: 'Cardiology, Rowan Cross, same time you wanted',
      run: () => {
        const t = new Date()
        t.setDate(t.getDate() + 1)
        t.setHours(10, 30, 0, 0)
        setDraft({ doctorId: 'leah', kind: 'clinic', slot: t.getTime(), fee: 1000 })
        push({ name: 'confirm' })
      },
    },
    {
      title: 'Online cardiology consult, today 20:15',
      sub: `${rupees(1000)} video, no travel`,
      run: () => {
        const t = new Date()
        t.setHours(20, 15, 0, 0)
        setDraft({ doctorId: 'arjun', kind: 'video', slot: t.getTime(), fee: 1000 })
        push({ name: 'confirm' })
      },
    },
  ]

  return (
    <div className="nav-stack">
      <BackHeader onBack={pop} />
      <div className="screen">
        <div style={{ padding: '8px 22px 18px' }}>
          <div
            style={{
              width: 34,
              height: 34,
              border: '2px solid var(--accent)',
            }}
            aria-hidden
          />
          <h1 className="h-serif" style={{ fontSize: 29, margin: '12px 0 8px', letterSpacing: '-0.75px' }}>
            That 10:30 was taken
            <br />
            while you were deciding
          </h1>
          <p style={{ color: 'var(--ink-2)', fontSize: 14, lineHeight: '21.7px', margin: 0 }}>
            Nothing has been charged. Your need, doctor and department are still loaded — pick any of these and you
            carry on where you were.
          </p>
        </div>
        <hr className="rule" />
        {options.map((o, i) => (
          <button
            key={o.title}
            className="list-row"
            style={{
              textAlign: 'left',
              background: i === 0 ? 'var(--accent-soft)' : undefined,
            }}
            onClick={o.run}
          >
            <strong style={{ display: 'block', fontSize: 15 }}>{o.title}</strong>
            <span className="muted" style={{ fontSize: 12 }}>
              {o.sub}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
