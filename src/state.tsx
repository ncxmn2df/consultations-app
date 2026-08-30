import { createContext, useContext, useState, type ReactNode } from 'react'
import { DEFAULT_NEED, seedAppointments } from './data'
import type { Appointment, ConsultKind, Route, TabId, VisitPurpose } from './types'

export type Draft = {
  doctorId: string | null
  kind: ConsultKind | null
  slot: number | null
  fee: number | null
  need: string
  visitPurpose: VisitPurpose
  fromDoctor: boolean
  inPerson: 'hospital' | 'clinical'
  rescheduleId: string | null
}

type Ctx = {
  tab: TabId
  setTab: (t: TabId) => void
  stack: Route[]
  push: (r: Route) => void
  pop: () => void
  jumpTo: (name: Route['name']) => void
  openAppointment: (id: string) => void
  resetToTabs: () => void
  enterHome: () => void
  draft: Draft
  setDraft: (p: Partial<Draft>) => void
  appointments: Appointment[]
  lastBookedId: string | null
  confirmBooking: () => Appointment | null
  cancelAppointment: (id: string) => void
  updateAppointmentSlot: (id: string, slot: number) => void
  setVisitPurpose: (id: string, purpose: VisitPurpose) => void
  setAppointmentKind: (id: string, kind: ConsultKind) => void
  toast: string | null
  showToast: (s: string) => void
}

const C = createContext<Ctx | null>(null)

export function AppState({ children }: { children: ReactNode }) {
  const [tab, setTabState] = useState<TabId>('home')
  const [stack, setStack] = useState<Route[]>([{ name: 'splash' }])
  const [draft, setDraftState] = useState<Draft>({
    doctorId: null,
    kind: null,
    slot: null,
    fee: null,
    need: DEFAULT_NEED,
    visitPurpose: 'first',
    fromDoctor: false,
    inPerson: 'hospital',
    rescheduleId: null,
  })
  const [appointments, setAppointments] = useState(seedAppointments)
  const [lastBookedId, setLastBookedId] = useState<string | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  const value: Ctx = {
    tab,
    setTab: (t) => {
      setTabState(t)
      setStack([{ name: 'tabs' }])
    },
    stack,
    push: (r) => setStack((s) => [...s, r]),
    pop: () => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s)),
    jumpTo: (name) =>
      setStack((s) => {
        const i = s.findIndex((r) => r.name === name)
        return i >= 0 ? s.slice(0, i + 1) : s
      }),
    openAppointment: (id) => {
      setTabState('appointments')
      setStack([{ name: 'tabs' }, { name: 'appointment', id }])
    },
    resetToTabs: () => setStack([{ name: 'tabs' }]),
    enterHome: () => setStack([{ name: 'tabs' }]),
    draft,
    setDraft: (p) => setDraftState((d) => ({ ...d, ...p })),
    appointments,
    lastBookedId,
    confirmBooking: () => {
      if (!draft.doctorId || !draft.kind || !draft.slot || draft.fee == null) return null
      const apt: Appointment = {
        id: `apt-${Date.now()}`,
        doctorId: draft.doctorId,
        kind: draft.kind,
        startsAt: draft.slot,
        fee: draft.fee,
        status: 'upcoming',
        payment: 'Visa 4417',
        bookingId: `MC-${Math.floor(1000 + Math.random() * 8999)}-${Math.floor(10 + Math.random() * 89)}`,
        visitPurpose: draft.visitPurpose,
      }
      setAppointments((list) => [apt, ...list])
      setLastBookedId(apt.id)
      return apt
    },
    cancelAppointment: (id) =>
      setAppointments((list) => list.map((a) => (a.id === id ? { ...a, status: 'cancelled' } : a))),
    updateAppointmentSlot: (id, slot) =>
      setAppointments((list) => list.map((a) => (a.id === id ? { ...a, startsAt: slot } : a))),
    setVisitPurpose: (id, purpose) =>
      setAppointments((list) => list.map((a) => (a.id === id ? { ...a, visitPurpose: purpose } : a))),
    setAppointmentKind: (id, kind) =>
      setAppointments((list) => list.map((a) => (a.id === id ? { ...a, kind } : a))),
    toast,
    showToast: (s) => {
      setToast(s)
      window.setTimeout(() => setToast(null), 2200)
    },
  }

  return <C.Provider value={value}>{children}</C.Provider>
}

export function useApp() {
  const v = useContext(C)
  if (!v) throw new Error('useApp')
  return v
}
