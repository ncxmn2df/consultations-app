export type ConsultKind = 'video' | 'audio' | 'clinic'

export type VisitPurpose = 'first' | 'second-opinion' | 'during' | 'follow-up'

export type Doctor = {
  id: string
  name: string
  specialty: string
  credentials: string
  years: number
  rating: number
  reviews: number
  fee: number
  languages: string[]
  about: string
  expertise: string[]
  why: string
  initials: string
  availableToday: boolean
  nextSlot: string
  location: string
  distance?: string
  patientsHelped: string
  opdHours?: string
  clinicHours?: string
}

export type Review = {
  id: string
  doctorId: string
  author: string
  rating: number
  date: string
  text: string
}

export type ConsultOption = {
  kind: ConsultKind
  title: string
  duration: string
  price: number
  includes: string[]
  availability: string
}

export type Appointment = {
  id: string
  doctorId: string
  kind: ConsultKind
  startsAt: number
  fee: number
  status: 'upcoming' | 'live' | 'cancelled'
  payment: string
  bookingId: string
  visitPurpose: VisitPurpose
}

export type TabId = 'home' | 'search' | 'appointments' | 'alerts' | 'account'

export type Route =
  | { name: 'splash' }
  | { name: 'onboard' }
  | { name: 'onboardCare' }
  | { name: 'onboardArrive' }
  | { name: 'location' }
  | { name: 'tabs' }
  | { name: 'need' }
  | { name: 'needText' }
  | { name: 'consultType' }
  | { name: 'doctors' }
  | { name: 'doctor'; id: string }
  | { name: 'schedule' }
  | { name: 'confirm' }
  | { name: 'payment' }
  | { name: 'success' }
  | { name: 'appointment'; id: string }
  | { name: 'prep'; id: string }
  | { name: 'checkin'; id: string }
  | { name: 'ready'; id: string }
  | { name: 'notifications' }
  | { name: 'policy' }
  | { name: 'taken' }
  | { name: 'preConsult'; id: string }
  | { name: 'waiting'; id: string }
  | { name: 'video'; id: string }
