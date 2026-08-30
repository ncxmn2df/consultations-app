import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import {
  DEFAULT_NEED,
  NEED_CHOICES,
  NEED_TOPICS,
  consultOptions,
  doctorById,
  doctors,
  formatTime,
  formatWhen,
  PATIENT,
  prepChecklist,
  reviews,
  rupees,
  VISIT_PURPOSES,
  visitPurposeLabel,
} from './data'
import { useApp } from './state'
import { tap } from './motion'
import { asset } from './asset'
import {
  BackHeader,
  Button,
  Chip,
  DoctorRow,
  kindLabel,
  minsUntil,
  Portrait,
  SearchField,
  Sheet,
} from './ui'

function greetingWord() {
  const h = new Date().getHours()
  if (h < 12) return 'Morning'
  if (h < 17) return 'Afternoon'
  return 'Evening'
}

function OpenSlotCard({ doctor }: { doctor: (typeof doctors)[number] }) {
  const { push, setDraft } = useApp()
  const clinic = doctor.location !== 'Online'
  return (
    <div className="visit-card glass-card">
      <div className="loc-grid" style={{ opacity: 0.28 }} />
      <div className="visit-card-body">
        <div className="row space-between" style={{ alignItems: 'flex-start', gap: 10 }}>
          <span className="eyebrow-accent">Next open · {doctor.nextSlot}</span>
          <span className="eyebrow" style={{ fontWeight: 800, letterSpacing: '0.1em' }}>
            {clinic ? 'Hospital' : 'Online'}
          </span>
        </div>
        <div className="visit-card-name">{doctor.name}</div>
        <div className="visit-card-meta">
          {doctor.specialty} · {doctor.location}
          {doctor.distance ? `, ${doctor.distance}` : ''}
        </div>
        <div className="visit-cta">
          <Button
            variant="primary"
            block
            onClick={() => {
              setDraft({ doctorId: doctor.id, fee: doctor.fee, slot: null, kind: null, fromDoctor: true, rescheduleId: null })
              push({ name: 'consultType' })
            }}
          >
            Book this slot
          </Button>
          <Button variant="ghost" block onClick={() => push({ name: 'doctor', id: doctor.id })}>
            Details
          </Button>
        </div>
      </div>
    </div>
  )
}

function NextVisitCard({ id }: { id: string }) {
  const { push, appointments } = useApp()
  const a = appointments.find((x) => x.id === id)
  if (!a) return null
  const doctor = doctorById(a.doctorId)
  const video = a.kind === 'video'
  const when =
    minsUntil(a.startsAt) < 24 * 60 && new Date(a.startsAt).getDate() === new Date().getDate()
      ? `Today, ${formatTime(a.startsAt)}`
      : formatWhen(a.startsAt)
  return (
    <div className="visit-card glass-card">
      <div className="loc-grid" style={{ opacity: 0.28 }} />
      <div className="visit-card-body">
        <div className="row space-between" style={{ alignItems: 'flex-start', gap: 10 }}>
          <span className="eyebrow-accent">
            <span className="live-dot" aria-hidden />
            Confirmed
          </span>
          <span className="eyebrow" style={{ fontWeight: 800, letterSpacing: '0.1em' }}>
            {video ? 'Online' : 'Hospital'}
          </span>
        </div>
        <div className="visit-card-name">{when}</div>
        <div className="visit-card-meta">
          {doctor.name} · {doctor.specialty}
          {video ? '' : ` · ${doctor.location}`}
        </div>
        <div className="visit-cta visit-cta-one">
          <Button variant="primary" block onClick={() => push({ name: 'appointment', id: a.id })}>
            Open this visit
          </Button>
        </div>
      </div>
    </div>
  )
}

export function HomeScreen() {
  const { push, setTab, appointments } = useApp()
  const recents: { title: string; sub: string; when: string; onClick: () => void }[] = [
    {
      title: 'Dr Aria Sandoval',
      sub: 'Dermatology · online',
      when: 'Today 19:30',
      onClick: () => {
        push({ name: 'doctor', id: 'aria' })
      },
    },
    {
      title: 'Indira Gandhi Hospital',
      sub: 'Dwarka · 8 min',
      when: 'Tomorrow 09:00',
      onClick: () => setTab('search'),
    },
  ]
  const bookedIds = new Set(appointments.filter((a) => a.status === 'upcoming').map((a) => a.doctorId))
  const nextVisit = [...appointments]
    .filter((a) => a.status === 'upcoming')
    .sort((a, b) => a.startsAt - b.startsAt)[0]
  const nearby = ['sagarika', 'rajeev', 'madhukar']
    .map((id) => doctorById(id))
    .filter((d) => !bookedIds.has(d.id))

  return (
    <div className="screen home">
      <div className="home-head enter">
        <p className="eyebrow" style={{ margin: 0 }}>
          {new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).toUpperCase()}
        </p>
        <h1 className="h-serif home-hello">
          {greetingWord()}, {PATIENT.firstName}
        </h1>
      </div>
      <section className="home-block enter enter-d1">
        <p className="home-label">Search</p>
        <button className="field" style={{ width: '100%' }} onClick={() => setTab('search')}>
          <img src={asset('/icons/tab-search.svg')} alt="" width={16} height={16} style={{ flexShrink: 0, opacity: 0.7 }} />
          <span className="muted" style={{ fontSize: 15 }}>
            Doctors, hospitals, specialties
          </span>
        </button>
      </section>
      <section className="home-block enter enter-d1">
        <p className="home-label">New visit</p>
        <button className="btn btn-accent btn-block need-start" onClick={() => push({ name: 'needText' })}>
          <span>
            Describe what you need
            <small>Write it in your own words — we’ll find who can see you</small>
          </span>
          <span className="need-start-go" aria-hidden>
            ›
          </span>
        </button>
      </section>
      {nextVisit && (
        <section className="home-block enter enter-d2">
          <p className="home-label">Your next visit</p>
          <NextVisitCard id={nextVisit.id} />
        </section>
      )}
      <section className="home-block enter enter-d3">
        <p className="home-label">Nearby — not booked yet</p>
        <div className="home-visits">
          {nearby.map((d) => (
            <OpenSlotCard key={d.id} doctor={d} />
          ))}
        </div>
      </section>
      <section className="home-block home-recents enter enter-d4">
        <p className="home-label">Because you saw Dr Sandoval in March</p>
        <div className="home-recents-row">
          {recents.map((r) => (
            <button key={r.title} className="home-recent" onClick={r.onClick}>
              <div className="home-recent-title">{r.title}</div>
              <div className="home-recent-sub">{r.sub}</div>
              <div className="eyebrow-accent" style={{ marginTop: 8, fontSize: 11 }}>
                {r.when}
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}

export function NeedScreen() {
  const { pop, push, setDraft } = useApp()
  return (
    <div className="nav-stack">
      <BackHeader onBack={pop} />
      <div className="screen">
        <div style={{ padding: '8px 22px 20px' }}>
          <h1 className="h-serif" style={{ fontSize: 32, margin: 0, letterSpacing: '-0.9px' }}>
            What do you need help
            <br />
            with?
          </h1>
          <p style={{ color: 'var(--ink-soft)', fontSize: 14, margin: '10px 0 0' }}>
            Pick the closest one, or describe it yourself.
          </p>
        </div>
        <hr className="rule" />
        {NEED_CHOICES.map((c) => (
          <button
            key={c}
            className="list-row"
            onClick={() => {
              setDraft({ need: c })
              push({ name: 'consultType' })
            }}
          >
            {c}
          </button>
        ))}
        <div style={{ padding: '16px 22px' }}>
          <Button
            variant="ghost"
            block
            onClick={() => push({ name: 'needText' })}
            style={{ justifyContent: 'space-between' }}
          >
            Describe it in my own words
          </Button>
        </div>
      </div>
    </div>
  )
}

const WAVE = [
  33, 32, 18, 14, 30, 34, 24, 6, 25, 34, 29, 13, 19, 32, 32, 20, 12, 28, 34, 25, 7, 23, 34, 30, 15, 17, 31, 33, 21, 10,
]

export function NeedTextScreen() {
  const { pop, push, draft, setDraft } = useApp()
  const [text, setText] = useState(draft.need || DEFAULT_NEED)
  return (
    <div className="nav-stack">
      <BackHeader onBack={pop} />
      <div className="screen padded">
        <h1 className="h-serif" style={{ fontSize: 30, margin: '4px 0 8px', letterSpacing: '-0.78px', lineHeight: '31.5px' }}>
          Tell us in your own
          <br />
          words
        </h1>
        <p className="muted" style={{ fontSize: 13, lineHeight: '19.5px', color: 'var(--ink-soft)' }}>
          We use this to find the right kind of doctor. We won’t tell you what’s wrong — that’s the doctor’s job.
        </p>
        <textarea
          className="need-area"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={4}
        />
        <div className="voice-wave" aria-hidden>
          {WAVE.map((h, i) => (
            <i
              key={i}
              style={
                {
                  '--h': `${h}px`,
                  '--o': String(0.28 + h / 48),
                  '--d': `${(i * 0.012).toFixed(3)}s`,
                } as CSSProperties
              }
            />
          ))}
        </div>
        <div className="topic-block">
          <p className="eyebrow" style={{ margin: '0 0 12px' }}>
            Or start from a topic
          </p>
          <div className="row" style={{ flexWrap: 'wrap', gap: 8 }}>
            {NEED_TOPICS.map((t) => (
              <Chip
                key={t}
                className="topic-chip"
                onClick={() => setText(t === 'Skin' ? DEFAULT_NEED : `${t}. ${DEFAULT_NEED}`)}
              >
                {t}
              </Chip>
            ))}
          </div>
        </div>
      </div>
      <div className="sticky-cta">
        <Button
          block
          variant="accent"
          onClick={() => {
            setDraft({ need: text, doctorId: 'meera', kind: 'video', fromDoctor: false })
            push({ name: 'consultType' })
          }}
        >
          Show me my options
        </Button>
      </div>
    </div>
  )
}

export function ConsultTypeScreen() {
  const { pop, push, draft, setDraft } = useApp()
  const d = doctorById(draft.doctorId ?? 'meera')
  const options = consultOptions(d.fee)
  const selected = draft.kind

  return (
    <div className="nav-stack">
      <BackHeader onBack={pop} />
      <div className="screen">
        <div style={{ padding: '4px 22px 16px' }}>
          <p className="eyebrow-accent" style={{ margin: '0 0 10px' }}>
            Your need
          </p>
          <p className="need-quote">{draft.need}</p>
        </div>
        <h1 className="h-serif" style={{ fontSize: 27, margin: '6px 22px 18px', letterSpacing: '-0.65px' }}>
          Two ways to be seen
        </h1>
        <div style={{ padding: '0 14px', display: 'grid', gap: 14 }}>
          {options.map((o) => {
            const on = selected === o.kind || (!selected && o.kind === 'video')
            return (
              <button
                key={o.kind}
                onClick={() => {
                  tap()
                  const current = draft.doctorId
                  const nextId =
                    o.kind === 'clinic'
                      ? current && doctorById(current).location !== 'Online'
                        ? current
                        : 'arjun'
                      : current ?? 'meera'
                  setDraft({ kind: o.kind, fee: o.price, doctorId: nextId, rescheduleId: null })
                  push(draft.fromDoctor ? { name: 'schedule' } : { name: 'doctors' })
                }}
                className={`card ${on ? 'soonest' : ''}`}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '20px 19px',
                }}
              >
                <div className="row space-between">
                  <strong style={{ fontSize: 20, fontWeight: 800 }}>{o.title}</strong>
                  <span className={o.kind === 'video' ? 'eyebrow-accent' : 'eyebrow'}>
                    {o.kind === 'video' ? 'Soonest' : '3 nearby'}
                  </span>
                </div>
                <p style={{ color: 'var(--ink-2)', fontSize: 13, margin: '10px 0 12px' }}>{o.includes[0]}</p>
                <div
                  className="row"
                  style={{ borderTop: '0.8px solid var(--line)', paddingTop: 13, alignItems: 'flex-start' }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 800, fontSize: 16 }}>{o.kind === 'video' ? '19:30' : '09:00'}</div>
                    <div className="eyebrow">{o.kind === 'video' ? 'Today' : 'Tomorrow'}</div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 800, fontSize: 16 }}>{o.kind === 'video' ? '15 min' : '12 min'}</div>
                    <div className="eyebrow">{o.kind === 'video' ? 'Duration' : 'Travel'}</div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 800, fontSize: 16 }}>{rupees(o.price)}</div>
                    <div className="eyebrow">{o.kind === 'video' ? 'Fee' : 'From'}</div>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
        <p style={{ color: 'var(--ink-soft)', fontSize: 12, padding: '18px 22px' }}>
          You can switch modes at any point without losing your answers.
        </p>
      </div>
    </div>
  )
}

export function DoctorsScreen() {
  const { pop, push, draft, setDraft } = useApp()
  const [filters, setFilters] = useState(false)
  const online = draft.kind !== 'clinic'
  const list = doctors.filter((d) => (online ? d.location === 'Online' : d.location !== 'Online'))

  return (
    <div className="nav-stack">
      <BackHeader onBack={pop} />
      <div className="screen">
        <div className="row space-between" style={{ padding: '0 22px 14px', alignItems: 'flex-end' }}>
          <div>
            <p className="eyebrow-accent" style={{ margin: 0 }}>
              {online ? 'Online · Dermatology' : 'Hospital · Cardiology'}
            </p>
            <h1 className="h-serif" style={{ fontSize: 26, margin: '6px 0 0' }}>
              {list.length} doctors free today
            </h1>
          </div>
          <button className="filter-btn" aria-label="Filter, 2 applied" onClick={() => setFilters(true)}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
              <path d="M2 4h14M4.5 9h9M7 14h4" stroke="currentColor" strokeWidth="1.8" />
            </svg>
            <span className="filter-count">2</span>
          </button>
        </div>
        <hr className="rule" />
        {list.map((d, i) => (
          <DoctorRow
            key={d.id}
            doctor={d}
            recommended={i === 0}
            onClick={() => {
              setDraft({ doctorId: d.id, fee: d.fee })
              push({ name: 'doctor', id: d.id })
            }}
          />
        ))}
        {online && (
          <button
            className="card"
            style={{
              margin: '16px 22px 24px',
              width: 'calc(100% - 44px)',
              textAlign: 'left',
              padding: '16px 18px',
            }}
            onClick={() => {
              setDraft({ kind: 'clinic', doctorId: 'arjun' })
            }}
          >
            <strong style={{ display: 'block', fontSize: 14, fontWeight: 800 }}>Rather be seen in person?</strong>
            <span className="muted" style={{ fontSize: 12, marginTop: 4, display: 'block' }}>
              3 hospitals near you, from 09:00 tomorrow
            </span>
          </button>
        )}
      </div>
      {filters && (
        <Sheet onClose={() => setFilters(false)}>
          <h2 className="h-serif" style={{ marginTop: 0 }}>
            Filter
          </h2>
          <p className="muted">Showing {online ? 'online dermatology' : 'nearby cardiology'} matching your need.</p>
          <Button block variant="accent" onClick={() => setFilters(false)}>
            Apply
          </Button>
        </Sheet>
      )}
    </div>
  )
}

export function SearchScreen() {
  const { push, setDraft, setTab } = useApp()
  const [q, setQ] = useState('')
  const list = useMemo(() => {
    if (!q.trim()) return doctors
    const s = q.toLowerCase()
    return doctors.filter(
      (d) =>
        d.name.toLowerCase().includes(s) ||
        d.specialty.toLowerCase().includes(s) ||
        d.location.toLowerCase().includes(s) ||
        d.credentials.toLowerCase().includes(s) ||
        d.expertise.some((e) => e.toLowerCase().includes(s)),
    )
  }, [q])

  return (
    <div className="nav-stack">
      <BackHeader onBack={() => setTab('home')} />
      <div className="screen">
      <div className="padded" style={{ paddingTop: 8 }}>
        <SearchField value={q} onChange={setQ} placeholder="skin, cardiology, Dwarka, Dr Meera…" />
      </div>
      {q && list.length === 0 && (
        <div style={{ padding: 22 }}>
          <h2 className="h-serif">Nothing matches “{q}”</h2>
          <p className="muted">Searching only works if you already know the answer. Describe the problem instead.</p>
          <Button block variant="accent" onClick={() => push({ name: 'needText' })}>
            Tell us what you need instead
          </Button>
        </div>
      )}
      {list.map((d) => (
        <DoctorRow
          key={d.id}
          doctor={d}
          onClick={() => {
            setDraft({ doctorId: d.id, fee: d.fee, kind: d.location === 'Online' ? 'video' : 'clinic' })
            push({ name: 'doctor', id: d.id })
          }}
        />
      ))}
      </div>
    </div>
  )
}

export function DoctorScreen({ id }: { id: string }) {
  const { pop, push, setDraft } = useApp()
  const d = doctorById(id)
  const note = reviews.find((r) => r.doctorId === id) ?? reviews[0]
  const [pick, setPick] = useState<'video' | 'clinic' | null>(null)
  const [inPersonOpen, setInPersonOpen] = useState(false)

  function bookVideo() {
    setPick('video')
    tap()
    window.setTimeout(() => {
      setDraft({ doctorId: d.id, kind: 'video', fee: d.fee, rescheduleId: null })
      push({ name: 'schedule' })
    }, 160)
  }

  function bookInPerson(mode: 'hospital' | 'clinical') {
    setPick('clinic')
    setInPersonOpen(false)
    tap()
    const clinicId = d.location === 'Online' ? 'arjun' : d.id
    window.setTimeout(() => {
      setDraft({ doctorId: clinicId, kind: 'clinic', fee: doctorById(clinicId).fee, inPerson: mode, rescheduleId: null })
      push({ name: 'schedule' })
    }, 160)
  }

  return (
    <div className="nav-stack">
      <BackHeader onBack={pop} />
      <div className="screen">
        <div className="row" style={{ alignItems: 'flex-start', gap: 16, padding: '0 22px 16px' }}>
          <Portrait doctor={d} large />
          <div>
            <h1 className="h-serif" style={{ fontSize: 25, margin: 0, letterSpacing: '-0.55px' }}>
              {d.name}
            </h1>
            <p style={{ color: 'var(--ink-soft)', fontSize: 13, margin: '6px 0 0', lineHeight: '18.85px' }}>
              {d.specialty} · {d.years} years
              <br />
              {d.credentials}
              {d.location !== 'Online' && (
                <>
                  <br />
                  {d.location}
                  {d.distance ? ` · ${d.distance}` : ''}
                </>
              )}
            </p>
            <p style={{ color: 'var(--ink-soft)', fontSize: 12, margin: '6px 0 0' }}>{d.languages.join(', ')}</p>
          </div>
        </div>
        <div className="row" style={{ borderTop: '1.6px solid var(--line-strong)', gap: 0 }}>
          <div className="seg">
            <div style={{ fontWeight: 800, fontSize: 20 }}>{d.rating.toFixed(1)}</div>
          </div>
          <div className="seg">
            <div style={{ fontWeight: 800, fontSize: 18 }}>{rupees(d.fee)}</div>
          </div>
          <div className="seg">
            <div style={{ fontWeight: 800, fontSize: 20 }}>{d.nextSlot.includes('19:30') ? '19:30' : '10:30'}</div>
          </div>
        </div>
        <div style={{ padding: '17px 22px 8px' }}>
          <p className="eyebrow">Treats</p>
          <div className="row" style={{ flexWrap: 'wrap', marginTop: 10 }}>
            {d.expertise.map((e) => (
              <span key={e} className="chip">
                {e}
              </span>
            ))}
          </div>
          <p className="eyebrow" style={{ marginTop: 18 }}>
            Recent review
          </p>
          <blockquote
            style={{
              margin: '8px 0 0',
              paddingLeft: 16,
              borderLeft: '2.4px solid var(--accent)',
              fontSize: 14,
              lineHeight: '21.7px',
            }}
          >
            {note.text}
            <div className="muted" style={{ fontSize: 11, marginTop: 8 }}>
              {note.author} · {note.date}
            </div>
          </blockquote>
        </div>
      </div>
      <div className="sticky-cta row" style={{ gap: 9, alignItems: 'stretch' }}>
        <Button
          variant="accent"
          className={`cta-pick ${pick === 'video' ? 'on' : ''}`}
          style={{ flex: 1 }}
          onClick={bookVideo}
        >
          Book online
        </Button>
        <Button
          variant="ghost"
          className={`cta-pick ${pick === 'clinic' ? 'on' : ''}`}
          onClick={() => setInPersonOpen(true)}
        >
          See in person
        </Button>
      </div>
      {inPersonOpen && (
        <Sheet onClose={() => setInPersonOpen(false)}>
          <h2 className="h-serif" style={{ marginTop: 0 }}>
            See in person
          </h2>
          <p className="muted" style={{ marginTop: 0 }}>
            Same doctor. Pick how you want to be seen at the hospital.
          </p>
          <div style={{ display: 'grid', gap: 8, marginTop: 14 }}>
            <Button variant="primary" block onClick={() => bookInPerson('hospital')}>
              Visit hospital
            </Button>
            <Button variant="ghost" block onClick={() => bookInPerson('clinical')}>
              Clinical
            </Button>
          </div>
        </Sheet>
      )}
    </div>
  )
}

function dayList() {
  return Array.from({ length: 5 }, (_, i) => {
    const d = new Date()
    d.setHours(0, 0, 0, 0)
    d.setDate(d.getDate() + i)
    return d
  })
}

export function ScheduleScreen() {
  const { pop, push, draft, setDraft, updateAppointmentSlot, setTab, showToast } = useApp()
  const d = doctorById(draft.doctorId ?? 'meera')
  const days = dayList()
  const [day, setDay] = useState(days[0].getTime())
  const selected = draft.slot
  const inPerson = draft.inPerson === 'clinical' ? 'clinical' : 'hospital'

  const groups = [
    { label: 'Evening, today', hint: 'Few slots left', times: [19 * 60 + 30, 19 * 60 + 45, 20 * 60, 20 * 60 + 15], disable: [20 * 60] },
    { label: 'Late evening', hint: 'Available', times: [21 * 60, 21 * 60 + 15, 21 * 60 + 30, 21 * 60 + 45], disable: [] },
    { label: 'Afternoon, today', hint: 'Fully booked', times: [14 * 60, 14 * 60 + 15, 14 * 60 + 30, 15 * 60], disable: [14 * 60, 14 * 60 + 15, 14 * 60 + 30, 15 * 60] },
  ]

  function tsFor(mins: number) {
    const t = new Date(day)
    t.setHours(Math.floor(mins / 60), mins % 60, 0, 0)
    return t.getTime()
  }

  return (
    <div className="nav-stack">
      <BackHeader onBack={pop} />
      <div className="screen">
        <div style={{ padding: '0 22px 18px' }}>
          <p className="eyebrow">
            {d.name} · {draft.kind === 'clinic' ? (inPerson === 'clinical' ? 'Clinical' : 'Walk-in') : 'Online'}
          </p>
          <h1 className="h-serif" style={{ fontSize: 28, margin: '8px 0 0' }}>
            Pick a time
          </h1>
          {draft.kind === 'clinic' && (
            <div className="mode-toggle" role="group" aria-label="In person type">
              <button
                className={inPerson === 'hospital' ? 'on' : ''}
                onClick={() => setDraft({ inPerson: 'hospital' })}
              >
                Visit hospital
              </button>
              <button
                className={inPerson === 'clinical' ? 'on' : ''}
                onClick={() => setDraft({ inPerson: 'clinical' })}
              >
                Clinical
              </button>
            </div>
          )}
        </div>
        <div className="row" style={{ gap: 0, borderTop: '1.6px solid var(--line-strong)' }}>
          {days.map((dt) => {
            const ts = dt.getTime()
            return (
              <button
                key={ts}
                className={`date-pill ${ts === day ? 'selected' : ''}`}
                onClick={() => {
                  setDay(ts)
                  setDraft({ slot: null })
                  tap(6)
                }}
              >
                <div className="d">{dt.toLocaleDateString('en-GB', { weekday: 'short' })}</div>
                <div className="n">{dt.getDate()}</div>
              </button>
            )
          })}
        </div>
        <div style={{ padding: '18px 22px' }}>
          {groups.map((g) => (
            <div key={g.label} style={{ marginBottom: 18 }}>
              <div className="row space-between" style={{ marginBottom: 10 }}>
                <span className="eyebrow">{g.label}</span>
                <span className="eyebrow-accent">{g.hint}</span>
              </div>
              <div className="row" style={{ gap: 7, flexWrap: 'wrap' }}>
                {g.times.map((m) => {
                  const ts = tsFor(m)
                  const off = g.disable.includes(m)
                  return (
                    <button
                      key={m}
                      className={`slot ${selected === ts ? 'selected' : ''} ${off ? 'is-taken' : ''}`}
                      aria-disabled={off}
                      onClick={() => {
                        if (off) {
                          tap(18)
                          push({ name: 'taken' })
                          return
                        }
                        tap(10)
                        setDraft({ slot: ts, fee: d.fee })
                      }}
                    >
                      {formatTime(ts)}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="sticky-cta">
        {selected && (
          <div className="field enter" style={{ marginBottom: 10, justifyContent: 'space-between' }}>
            <span style={{ fontSize: 13, color: 'var(--ink-2)' }}>
              {formatWhen(selected)} · 15 min {draft.kind === 'clinic' ? 'visit' : 'video'}
            </span>
            <strong>{rupees(draft.fee ?? d.fee)}</strong>
          </div>
        )}
        <Button
          block
          variant="accent"
          disabled={!selected}
          onClick={() => {
            if (draft.rescheduleId && selected) {
              updateAppointmentSlot(draft.rescheduleId, selected)
              setDraft({ rescheduleId: null, slot: null })
              showToast('Visit rescheduled')
              setTab('appointments')
              return
            }
            push({ name: 'confirm' })
          }}
        >
          Continue
        </Button>
      </div>
    </div>
  )
}

function ConfirmLine({
  k,
  v,
  action,
  onClick,
}: {
  k: string
  v: string
  action?: string
  onClick?: () => void
}) {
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
      <span style={{ flex: 1, fontWeight: 600, fontSize: 14 }} className="swap" key={v}>
        {v}
      </span>
      {action && (
        <button className="linkish" onClick={onClick}>
          {action}
        </button>
      )}
    </div>
  )
}

export function ConfirmScreen() {
  const { pop, push, draft, setDraft, jumpTo, stack } = useApp()
  const d = doctorById(draft.doctorId ?? 'meera')
  const fee = draft.fee ?? d.fee
  return (
    <div className="nav-stack">
      <BackHeader onBack={pop} />
      <div className="screen">
        <h1 className="h-serif" style={{ fontSize: 28, margin: '0 22px 18px' }}>
          Check your booking
        </h1>
        <hr className="rule" />
        <ConfirmLine
          k="Doctor"
          v={`${d.name}, ${d.specialty.toLowerCase()}`}
          action="Change"
          onClick={() =>
            stack.some((r) => r.name === 'doctors') ? jumpTo('doctors') : push({ name: 'doctors' })
          }
        />
        <ConfirmLine
          k="Mode"
          v={draft.kind === 'clinic' ? 'In person, 30 minutes' : 'Online video, 15 minutes'}
          action="Switch"
          onClick={() =>
            stack.some((r) => r.name === 'consultType') ? jumpTo('consultType') : push({ name: 'consultType' })
          }
        />
        <ConfirmLine
          k="When"
          v={draft.slot ? formatWhen(draft.slot) : '—'}
          action="Change"
          onClick={() => jumpTo('schedule')}
        />
        <ConfirmLine k="Patient" v={`${PATIENT.fullName}, ${PATIENT.age}`} />
        <ConfirmLine k="Reason" v={draft.need.split('.')[0]} action="Edit" onClick={() => jumpTo('needText')} />
        <div style={{ padding: '14px 22px 16px', borderBottom: '0.8px solid var(--line)' }}>
          <p className="eyebrow" style={{ margin: '0 0 10px' }}>
            Visit type
          </p>
          <div className="row" style={{ flexWrap: 'wrap', gap: 8 }}>
            {VISIT_PURPOSES.map((p) => (
              <Chip
                key={p.id}
                selected={draft.visitPurpose === p.id}
                onClick={() => setDraft({ visitPurpose: p.id })}
              >
                {p.label}
              </Chip>
            ))}
          </div>
        </div>
        <ConfirmLine k="Fee" v={`${rupees(fee)} consultation`} />
        <div
          className="row space-between"
          style={{ padding: '20px 22px', borderBottom: '1.6px solid var(--line-strong)' }}
        >
          <span style={{ fontWeight: 800, fontSize: 15 }}>Total</span>
          <span style={{ fontWeight: 800, fontSize: 22 }}>{rupees(fee)}</span>
        </div>
        <div style={{ padding: '15px 22px' }}>
          <p className="eyebrow">Cancellation</p>
          <p style={{ color: 'var(--ink-2)', fontSize: 13, lineHeight: '20.15px', margin: '8px 0 0' }}>
            Free until two hours before the appointment. After that, half the fee is refunded.
          </p>
        </div>
      </div>
      <div className="sticky-cta">
        <Button block variant="accent" onClick={() => push({ name: 'payment' })}>
          Continue to payment
        </Button>
      </div>
    </div>
  )
}

export function PaymentScreen() {
  const { pop, push, confirmBooking, draft } = useApp()
  const [method, setMethod] = useState<'visa' | 'apple'>('visa')
  const [busy, setBusy] = useState(false)
  const fee = draft.fee ?? 1000
  return (
    <div className="nav-stack">
      <BackHeader onBack={pop} />
      <div className="screen">
        <div style={{ padding: '0 22px 18px' }}>
          <h1 className="h-serif" style={{ fontSize: 28, margin: 0 }}>
            Payment
          </h1>
          <p className="eyebrow-accent" style={{ marginTop: 10, letterSpacing: '0.06em' }}>
            Encrypted · card not stored by Meridian
          </p>
        </div>
        <hr className="rule" />
        <div className="row space-between" style={{ padding: '14px 22px', borderBottom: '0.8px solid var(--line)' }}>
          <span>Consultation, 15 min</span>
          <strong style={{ fontSize: 18 }}>{rupees(fee)}</strong>
        </div>
        <div className="row space-between" style={{ padding: '14px 22px', borderBottom: '0.8px solid var(--line)' }}>
          <span>Booking fee</span>
          <strong style={{ fontSize: 18 }}>{rupees(0)}</strong>
        </div>
        <div
          className="row space-between"
          style={{ padding: '22px', borderBottom: '1.6px solid var(--line-strong)' }}
        >
          <span style={{ fontWeight: 800 }}>Total</span>
          <span style={{ fontWeight: 800, fontSize: 22 }}>{rupees(fee)}</span>
        </div>
        <div style={{ padding: '15px 22px' }}>
          <p className="eyebrow">Pay with</p>
          <button
            onClick={() => setMethod('visa')}
            className="btn pay-choice"
            style={{
              width: '100%',
              justifyContent: 'space-between',
              marginTop: 8,
              background: method === 'visa' ? 'var(--accent-soft)' : 'transparent',
              border: `1px solid ${method === 'visa' ? 'var(--accent)' : 'var(--ink)'}`,
              color: 'var(--ink)',
              fontWeight: 600,
              fontSize: 14,
            }}
          >
            Visa ending 4417
            {method === 'visa' && <span className="eyebrow-accent">Selected</span>}
          </button>
          <button
            onClick={() => setMethod('apple')}
            className="btn btn-ghost"
            style={{ width: '100%', justifyContent: 'flex-start', marginTop: 8, fontWeight: 600, fontSize: 14 }}
          >
            Apple Pay
          </button>
        </div>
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
              confirmBooking()
              push({ name: 'success' })
            }, 480)
          }}
        >
          {busy ? 'Paying…' : `Pay ${rupees(fee)}`}
        </Button>
      </div>
    </div>
  )
}

export function SuccessScreen() {
  const {
    pop,
    resetToTabs,
    lastBookedId,
    appointments,
    draft,
    push,
    setTab,
    setVisitPurpose,
    setAppointmentKind,
    setDraft,
    showToast,
  } = useApp()
  const apt = appointments.find((a) => a.id === lastBookedId) ?? appointments[0]
  const d = doctorById(apt?.doctorId ?? draft.doctorId ?? 'meera')
  const when = apt ? formatWhen(apt.startsAt) : ''
  const hospital = (apt?.kind ?? draft.kind) === 'clinic'
  const [modeOpen, setModeOpen] = useState(false)
  const [purposeOpen, setPurposeOpen] = useState(false)
  const purpose = apt?.visitPurpose ?? draft.visitPurpose

  function goPrepare() {
    if (!apt) return
    push(hospital ? { name: 'prep', id: apt.id } : { name: 'preConsult', id: apt.id })
  }

  function finish() {
    setTab('appointments')
    resetToTabs()
  }

  return (
    <div className="nav-stack">
      <BackHeader onBack={pop} />
      <div className="screen">
        <div style={{ padding: '8px 22px 20px' }}>
          <div className="found-mark">✓</div>
          <p className="found-whisper">Care, found for you</p>
          <h1 className="h-serif enter enter-d1" style={{ fontSize: 32, margin: '12px 0 8px' }}>
            You’re booked for
            <br />
            {apt ? formatTime(apt.startsAt) : '19:30'} {when.includes('Today') || minsUntil(apt?.startsAt ?? 0) < 24 * 60 ? 'today' : ''}
          </h1>
          <p style={{ color: 'var(--ink-soft)', fontSize: 14, lineHeight: '21px' }}>
            {d.name}, {d.specialty.toLowerCase()}. We’ll notify you 15 minutes before.
          </p>
        </div>
        <hr className="rule" />
        <ConfirmLine k="Doctor" v={d.name} />
        <ConfirmLine
          k="Mode"
          v={hospital ? 'Walk-in visit, 15 min' : 'Online video, 15 min'}
          action="Change"
          onClick={() => setModeOpen(true)}
        />
        <ConfirmLine k="Visit type" v={visitPurposeLabel(purpose)} action="Change" onClick={() => setPurposeOpen(true)} />
        <ConfirmLine
          k="When"
          v={apt ? formatWhen(apt.startsAt) : '—'}
          action="Reschedule"
          onClick={() => push({ name: 'schedule' })}
        />
        <ConfirmLine k="Booking ID" v={apt?.bookingId ?? 'MC-4419-83'} />
        <ConfirmLine k="Paid" v={`${rupees(apt?.fee ?? 1000)}, ${apt?.payment ?? 'Visa 4417'}`} />
        <button
          className="linkish"
          style={{ display: 'block', padding: '12px 22px 4px', fontSize: 13 }}
          onClick={() => showToast('Added to calendar')}
        >
          Add to calendar
        </button>
      </div>
      <div className="sticky-cta" style={{ display: 'grid', gap: 8 }}>
        <Button block variant="accent" onClick={goPrepare}>
          {hospital ? 'Prepare for the visit' : 'Prepare for the call'}
        </Button>
        <Button block variant="ghost" onClick={finish}>
          Done
        </Button>
      </div>
      {modeOpen && (
        <Sheet onClose={() => setModeOpen(false)}>
          <h2 className="h-serif" style={{ marginTop: 0 }}>
            How do you want to be seen?
          </h2>
          <p className="muted" style={{ marginTop: 0 }}>
            Hospital stays in person. Online video uses the call checklist and waiting room.
          </p>
          <div style={{ display: 'grid', gap: 8, marginTop: 12 }}>
            <Button
              variant={hospital ? 'primary' : 'ghost'}
              block
              onClick={() => {
                setDraft({ kind: 'clinic' })
                if (apt) setAppointmentKind(apt.id, 'clinic')
                setModeOpen(false)
              }}
            >
              Walk-in visit
            </Button>
            <Button
              variant={!hospital ? 'primary' : 'ghost'}
              block
              onClick={() => {
                setDraft({ kind: 'video' })
                if (apt) setAppointmentKind(apt.id, 'video')
                setModeOpen(false)
              }}
            >
              Online video
            </Button>
          </div>
        </Sheet>
      )}
      {purposeOpen && (
        <Sheet onClose={() => setPurposeOpen(false)}>
          <h2 className="h-serif" style={{ marginTop: 0 }}>
            {hospital ? 'What kind of walk-in visit?' : 'What kind of consultation?'}
          </h2>
          <p className="muted" style={{ marginTop: 0 }}>
            This changes what we ask you to bring.
          </p>
          <div style={{ display: 'grid', gap: 8, marginTop: 12 }}>
            {VISIT_PURPOSES.map((p) => (
              <Button
                key={p.id}
                variant={purpose === p.id ? 'primary' : 'ghost'}
                block
                onClick={() => {
                  setDraft({ visitPurpose: p.id })
                  if (apt) setVisitPurpose(apt.id, p.id)
                  setPurposeOpen(false)
                }}
              >
                {p.label}
              </Button>
            ))}
          </div>
        </Sheet>
      )}
    </div>
  )
}

export function AppointmentsScreen() {
  const { appointments, push } = useApp()
  const [seg, setSeg] = useState<'upcoming' | 'completed' | 'cancelled'>('upcoming')
  const live = appointments.filter((a) => a.status === 'upcoming')
  const gone = appointments.filter((a) => a.status === 'cancelled')

  return (
    <div className="screen">
      <h1 className="h-serif" style={{ fontSize: 30, margin: '8px 22px 14px' }}>
        Visits
      </h1>
      <div className="row" style={{ gap: 0, borderTop: '1.6px solid var(--line-strong)', borderBottom: '1.6px solid var(--line-strong)' }}>
        {(['upcoming', 'completed', 'cancelled'] as const).map((s) => (
          <button
            key={s}
            onClick={() => setSeg(s)}
            style={{
              flex: 1,
              minHeight: 44,
              fontWeight: 800,
              fontSize: 12,
              background: seg === s ? 'var(--ink)' : 'transparent',
              color: seg === s ? '#fff' : 'var(--ink)',
              borderRight: '0.8px solid var(--line)',
            }}
          >
            {s[0].toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>
      {seg === 'cancelled' && gone.length === 0 && (
        <p className="muted" style={{ padding: 22 }}>
          Nothing cancelled. Cancelled visits stay here for 12 months with their refund status.
        </p>
      )}
      {seg === 'completed' && (
        <p className="muted" style={{ padding: 22 }}>
          Completed visits appear here with notes and prescriptions.
        </p>
      )}
      <div className="visit-list">
        {seg === 'cancelled' &&
          gone.map((a) => {
            const d = doctorById(a.doctorId)
            return (
              <div key={a.id} className="visit-card glass-card visit-card-tap">
                <div className="loc-grid" style={{ opacity: 0.28 }} />
                <div className="visit-card-body">
                  <span className="eyebrow">Cancelled</span>
                  <div className="visit-card-name">{formatWhen(a.startsAt)}</div>
                  <div className="visit-card-meta">{d.name}</div>
                </div>
              </div>
            )
          })}
        {seg === 'upcoming' &&
          live.map((a) => {
            const d = doctorById(a.doctorId)
            const m = minsUntil(a.startsAt)
            const video = a.kind === 'video'
            return (
              <button
                key={a.id}
                className="visit-card glass-card visit-card-tap"
                onClick={() => {
                  tap(8)
                  push({ name: 'appointment', id: a.id })
                }}
              >
                <div className="loc-grid" style={{ opacity: 0.28 }} />
                <div className="visit-card-body">
                  <div className="row space-between" style={{ alignItems: 'center', gap: 10 }}>
                    <span className="eyebrow">{video ? 'Video' : 'Hospital'}</span>
                    <span className="visit-card-chevron" aria-hidden>
                      ›
                    </span>
                  </div>
                  <div className="visit-card-name">
                    {m < 24 * 60 && m >= 0 && new Date(a.startsAt).getDate() === new Date().getDate()
                      ? `Today, ${formatTime(a.startsAt)}`
                      : formatWhen(a.startsAt)}
                  </div>
                  <div className="visit-card-meta">
                    {d.name}
                    {video ? '' : ` · ${d.location}`}
                  </div>
                </div>
              </button>
            )
          })}
      </div>
    </div>
  )
}

export function AppointmentScreen({ id }: { id: string }) {
  const { pop, push, appointments, cancelAppointment, showToast, setDraft } = useApp()
  const [sheet, setSheet] = useState(false)
  const a = appointments.find((x) => x.id === id)
  if (!a) return null
  const d = doctorById(a.doctorId)
  const m = minsUntil(a.startsAt)
  return (
    <div className="nav-stack">
      <BackHeader onBack={pop} />
      <div className="screen padded">
        <p className="eyebrow-accent">{kindLabel(a.kind)}</p>
        <h1 className="h-serif" style={{ fontSize: 28, margin: '8px 0' }}>
          {d.name}
        </h1>
        <p className="muted">
          {formatWhen(a.startsAt)} · {rupees(a.fee)}
        </p>
        {a.kind === 'clinic' && (
          <div
            className="glass-card"
            style={{ marginTop: 18, padding: '16px 16px 14px', position: 'relative', overflow: 'hidden' }}
          >
            <div className="loc-grid" style={{ opacity: 0.4 }} />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div className="eyebrow-accent">
                {d.location} · {d.distance ?? '12 min away'}
              </div>
              <div style={{ fontWeight: 800, fontSize: 16, marginTop: 6 }}>Cardiology, second floor</div>
              <p style={{ margin: '8px 0 0', fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.45 }}>
                Arrive by 10:15. Photo ID for first visits. Room posted at the desk on the day.
              </p>
            </div>
          </div>
        )}
        {a.kind === 'clinic' && (
          <div style={{ marginTop: 4, borderTop: '0.8px solid var(--line)' }}>
            {[
              ['Hospital', d.location],
              ['Department', 'Cardiology, 2nd floor'],
              ['Doctor', d.name],
              ['Fee', rupees(a.fee)],
            ].map(([k, v]) => (
              <div
                key={k}
                className="row"
                style={{
                  padding: '13px 0',
                  borderBottom: '0.8px solid var(--line)',
                  alignItems: 'flex-start',
                }}
              >
                <span className="eyebrow" style={{ width: 104, flexShrink: 0, paddingTop: 3 }}>
                  {k}
                </span>
                <span style={{ flex: 1, fontWeight: 600, fontSize: 14 }}>{v}</span>
              </div>
            ))}
          </div>
        )}
        {a.kind !== 'clinic' && (
          <p style={{ marginTop: 20, lineHeight: 1.5, color: 'var(--ink-2)' }}>
            Quiet room, recent photos of the rash in daylight, a list of creams already tried.
          </p>
        )}
        <div style={{ display: 'grid', gap: 10, marginTop: 24 }}>
          <Button
            block
            variant="ghost"
            onClick={() => {
              setDraft({
                doctorId: a.doctorId,
                kind: a.kind,
                fee: a.fee,
                fromDoctor: true,
                slot: null,
                rescheduleId: a.id,
              })
              push({ name: 'schedule' })
            }}
          >
            Reschedule
          </Button>
          <Button block variant="ghost" onClick={() => setSheet(true)}>
            Cancel
          </Button>
        </div>
      </div>
      <div className="sticky-cta">
        <Button
          block
          variant="accent"
          onClick={() => push({ name: a.kind === 'video' ? 'preConsult' : 'checkin', id })}
        >
          {a.kind === 'video' ? (m > 20 ? `Join opens in ${m - 20} min` : 'Prepare to join') : 'Prepare for visit'}
        </Button>
      </div>
      {sheet && (
        <Sheet onClose={() => setSheet(false)}>
          <h2 className="h-serif" style={{ marginTop: 0 }}>
            Cancel this visit?
          </h2>
          <Button
            block
            variant="danger"
            onClick={() => {
              cancelAppointment(id)
              setSheet(false)
              showToast('Visit cancelled')
              pop()
            }}
          >
            Cancel visit
          </Button>
        </Sheet>
      )}
    </div>
  )
}

export function PreConsultScreen({ id }: { id: string }) {
  const { pop, push, appointments } = useApp()
  const a = appointments.find((x) => x.id === id)
  if (!a) return null
  const hospital = a.kind === 'clinic'
  const [m, setM] = useState(() => minsUntil(a.startsAt))
  useEffect(() => {
    const t = window.setInterval(() => setM(minsUntil(a.startsAt)), 10000)
    return () => window.clearInterval(t)
  }, [a.startsAt])
  const [done, setDone] = useState<number[]>([])
  const items = prepChecklist(a.kind, a.visitPurpose)

  if (hospital) {
    return (
      <div className="nav-stack">
        <BackHeader onBack={pop} />
        <div className="screen">
          <div style={{ padding: '0 22px 16px' }}>
            <p className="eyebrow-accent" style={{ margin: 0 }}>
              {visitPurposeLabel(a.visitPurpose)} · hospital
            </p>
            <h1 className="h-serif" style={{ fontSize: 28, margin: '8px 0 0' }}>
              Before you go
            </h1>
            <p className="muted" style={{ margin: '8px 0 0', fontSize: 13 }}>
              {done.length} of {items.length} done
            </p>
          </div>
          <hr className="rule" />
          {items.map(([title, sub], i) => {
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

  return (
    <div className="nav-stack">
      <BackHeader onBack={pop} />
      <div className="screen">
        <div style={{ padding: '0 22px 18px' }}>
          <p className="eyebrow-accent">Starts in {m} minutes</p>
          <h1 className="h-serif" style={{ fontSize: 28, margin: '8px 0 0' }}>
            Before you join
          </h1>
        </div>
        <div className="row" style={{ gap: 0, borderTop: '1.6px solid var(--line-strong)', borderBottom: '1.6px solid var(--line-strong)' }}>
          {[
            ['Ready', 'Camera'],
            ['Ready', 'Microphone'],
            ['Good, 24 Mbps', 'Connection'],
          ].map(([st, lb]) => (
            <div key={lb} className="seg" style={{ paddingBottom: 16 }}>
              <div className="eyebrow-accent" style={{ fontSize: 11 }}>
                {st}
              </div>
              <div style={{ fontSize: 12, marginTop: 6 }}>{lb}</div>
            </div>
          ))}
        </div>
        <p className="eyebrow" style={{ padding: '15px 22px 8px' }}>
          {visitPurposeLabel(a.visitPurpose)} · bring to the call
        </p>
        {items.map(([title, sub], i) => {
          const on = done.includes(i)
          return (
            <button
              key={title}
              className="row"
              style={{
                width: '100%',
                padding: '13px 22px',
                borderBottom: '0.8px solid var(--line)',
                gap: 13,
                textAlign: 'left',
                alignItems: 'flex-start',
              }}
              onClick={() => setDone((list) => (on ? list.filter((x) => x !== i) : [...list, i]))}
            >
              <span className={`check ${on ? 'on' : ''}`} />
              <span>
                <strong style={{ display: 'block', fontSize: 14 }}>{title}</strong>
                <span className="muted" style={{ fontSize: 11 }}>
                  {sub}
                </span>
              </span>
            </button>
          )
        })}
      </div>
      <div className="sticky-cta">
        <Button block variant="accent" onClick={() => push({ name: 'waiting', id })}>
          Enter waiting room
        </Button>
      </div>
    </div>
  )
}

export function WaitingScreen({ id }: { id: string }) {
  const { pop, push, appointments } = useApp()
  const d = doctorById(appointments.find((a) => a.id === id)?.doctorId ?? 'meera')
  const last = d.name.split(' ').slice(-1)[0]
  return (
    <div className="nav-stack">
      <BackHeader onBack={pop} />
      <div className="screen padded">
        <p className="eyebrow">Waiting room</p>
        <h1 className="h-serif" style={{ fontSize: 32, margin: '8px 0 12px' }}>
          Dr {last} is joining
        </h1>
        <p style={{ color: 'var(--ink-soft)', fontSize: 15, lineHeight: 1.45 }}>Connecting you now.</p>
        <div className="breathe" aria-hidden />
      </div>
      <div className="sticky-cta">
        <Button block variant="accent" onClick={() => push({ name: 'video', id })}>
          Join now
        </Button>
      </div>
    </div>
  )
}

export function VideoScreen({ id }: { id: string }) {
  const { resetToTabs, setTab, appointments } = useApp()
  const a = appointments.find((x) => x.id === id)
  const d = doctorById(a?.doctorId ?? 'meera')
  const [mute, setMute] = useState(false)
  const [cam, setCam] = useState(true)
  const [notes, setNotes] = useState(true)
  const [signal, setSignal] = useState<'weak' | 'reconnecting' | 'good'>('weak')
  return (
    <div className="nav-stack" style={{ background: '#161514' }}>
      <div className="video-stage">
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'repeating-linear-gradient(135deg,#2c2a29 0 9%,#232120 9% 18%)',
          }}
        />
        <div className="preview" style={{ opacity: cam ? 1 : 0.35 }} />
        <div
          style={{
            position: 'absolute',
            top: 100,
            left: 16,
            background: 'rgba(22,21,20,0.52)',
            border: '1px solid rgba(255,255,255,0.18)',
            padding: '9px 14px',
            backdropFilter: 'blur(18px)',
          }}
        >
          <div style={{ fontWeight: 800, fontSize: 13 }}>{d.name}</div>
          <div style={{ fontSize: 11, color: '#ff9783', marginTop: 2 }}>
            1:02{' '}
            <span style={{ color: '#d7d3d3', letterSpacing: '0.08em' }}>
              {signal === 'weak' ? 'SIGNAL WEAK' : signal === 'reconnecting' ? 'RECONNECTING' : 'CONNECTED'}
            </span>
          </div>
        </div>
        {notes && (
          <div style={{ position: 'absolute', left: 16, right: 16, bottom: 112 }}>
            <div
              style={{
                background: 'rgba(22,21,20,0.52)',
                border: '1px solid rgba(255,255,255,0.18)',
                padding: '36px 17px 15px',
                fontSize: 13,
                lineHeight: '19.5px',
              }}
            >
              Working note: irritant contact dermatitis. Trialling a topical steroid for seven days, review if
              unchanged.
            </div>
          </div>
        )}
        <div className="call-controls">
          <button className={`call-btn ${mute ? 'on' : ''}`} onClick={() => setMute((v) => !v)}>
            {mute ? 'UNMUTE' : 'MUTE'}
          </button>
          <button className={`call-btn ${cam ? '' : 'on'}`} onClick={() => setCam((v) => !v)}>
            CAMERA
          </button>
          <button className={`call-btn ${notes ? 'on' : ''}`} onClick={() => setNotes((v) => !v)}>
            NOTES
          </button>
          <button
            className="call-btn"
            onClick={() =>
              setSignal((s) => (s === 'weak' ? 'reconnecting' : s === 'reconnecting' ? 'good' : 'weak'))
            }
          >
            {signal === 'good' ? (
              <>
                GOOD
                <br />
                SIGNAL
              </>
            ) : signal === 'reconnecting' ? (
              <>
                RE-
                <br />
                CONNECT
              </>
            ) : (
              <>
                WEAK
                <br />
                SIGNAL
              </>
            )}
          </button>
          <button
            className="call-btn end"
            onClick={() => {
              setTab('appointments')
              resetToTabs()
            }}
          >
            END
          </button>
        </div>
      </div>
    </div>
  )
}

const POLICY_ROWS: { k: string; v: string; toast?: string }[] = [
  { k: 'Existing reports', v: '6 files', toast: 'CBC, lipid panel, and 4 imaging reports from 2024–26' },
  { k: 'Buy medical policy', v: 'From ₹499/mo', toast: 'Star Health Super Surplus quote sent to your email' },
  { k: 'Scheduled check-ups', v: '12 Oct, Dwarka', toast: 'Annual health check at Venkateshwar, 12 Oct 08:30' },
  { k: 'Insurance claims', v: '1 in review', toast: 'Claim CL-4412 for Dr Mehta visit is in review' },
  { k: 'Active cover', v: 'Star Health', toast: 'Family floater, ₹5 lakh, valid through Mar 2027' },
]

export function AlertsScreen() {
  return <PolicyContent />
}

export function PolicyScreen() {
  const { pop } = useApp()
  return (
    <div className="nav-stack">
      <BackHeader onBack={pop} />
      <PolicyContent />
    </div>
  )
}

function PolicyContent() {
  const { showToast } = useApp()
  return (
    <div className="screen padded">
      <h1 className="h-serif" style={{ fontSize: 30, margin: '8px 0 8px' }}>
        Medical policy report
      </h1>
      <p className="muted" style={{ fontSize: 13, lineHeight: 1.5 }}>
        Reports, cover, check-ups, and claims in one place.
      </p>
      <div style={{ marginTop: 16, borderTop: '1.6px solid var(--line-strong)' }}>
        {POLICY_ROWS.map((row) => (
          <button key={row.k} className="account-row" onClick={() => showToast(row.toast ?? row.v)}>
            <span className="account-k">{row.k}</span>
            <span className="account-v">{row.v}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export function NotificationsScreen() {
  const { pop } = useApp()
  return (
    <div className="nav-stack">
      <BackHeader onBack={pop} />
      <div className="screen padded">
        <h1 className="h-serif" style={{ fontSize: 30, margin: '8px 0 16px' }}>
          Notifications
        </h1>
        <p className="muted" style={{ fontSize: 13 }}>
          Push notifications are off. You’ll miss check-in reminders and the alert when a doctor is ready.
        </p>
        <div style={{ marginTop: 20, borderTop: '1.6px solid var(--line-strong)' }}>
          {[
            ['Appointment', '12 min ago', 'Tomorrow 10:30 with Dr Mehta. Leave by 10:06.'],
            ['Prescription', '2 hours ago', 'Hydrocortisone 1% ready at Boots Camden.'],
            ['Payment', 'Yesterday', `${rupees(1000)} paid for your consultation with Dr Sharma.`],
          ].map(([k, t, b]) => (
            <div key={k} style={{ padding: '14px 0', borderBottom: '0.8px solid var(--line)' }}>
              <div className="row space-between">
                <strong style={{ fontSize: 14 }}>{k}</strong>
                <span className="muted" style={{ fontSize: 12 }}>
                  {t}
                </span>
              </div>
              <p className="muted" style={{ margin: '6px 0 0', fontSize: 13 }}>
                {b}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function AccountScreen() {
  const { push } = useApp()
  const rows: { k: string; v: string; onClick?: () => void }[] = [
    { k: 'Personal details', v: PATIENT.fullName },
    { k: 'Documents & prescriptions', v: '6 items' },
    { k: 'Payment methods', v: PATIENT.card },
    { k: 'Medical policy report', v: 'View', onClick: () => push({ name: 'policy' }) },
    { k: 'Notifications', v: 'View', onClick: () => push({ name: 'notifications' }) },
    { k: 'Location', v: 'While using' },
    { k: 'Privacy & data', v: 'Manage' },
  ]

  return (
    <div className="screen padded">
      <h1 className="h-serif" style={{ fontSize: 30, margin: '8px 0 6px' }}>
        {PATIENT.fullName}
      </h1>
      <p className="muted" style={{ fontSize: 15, fontWeight: 400, margin: '0 0 8px' }}>
        {PATIENT.city} · {PATIENT.fullName.split(' ')[0].toLowerCase()}@meridian.care
      </p>
      {rows.map((r) => {
        const inner = (
          <>
            <span className="account-k">{r.k}</span>
            <span className="account-v">{r.v}</span>
          </>
        )
        return r.onClick ? (
          <button key={r.k} className="account-row" onClick={r.onClick}>
            {inner}
          </button>
        ) : (
          <div key={r.k} className="account-row">
            {inner}
          </div>
        )
      })}
    </div>
  )
}
