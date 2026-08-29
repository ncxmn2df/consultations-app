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
  PaymentScreen,
  PreConsultScreen,
  ScheduleScreen,
  SearchScreen,
  SuccessScreen,
  VideoScreen,
  WaitingScreen,
} from './screens'
import { CheckinScreen, PrepScreen, ReadyScreen, TakenScreen } from './clinic'
import { DiscoveryScreen, LocationScreen, SplashScreen } from './onboarding'
import { AppState, useApp } from './state'
import { asset } from './asset'
import { viewMotion } from './motion'
import { StatusBar } from './ui'

const TABS = [
  { id: 'home' as const, label: 'Home', src: asset('/icons/tab-home-muted.svg'), srcOn: asset('/icons/tab-home.svg') },
  { id: 'search' as const, label: 'Search', src: asset('/icons/tab-search.svg') },
  { id: 'appointments' as const, label: 'Visits', src: asset('/icons/tab-visits.svg') },
  { id: 'alerts' as const, label: 'Records', src: asset('/icons/tab-alerts.svg') },
  { id: 'account' as const, label: 'You', src: asset('/icons/tab-you.svg') },
]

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
  if (stack[stack.length - 1].name !== 'tabs') return null
  const idx = TABS.findIndex((t) => t.id === tab)
  return (
    <nav className="tabbar" aria-label="Primary">
      <span className="tab-indicator" style={{ transform: `translateX(${idx * 100}%)` }} aria-hidden>
        <i />
      </span>
      {TABS.map((it) => {
        const on = tab === it.id
        return (
          <button
            key={it.id}
            className={`tab ${on ? 'active' : ''}`}
            onClick={() => setTab(it.id)}
            aria-current={on ? 'page' : undefined}
            aria-label={it.label}
          >
            <img src={on && 'srcOn' in it && it.srcOn ? it.srcOn : it.src} alt="" width={23} height={23} />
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
  const key = top.name === 'tabs' || top.name === 'splash' || top.name === 'onboard' || top.name === 'location'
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
