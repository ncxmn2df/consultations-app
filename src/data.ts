import type { Appointment, ConsultOption, Doctor, Review } from './types'

export const PATIENT = {
  firstName: 'Rakshit',
  fullName: 'Rakshit Walia',
  city: 'Dwarka, Delhi',
  age: 34,
  card: 'Visa 4417',
}

export const DEFAULT_NEED =
  'A rash on both forearms for about four days. Worse at night. I changed laundry detergent last week.'

export const NEED_CHOICES = [
  'I need a general check-up',
  'I have a problem that keeps coming back',
  'I need to see a specialist',
  'I want a second opinion',
  'I need a follow-up on a past visit',
  'I want a preventive health check',
  "I'm not sure who I should see",
]

export const NEED_TOPICS = ['Skin', 'Chest pain', 'Sleep', 'Thyroid', "Child's fever", 'Back pain']

export const doctors: Doctor[] = [
  {
    id: 'meera',
    name: 'Dr Meera Sharma',
    specialty: 'Dermatologist',
    credentials: 'MBBS, MD Dermatology',
    years: 14,
    rating: 4.8,
    reviews: 312,
    fee: 1000,
    languages: ['English', 'Hindi', 'Marathi'],
    about:
      'Meera treats contact and irritant dermatitis weekly. Consults are precise: what the rash is not, what to trial, and when to come back.',
    expertise: ['Eczema', 'Contact dermatitis', 'Acne', 'Psoriasis', 'Skin infections', 'Rashes in adults'],
    why: 'Treats contact and irritant dermatitis weekly, and has the earliest slot that matches the evening you asked for.',
    initials: 'MS',
    availableToday: true,
    nextSlot: 'Today 19:30',
    location: 'Online',
    patientsHelped: '2,400+',
  },
  {
    id: 'samuel',
    name: 'Dr Samuel Okonkwo',
    specialty: 'Dermatologist',
    credentials: 'MBBS, MRCP',
    years: 9,
    rating: 4.7,
    reviews: 188,
    fee: 1000,
    languages: ['English'],
    about: 'Samuel keeps adult dermatology practical — photography, a short plan, and no 12-step shelf.',
    expertise: ['Adult acne', 'Pigmentation', 'Eczema', 'Hair thinning'],
    why: 'Same-day late slot if 19:30 is gone.',
    initials: 'SO',
    availableToday: true,
    nextSlot: 'Today 21:00',
    location: 'Online',
    patientsHelped: '1,100+',
  },
  {
    id: 'aria',
    name: 'Dr Aria Sandoval',
    specialty: 'Dermatologist',
    credentials: 'MD Dermatology',
    years: 17,
    rating: 4.9,
    reviews: 504,
    fee: 1000,
    languages: ['English', 'Spanish'],
    about: 'Aria is who patients return to after a thyroid review — calm, exact, and unhurried on video.',
    expertise: ['Thyroid-related skin', 'Eczema', 'Adult acne'],
    why: 'You saw her in March; earliest is tomorrow morning.',
    initials: 'AS',
    availableToday: false,
    nextSlot: 'Tomorrow 08:15',
    location: 'Online',
    patientsHelped: '3,800+',
  },
  {
    id: 'arjun',
    name: 'Dr Arjun Mehta',
    specialty: 'Cardiology',
    credentials: 'MBBS, MD, DM Cardiology',
    years: 19,
    rating: 4.7,
    reviews: 198,
    fee: 1000,
    languages: ['English', 'Hindi', 'Gujarati'],
    about:
      'Arjun specialises in calm, precise heart care. He explains ECGs in plain language and never books a test the story does not need.',
    expertise: ['Hypertension', 'Cholesterol', 'Palpitations', 'Post-procedure follow-up'],
    why: 'Cardiology at Rowan Cross, 12 minutes away, tomorrow morning.',
    initials: 'AM',
    availableToday: false,
    nextSlot: 'Tomorrow 10:30',
    location: 'Rowan Cross, cardiology second floor',
    patientsHelped: '3,100+',
  },
  {
    id: 'leah',
    name: 'Dr Leah Fenwick',
    specialty: 'Cardiology',
    credentials: 'MBBS, MRCP',
    years: 11,
    rating: 4.6,
    reviews: 142,
    fee: 1000,
    languages: ['English'],
    about: 'Leah covers the same cardiology desk when Arjun’s list is full — Friday mornings, same floor.',
    expertise: ['Hypertension', 'Chest pain work-up'],
    why: 'Friday morning at Rowan Cross if tomorrow is taken.',
    initials: 'LF',
    availableToday: false,
    nextSlot: 'Friday 08:45',
    location: 'Rowan Cross',
    patientsHelped: '900+',
  },
]

export const reviews: Review[] = [
  {
    id: 'r1',
    doctorId: 'meera',
    author: 'Priya R.',
    rating: 5,
    date: 'online consultation · 3 weeks ago',
    text: "Explained what the rash probably wasn't, which was the part I actually needed. Sent the prescription before the call ended.",
  },
  {
    id: 'r2',
    doctorId: 'samuel',
    author: 'James T.',
    rating: 5,
    date: 'online · 1 month ago',
    text: 'Short, clear, no upsell. The cream worked in four days.',
  },
  {
    id: 'r3',
    doctorId: 'arjun',
    author: 'Meera S.',
    rating: 5,
    date: 'in person · 21 Jul',
    text: 'Explained my BP readings like a teacher, not a gatekeeper.',
  },
]

export const consultOptions = (fee: number): ConsultOption[] => [
  {
    kind: 'video',
    title: 'Online consultation',
    duration: '15 min',
    price: fee,
    availability: 'Soonest',
    includes: ['Video with a dermatologist from wherever you are.'],
  },
  {
    kind: 'clinic',
    title: 'Visit a hospital',
    duration: '12 min travel',
    price: fee,
    availability: '3 nearby',
    includes: ['In person, if it needs to be looked at or swabbed.'],
  },
]

export function rupees(n: number) {
  return `₹${n.toLocaleString('en-IN')}/-`
}

export function formatWhen(ts: number) {
  return new Intl.DateTimeFormat('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Kolkata',
  }).format(new Date(ts))
}

export function formatTime(ts: number) {
  return new Intl.DateTimeFormat('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Kolkata',
  }).format(new Date(ts))
}

function atHours(daysAhead: number, h: number, m: number) {
  const d = new Date()
  d.setDate(d.getDate() + daysAhead)
  d.setHours(h, m, 0, 0)
  return d.getTime()
}

export function seedAppointments(): Appointment[] {
  return [
    {
      id: 'apt-hospital',
      doctorId: 'arjun',
      kind: 'clinic',
      startsAt: atHours(1, 10, 30),
      fee: 1000,
      status: 'upcoming',
      payment: 'Visa 4417',
      bookingId: 'MC-7731-04',
    },
    {
      id: 'apt-live',
      doctorId: 'meera',
      kind: 'video',
      startsAt: Date.now() + 12 * 60 * 1000,
      fee: 1000,
      status: 'upcoming',
      payment: 'Visa 4417',
      bookingId: 'MC-4419-83',
    },
  ]
}

export function doctorById(id: string) {
  return doctors.find((d) => d.id === id) ?? doctors[0]
}
