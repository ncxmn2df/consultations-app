import type { ReactNode } from 'react'
import type { ConsultKind, Doctor } from './types'
import { practiceLine, rupees } from './data'
import { tap } from './motion'
import { asset } from './asset'

export function StatusBar({ light }: { light?: boolean }) {
  const t = new Intl.DateTimeFormat('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Kolkata',
  }).format(new Date())
  return (
    <div className={`statusbar${light ? ' light' : ''}`}>
      <span>{t}</span>
      <span className="sb-signal" aria-hidden>
        <span className="sb-wifi" style={light ? { borderColor: '#fff' } : undefined} />
        <span
          className="sb-batt"
          style={light ? { borderColor: '#fff' } : undefined}
        />
      </span>
    </div>
  )
}

export function BackHeader({
  title,
  onBack,
  trailing,
}: {
  title?: string
  onBack: () => void
  trailing?: ReactNode
}) {
  return (
    <div className="nav-header">
      <button className="back-chip" aria-label="Back" onClick={onBack}>
        ‹ Back
      </button>
      <div style={{ flex: 1, fontWeight: 800, fontSize: 15 }}>{title}</div>
      {trailing ?? <div style={{ width: 44 }} />}
    </div>
  )
}

export function Button({
  children,
  variant = 'primary',
  block,
  busy,
  className,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'accent' | 'ghost' | 'danger'
  block?: boolean
  busy?: boolean
}) {
  return (
    <button
      className={`btn btn-${variant} ${block ? 'btn-block' : ''} ${busy ? 'busy' : ''} ${className ?? ''}`}
      {...rest}
      onClick={(e) => {
        tap()
        rest.onClick?.(e)
      }}
    >
      {children}
    </button>
  )
}

export function Chip({
  selected,
  children,
  className,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { selected?: boolean }) {
  return (
    <button className={`chip ${selected ? 'selected' : ''} ${className ?? ''}`} {...rest}>
      {children}
    </button>
  )
}

export function SearchField({
  value,
  onChange,
  onFocus,
  placeholder = 'Doctors, hospitals, specialties',
}: {
  value: string
  onChange: (v: string) => void
  onFocus?: () => void
  placeholder?: string
}) {
  return (
    <label className="field">
      <img src={asset('/icons/tab-search.svg')} alt="" width={16} height={16} style={{ flexShrink: 0, opacity: 0.7 }} />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={onFocus}
        placeholder={placeholder}
        enterKeyHint="search"
      />
    </label>
  )
}

export function Sheet({
  children,
  onClose,
}: {
  children: ReactNode
  onClose: () => void
}) {
  return (
    <div className="sheet-backdrop" onClick={onClose} role="presentation">
      <div className="sheet" role="dialog" aria-modal onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        {children}
      </div>
    </div>
  )
}

export function Portrait({ doctor, large }: { doctor: Doctor; large?: boolean }) {
  return (
    <div className={`portrait ${large ? 'lg' : ''}`} aria-hidden>
      {doctor.initials}
    </div>
  )
}

export function DoctorRow({
  doctor,
  onClick,
  recommended,
}: {
  doctor: Doctor
  onClick: () => void
  recommended?: boolean
}) {
  return (
    <button
      onClick={onClick}
      className="list-row"
      style={{
        display: 'block',
        background: recommended ? 'var(--canvas)' : undefined,
        paddingTop: recommended ? 15 : 16,
      }}
    >
      {recommended && (
        <>
          <div className="eyebrow-accent" style={{ marginBottom: 0, fontWeight: 800, letterSpacing: '0.12em' }}>
            Recommended for you
          </div>
          <i className="found-rule" aria-hidden />
          <p className="found-whisper">Care, found for you</p>
        </>
      )}
      <div className="row" style={{ alignItems: 'flex-start', gap: 14 }}>
        <Portrait doctor={doctor} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 800, fontSize: 17, lineHeight: '21px' }}>{doctor.name}</div>
          <div className="muted" style={{ fontSize: 12, marginTop: 3, color: 'var(--ink-soft)', lineHeight: 1.4 }}>
            {practiceLine(doctor)}
          </div>
          {doctor.location !== 'Online' && (
            <div className="muted" style={{ fontSize: 12, marginTop: 2, color: 'var(--ink-soft)' }}>
              {doctor.credentials}
            </div>
          )}
          {doctor.location !== 'Online' && (doctor.opdHours || doctor.clinicHours) && (
            <div className="muted" style={{ fontSize: 12, marginTop: 4, color: 'var(--ink-soft)', lineHeight: 1.4 }}>
              {doctor.opdHours}
              {doctor.opdHours && doctor.clinicHours ? ' · ' : ''}
              {doctor.clinicHours}
            </div>
          )}
          <div className="row" style={{ marginTop: 7, gap: 12, flexWrap: 'wrap' }}>
            <span className="eyebrow-accent" style={{ fontSize: 14, letterSpacing: 0, fontWeight: 800 }}>
              {doctor.nextSlot}
            </span>
            <span style={{ fontWeight: 800, fontSize: 16 }}>{rupees(doctor.fee)}</span>
            <span className="muted" style={{ fontSize: 12 }}>
              {doctor.rating.toFixed(1)} ({doctor.reviews})
            </span>
          </div>
        </div>
      </div>
      {recommended && (
        <div className="why-box enter enter-d2" style={{ marginTop: 10 }}>
          <div className="eyebrow-accent" style={{ marginBottom: 5 }}>
            Why this doctor
          </div>
          <div style={{ fontSize: 13, lineHeight: '19.5px' }}>{doctor.why}</div>
        </div>
      )}
    </button>
  )
}

export function kindLabel(k: ConsultKind) {
  return k === 'video' ? 'Online video' : k === 'audio' ? 'Audio' : 'Walk-in visit'
}

export function minsUntil(ts: number) {
  return Math.max(0, Math.round((ts - Date.now()) / 60000))
}
