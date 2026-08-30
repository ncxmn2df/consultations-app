import type { Appointment, ConsultKind, ConsultOption, Doctor, Review, VisitPurpose } from './types'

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
    why: 'Cardiology at Venkateshwar Hospital, Dwarka — 12 minutes away, tomorrow morning.',
    initials: 'AM',
    availableToday: false,
    nextSlot: 'Tomorrow 10:30',
    location: 'Venkateshwar Hospital, Dwarka',
    distance: '12 min away',
    patientsHelped: '3,100+',
    opdHours: 'OPD 09:00–14:00',
    clinicHours: 'Clinic 16:00–19:30',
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
    why: 'Friday morning at Max Super Speciality Hospital, Dwarka if tomorrow is taken.',
    initials: 'LF',
    availableToday: false,
    nextSlot: 'Friday 08:45',
    location: 'Max Super Speciality Hospital, Dwarka',
    distance: '14 min away',
    patientsHelped: '900+',
    opdHours: 'OPD 08:30–13:30',
    clinicHours: 'Clinic 15:30–19:00',
  },
  {
    id: 'sagarika',
    name: 'Maj Gen (Dr.) Sagarika Patyal SM, VSM (Retd.)',
    specialty: 'Cataract Eye Surgery',
    credentials: 'SM, VSM (Retd.)',
    years: 32,
    rating: 4.8,
    reviews: 276,
    fee: 1000,
    languages: ['English', 'Hindi'],
    about: 'Cataract and anterior segment surgery at Centre of Sight, Dwarka — precise, unhurried explanations.',
    expertise: ['Cataract', 'Lens implant', 'Anterior segment'],
    why: 'Centre of Sight is five minutes from Sector 12 — earliest slot tomorrow morning.',
    initials: 'SP',
    availableToday: true,
    nextSlot: 'Tomorrow 09:00',
    location: 'Centre of Sight, Dwarka',
    distance: '5 min away',
    patientsHelped: '6,200+',
    opdHours: 'OPD 09:00–13:00',
    clinicHours: 'Clinic 15:00–18:30',
  },
  {
    id: 'rajeev',
    name: 'Dr Rajeev Verma',
    specialty: 'Orthopaedics',
    credentials: 'MBBS | MS (Orthopaedics)',
    years: 18,
    rating: 4.7,
    reviews: 221,
    fee: 1000,
    languages: ['English', 'Hindi'],
    about: 'Joints, sports injuries, and a clear plan — Manipal Hospital Dwarka, ten minutes from home.',
    expertise: ['Knee', 'Shoulder', 'Sports injury', 'Joint pain'],
    why: 'Manipal Hospital, Dwarka — 10 minutes, same-week orthopaedic slots.',
    initials: 'RV',
    availableToday: true,
    nextSlot: 'Today 18:00',
    location: 'Manipal Hospital, Dwarka',
    distance: '10 min away',
    patientsHelped: '2,800+',
    opdHours: 'OPD 10:00–14:00',
    clinicHours: 'Clinic 16:30–20:00',
  },
  {
    id: 'madhukar',
    name: 'Dr Madhukar Bhardwaj',
    specialty: 'Neurology',
    credentials: 'MBBS | D.N.B (Neurology)',
    years: 16,
    rating: 4.6,
    reviews: 164,
    fee: 1000,
    languages: ['English', 'Hindi'],
    about: 'Headache, stroke follow-up, and nerve studies explained in plain language at Aakash Hospital, Dwarka.',
    expertise: ['Headache', 'Stroke follow-up', 'Neuropathy'],
    why: 'Aakash Hospital, Dwarka — neurology without a six-week wait.',
    initials: 'MB',
    availableToday: false,
    nextSlot: 'Tomorrow 11:15',
    location: 'Aakash Hospital, Dwarka',
    distance: '11 min away',
    patientsHelped: '1,900+',
    opdHours: 'OPD 09:30–13:30',
    clinicHours: 'Clinic 16:00–19:00',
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
    includes: ['Video with a specialist from wherever you are.'],
  },
  {
    kind: 'clinic',
    title: 'Walk-in visit',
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
      visitPurpose: 'first',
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
      visitPurpose: 'first',
    },
  ]
}

export function doctorById(id: string) {
  return doctors.find((d) => d.id === id) ?? doctors[0]
}

export function practiceLine(d: Doctor) {
  if (d.location === 'Online') return `${d.specialty} · ${d.years} yrs · Online`
  const travel = d.distance ? ` · ${d.distance}` : ''
  return `${d.specialty} · ${d.years} yrs · ${d.location}${travel}`
}

export const VISIT_PURPOSES: { id: VisitPurpose; label: string }[] = [
  { id: 'first', label: 'First-time visit' },
  { id: 'second-opinion', label: 'Second opinion' },
  { id: 'during', label: 'During treatment' },
  { id: 'follow-up', label: 'Treatment follow-up' },
]

export function visitPurposeLabel(id: VisitPurpose) {
  return VISIT_PURPOSES.find((p) => p.id === id)?.label ?? 'First-time visit'
}

export function prepChecklist(kind: ConsultKind, purpose: VisitPurpose): [string, string][] {
  if (kind === 'clinic') {
    const hospital: Record<VisitPurpose, [string, string][]> = {
      first: [
        ['Photo ID', 'Reception asks for this on a first hospital visit'],
        ['Blood reports', 'CBC, sugar, thyroid or other labs from the last six months'],
        ['Previous prescription', 'What was written last, even if you stopped it'],
        ['Current medicines', 'Names and doses, including supplements'],
        ['Diagnostics already done', 'ECG, scan or X-ray — a photo in the gallery is enough'],
        ['What you are suffering from', 'When it started, and what makes it worse'],
      ],
      'second-opinion': [
        ['Previous doctor’s notes', 'OPD or discharge summary from the first opinion'],
        ['Existing diagnostics', 'Scans and labs the other doctor used'],
        ['Current medicines', 'Exactly what you take now'],
        ['Questions for this visit', 'What you want confirmed or ruled out'],
      ],
      during: [
        ['Upcoming reports', 'Tests already booked or due this week'],
        ['Latest diagnostics', 'Most recent scan or lab printout'],
        ['Current medicines', 'Including any dose changed last time'],
        ['How treatment is going', 'What improved, what did not'],
      ],
      'follow-up': [
        ['Reports since last visit', 'Anything done after the last appointment'],
        ['Medicine changes', 'Started, stopped, or side effects'],
        ['Symptoms that remain', 'What still bothers you at home'],
        ['Upcoming diagnostics', 'Tests the last visit asked you to complete'],
      ],
    }
    return hospital[purpose]
  }
  const online: Record<VisitPurpose, [string, string][]> = {
    first: [
      ['Photos of the concern in daylight', 'Clear, recent, no filters'],
      ['Any medicines or creams already tried', 'What helped, what did not'],
      ['Your current prescriptions', 'Including supplements'],
      ['A quiet place with decent light', 'For the video itself'],
    ],
    'second-opinion': [
      ['Notes from the first doctor', 'Even a photo of the letter is enough'],
      ['Existing reports', 'Labs or scans you already have'],
      ['Current medicines', 'What you were told to continue'],
      ['Your questions', 'What you want a second view on'],
    ],
    during: [
      ['Latest reports', 'Anything since treatment started'],
      ['Current medicines', 'Dose changes included'],
      ['How you have been', 'Better, same, or worse'],
      ['A quiet room for the call', 'Camera and mic ready'],
    ],
    'follow-up': [
      ['What changed since last call', 'Symptoms, sleep, side effects'],
      ['Medicine list as of today', 'Started or stopped'],
      ['Reports due or done', 'If the last visit asked for tests'],
      ['A quiet room for the call', 'Camera and mic ready'],
    ],
  }
  return online[purpose]
}
