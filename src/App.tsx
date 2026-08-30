import './theme.css'
import {
  AccountScreen,
  AlertsScreen,
  AppointmentScreen,
  AppointmentsScreen,
  ConfirmScreen,
  ConsultTypeScreen,
  DoctorScreen,
  DoctorsScreen,
  HomeScreen,
  NeedScreen,
  NeedTextScreen,
  NotificationsScreen,
  PolicyScreen,
  PaymentScreen,
  PreConsultScreen,
  ScheduleScreen,
  SearchScreen,
  SuccessScreen,
  VideoScreen,
  WaitingScreen,
} from './screens'
import { CheckinScreen, PrepScreen, ReadyScreen, TakenScreen } from './clinic'
import { DiscoveryScreen, CareScreen, ArriveScreen, LocationScreen, SplashScreen } from './onboarding'
import { useState, type SVGProps } from 'react'
import { AppState, useApp } from './state'
import { tap, viewMotion } from './motion'
import { StatusBar } from './ui'
import type { TabId } from './types'

const TABS: { id: TabId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'search', label: 'Search' },
  { id: 'appointments', label: 'Visits' },
  { id: 'alerts', label: 'Records' },
  { id: 'account', label: 'You' },
]

function TabIcon({ id, ...props }: { id: TabId } & SVGProps<SVGSVGElement>) {
  const common: SVGProps<SVGSVGElement> = {
    className: 'tab-ico',
    viewBox: '0 0 24 24',
    fill: 'none',
    'aria-hidden': true,
    ...props,
  }
  if (id === 'home') {
    return (
      <svg {...common}>
        <path d="M4 11.2 12 4.2 20 11.2V20.2H4V11.2" />
      </svg>
    )
  }
  if (id === 'search') {
    return (
      <svg {...common}>
        <circle cx="11" cy="11" r="6.4" />
        <path d="M15.7 15.7 20.2 20.2" />
      </svg>
    )
  }
  if (id === 'appointments') {
    return (
      <svg {...common}>
        <path d="M4 6H20V20.2H4V6M4 9.6H20M8 4.1V8M16 4.1V8M8.4 13.2H11.8M8.4 16.6H15.8" />
      </svg>
    )
  }
  if (id === 'alerts') {
    return (
      <svg {...common}>
        <path d="M4 4H14.2L20 9.8V20.2H4V4M9 10.4H14.8M9 13.8H16M9 17.2H13.4" />
      </svg>
    )
  }
  return (
    <svg {...common}>
      <circle cx="12" cy="8" r="3.7" />
      <path d="M4 20.2c0-3.6 3.4-5.6 8-5.6s8 2 8 5.6" />
    </svg>
  )
}

function Tabs() {
  const { tab } = useApp()
  return (
    <div key={tab} className="view view-tab">
      {tab === 'search' ? (
        <SearchScreen />
      ) : tab === 'appointments' ? (
        <AppointmentsScreen />
      ) : tab === 'alerts' ? (
        <AlertsScreen />
      ) : tab === 'account' ? (
        <AccountScreen />
      ) : (
        <HomeScreen />
      )}
    </div>
  )
}

function TabBar() {
  const { tab, setTab, stack } = useApp()
  const [pop, setPop] = useState<{ id: TabId; n: number } | null>(null)
  if (stack[stack.length - 1].name !== 'tabs') return null
  const idx = TABS.findIndex((t) => t.id === tab)
  return (
    <nav className="tabbar" aria-label="Primary">
      <span className="tab-indicator" style={{ transform: `translateX(${idx * 100}%)` }} aria-hidden>
        <i />
      </span>
      {TABS.map((it) => {
        const on = tab === it.id
        const popping = pop?.id === it.id
        return (
          <button
            key={it.id}
            className={`tab ${on ? 'active' : ''} ${popping ? 'pop' : ''}`}
            onClick={() => {
              tap(10)
              setPop({ id: it.id, n: Date.now() })
              setTab(it.id)
            }}
            onAnimationEnd={(e) => {
              if (e.animationName === 'tab-icon-pop') setPop((p) => (p?.id === it.id ? null : p))
            }}
            aria-current={on ? 'page' : undefined}
            aria-label={it.label}
          >
            <TabIcon key={popping ? pop.n : it.id} id={it.id} />
          </button>
        )
      })}
    </nav>
  )
}

function StackView() {
  const { stack } = useApp()
  const top = stack[stack.length - 1]
  switch (top.name) {
    case 'splash':
      return <SplashScreen />
    case 'onboard':
      return <DiscoveryScreen />
    case 'onboardCare':
      return <CareScreen />
    case 'onboardArrive':
      return <ArriveScreen />
    case 'location':
      return <LocationScreen />
    case 'tabs':
      return <Tabs />
    case 'need':
      return <NeedScreen />
    case 'needText':
      return <NeedTextScreen />
    case 'consultType':
      return <ConsultTypeScreen />
    case 'doctors':
      return <DoctorsScreen />
    case 'doctor':
      return <DoctorScreen id={top.id} />
    case 'schedule':
      return <ScheduleScreen />
    case 'confirm':
      return <ConfirmScreen />
    case 'payment':
      return <PaymentScreen />
    case 'success':
      return <SuccessScreen />
    case 'appointment':
      return <AppointmentScreen id={top.id} />
    case 'prep':
      return <PrepScreen id={top.id} />
    case 'checkin':
      return <CheckinScreen id={top.id} />
    case 'ready':
      return <ReadyScreen id={top.id} />
    case 'notifications':
      return <NotificationsScreen />
    case 'policy':
      return <PolicyScreen />
    case 'taken':
      return <TakenScreen />
    case 'preConsult':
      return <PreConsultScreen id={top.id} />
    case 'waiting':
      return <WaitingScreen id={top.id} />
    case 'video':
      return <VideoScreen id={top.id} />
  }
}

function Stack() {
  const { stack } = useApp()
  const top = stack[stack.length - 1]
  const key =
    top.name === 'tabs' ||
    top.name === 'splash' ||
    top.name === 'onboard' ||
    top.name === 'onboardCare' ||
    top.name === 'onboardArrive' ||
    top.name === 'location'
      ? top.name
      : 'id' in top
        ? `${top.name}-${top.id}`
        : top.name
  return (
    <div key={key} className={`view ${viewMotion(top.name)}`}>
      <StackView />
    </div>
  )
}

function Shell() {
  const { toast, stack } = useApp()
  const hideStatus = stack[stack.length - 1].name === 'video'
  return (
    <div className="studio">
      <div className="device" role="application" aria-label="Meridian consultations">
        <div className="device-screen">
          <StatusBar light={hideStatus} />
          <Stack />
          <TabBar />
        </div>
        {toast && <div className="toast">{toast}</div>}
        <div className="home-indicator" />
      </div>
    </div>
  )
}

export default function App() {
  return (
    <AppState>
      <Shell />
    </AppState>
  )
}
