import { useEffect, useState, type ReactNode } from 'react'
import { asset } from './asset'
import { useApp } from './state'
import { Button } from './ui'

const MARK = asset('/icons/onboard-check.svg')

function Ticks({ filled }: { filled: number }) {
  return (
    <div className="ticks" aria-hidden>
      {[1, 2, 3].map((n) => (
        <i key={n} className={n <= filled ? 'on' : ''} />
      ))}
    </div>
  )
}

function OnboardFrame({
  filled,
  kicker,
  title,
  body,
  lines,
  next,
}: {
  filled: number
  kicker: string
  title: ReactNode
  body: string
  lines: string[]
  next: 'onboardCare' | 'onboardArrive' | 'location'
}) {
  const { push } = useApp()
  const goNext = () => push({ name: next })
  const skip = () => push({ name: 'location' })

  return (
    <div className="nav-stack">
      <Ticks filled={filled} />
      <div className="screen" style={{ padding: '28px 24px 0' }}>
        <p className="eyebrow-accent enter" style={{ margin: 0 }}>
          {kicker}
        </p>
        <h1 className="h-serif enter enter-d1" style={{ fontSize: 40, letterSpacing: '-1.2px', lineHeight: '40.8px', margin: '18px 0 0' }}>
          {title}
        </h1>
        <p className="enter enter-d2" style={{ margin: '18px 0 0', maxWidth: 275, fontSize: 16, lineHeight: '25.6px', color: 'var(--ink-2)' }}>
          {body}
        </p>
        <div className="onboard-list enter enter-d3">
          {lines.map((line) => (
            <div key={line} className="onboard-row">
              <img src={MARK} alt="" />
              {line}
            </div>
          ))}
        </div>
      </div>
      <div className="row enter enter-d4" style={{ padding: '14px 24px 28px', gap: 10, alignItems: 'center' }}>
        <Button variant="accent" style={{ flex: 1 }} onClick={goNext}>
          Continue
        </Button>
        <button onClick={skip} style={{ padding: '17px 16px', fontWeight: 800, fontSize: 14, color: 'var(--ink-soft)' }}>
          Skip
        </button>
      </div>
    </div>
  )
}

export function SplashScreen() {
  const { push, stack } = useApp()
  useEffect(() => {
    const t = window.setTimeout(() => {
      if (stack[stack.length - 1]?.name === 'splash') push({ name: 'onboard' })
    }, 1800)
    return () => window.clearTimeout(t)
  }, [push, stack])

  return (
    <div
      className="screen"
      style={{ display: 'flex', flexDirection: 'column' }}
      onClick={() => {
        if (stack[stack.length - 1]?.name === 'splash') push({ name: 'onboard' })
      }}
      role="button"
      tabIndex={0}
    >
      <div style={{ flex: 1 }} />
      <div className="splash-copy">
        <div className="brand-mark fall" aria-hidden />
        <h1 className="h-serif enter enter-d1">Meridian</h1>
        <p className="tag enter enter-d2">Care, found for you</p>
        <p className="status enter enter-d3">Checking connection</p>
      </div>
    </div>
  )
}

export function DiscoveryScreen() {
  return (
    <OnboardFrame
      filled={1}
      kicker="01 — Discovery"
      title={
        <>
          Start with the
          <br />
          problem, not a
          <br />
          specialty
        </>
      }
      body="Tell us what’s going on in your own words. We work out who you should see."
      lines={['No medical jargon required', 'Seven common needs, or free text', 'We never tell you what’s wrong']}
      next="onboardCare"
    />
  )
}

export function CareScreen() {
  return (
    <OnboardFrame
      filled={2}
      kicker="02 — Two ways"
      title={
        <>
          Hospital, or a
          <br />
          video call
        </>
      }
      body="Same doctors. You choose how you get seen, before you pay."
      lines={['Hospital when you need to be in the room', 'Online video from home', 'You can change the mode on confirm']}
      next="onboardArrive"
    />
  )
}

export function ArriveScreen() {
  return (
    <OnboardFrame
      filled={3}
      kicker="03 — Arrival"
      title={
        <>
          Check in from
          <br />
          the car park
        </>
      }
      body="When you’re close, we tell the hospital you’re here. The desk still works."
      lines={['A short prep list the night before', 'Check in within 200 metres', 'The doctor still makes the call']}
      next="location"
    />
  )
}

export function LocationScreen() {
  const { enterHome } = useApp()
  const [deferred, setDeferred] = useState(false)
  const [postcode, setPostcode] = useState('NW1 8QG')
  const [busy, setBusy] = useState(false)

  function goHome() {
    setBusy(true)
    window.setTimeout(enterHome, 380)
  }

  return (
    <div className="nav-stack">
      <div className="loc-stage">
        <div className="loc-grid" aria-hidden />
        <div className="loc-pin" aria-hidden />
        <div className="glass-sheet">
          <p className="eyebrow-accent" style={{ margin: 0 }}>
            Location
          </p>
          <h1 className="h-serif" style={{ fontSize: 28, letterSpacing: '-0.7px', lineHeight: '29.68px', margin: '13px 0 0' }}>
            Hospitals near you,
            <br />
            ranked by how far you’d
            <br />
            travel
          </h1>
          <p style={{ margin: '13px 0 0', fontSize: 14, lineHeight: '21.7px', color: 'var(--ink-2)' }}>
            Used only while you’re choosing care and while checking in. Never in the background. You can enter a
            postcode instead.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9, marginTop: 22 }}>
            <Button variant="accent" block busy={busy} disabled={busy} onClick={goHome}>
              {busy ? 'Continuing…' : 'Allow while using the app'}
            </Button>
            <Button variant="ghost" block onClick={() => setDeferred(true)}>
              Not now
            </Button>
          </div>
          {deferred && (
            <div className="loc-note">
              <div style={{ fontWeight: 800, fontSize: 14, lineHeight: '21.7px' }}>Location off — nothing is blocked</div>
              <p style={{ margin: '5px 0 0', fontSize: 13, lineHeight: '19.5px' }}>
                Online consultations work as normal. For hospitals, tell us roughly where you are.
              </p>
              <div className="row" style={{ marginTop: 14, gap: 8, alignItems: 'stretch' }}>
                <label className="field" style={{ flex: 1, minHeight: 48, padding: '12px 16px' }}>
                  <input value={postcode} onChange={(e) => setPostcode(e.target.value)} aria-label="Postcode" />
                </label>
                <Button
                  variant="primary"
                  style={{ minHeight: 48, padding: '13px 16px', fontSize: 13 }}
                  onClick={goHome}
                >
                  Use
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
