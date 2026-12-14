import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import {
  ArrowDownLeft, ArrowUpRight, CalendarDays, ChartNoAxesColumnIncreasing, ChevronRight,
  Clock3, House, ListPlus, Moon, Plus, Settings, Sun, Timer, Wallet, WifiOff, X,
} from 'lucide-react'
import { Dashboard } from './Dashboard'
import { Finance, Planner, Reports, SettingsPage, Tracker } from './Modules'

const navigation = [
  { href: '/', label: 'Ringkasan', icon: House },
  { href: '/planner', label: 'Agenda', icon: CalendarDays },
  { href: '/tracker', label: 'Pelacak', icon: Timer },
  { href: '/finance', label: 'Keuangan', icon: Wallet },
  { href: '/reports', label: 'Laporan', icon: ChartNoAxesColumnIncreasing },
] as const

const quickLinks = [
  { href: '/planner', label: 'Tugas', icon: ListPlus, tone: '' },
  { href: '/tracker', label: 'Aktivitas', icon: Clock3, tone: 'blue' },
  { href: '/finance?jenis=pengeluaran', label: 'Pengeluaran', icon: ArrowUpRight, tone: 'amber' },
  { href: '/finance?jenis=pemasukan', label: 'Pemasukan', icon: ArrowDownLeft, tone: 'green' },
] as const

const THEME_KEY = 'lifemetric.theme'

function initialTheme(): 'light' | 'dark' {
  try {
    const theme = localStorage.getItem(THEME_KEY)
    if (theme === 'light' || theme === 'dark') return theme
  } catch {
    // The system preference still works when browser storage is unavailable.
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function Brand({ mobile = false }: { mobile?: boolean }) {
  return <Link className={`brand${mobile ? ' mobile-brand' : ''}`} to="/"><img src={`${import.meta.env.BASE_URL}icon.svg`} alt="" width="36" height="36" />LifeMetric</Link>
}

function PrimaryLinks() {
  return navigation.map(({ href, label, icon: Icon }) => (
    <NavLink key={href} className="nav-link" to={href} end={href === '/'}>
      <Icon size={19} strokeWidth={1.85} aria-hidden="true" /><span>{label}</span><span className="nav-indicator" />
    </NavLink>
  ))
}

export function App() {
  const { pathname } = useLocation()
  const [theme, setTheme] = useState(initialTheme)
  const [online, setOnline] = useState(navigator.onLine)
  const dialog = useRef<HTMLDialogElement>(null)
  const themeColor = theme === 'dark' ? '#171424' : '#f7f7fb'
  const pageName = navigation.find(({ href }) => href === pathname)?.label ?? 'Pengaturan'
  const ThemeIcon = theme === 'dark' ? Sun : Moon
  const themeLabel = theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try {
      localStorage.setItem(THEME_KEY, next)
    } catch {
      // The theme remains usable for the current visit.
    }
  }

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColor)
  }, [theme, themeColor])

  useEffect(() => {
    document.title = `LifeMetric · ${pageName}`
    window.scrollTo(0, 0)
  }, [pageName])

  useEffect(() => {
    const update = () => setOnline(navigator.onLine)
    window.addEventListener('online', update)
    window.addEventListener('offline', update)
    return () => {
      window.removeEventListener('online', update)
      window.removeEventListener('offline', update)
    }
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content" onClick={(event) => {
        event.preventDefault()
        document.getElementById('main-content')?.focus()
      }}>Lewati ke konten</a>
      <aside className="sidebar">
        <Brand />
        <p className="rail-label" id="menu-label">Ruang pribadi</p>
        <nav className="side-nav" aria-labelledby="menu-label"><PrimaryLinks /></nav>
        <div className="side-bottom">
          <NavLink className="nav-link" to="/settings"><Settings size={19} strokeWidth={1.85} aria-hidden="true" /> Pengaturan</NavLink>
          <div className="sidebar-footer">
            <Link className="account-link" to="/settings" aria-label="Pengaturan profil demo">
              <span className="avatar" aria-hidden="true">DP</span>
              <span className="account-details"><strong>Dimas Pratama</strong><small>Profil demo</small></span>
            </Link>
          </div>
        </div>
      </aside>

      <div className="app-body">
        <header className="topbar">
          <Brand mobile />
          <div className="breadcrumb" aria-label="Lokasi halaman">
            <House size={15} aria-hidden="true" /><span>Ruang pribadi</span><ChevronRight size={13} aria-hidden="true" /><strong>{pageName}</strong>
          </div>
          <div className="top-actions">
            <button type="button" className="icon-button" aria-label={themeLabel} title={themeLabel} onClick={toggleTheme}>
              <ThemeIcon size={17} aria-hidden="true" />
            </button>
            <button type="button" className="button primary" onClick={() => dialog.current?.showModal()}>
              <Plus size={17} aria-hidden="true" /> Tambah cepat
            </button>
            <Link className="avatar small profile-shortcut" to="/settings" aria-label="Pengaturan profil demo">DP</Link>
            <Link className="icon-button mobile-settings" to="/settings" aria-label="Pengaturan"><Settings size={18} aria-hidden="true" /></Link>
          </div>
        </header>

        <main className="main" id="main-content" tabIndex={-1}>
          {!online && <p className="status-banner" role="status"><WifiOff size={16} aria-hidden="true" /> Anda sedang offline. Tampilan aplikasi tetap tersedia.</p>}
          <Routes>
            <Route index element={<Dashboard />} />
            <Route path="planner" element={<Planner />} />
            <Route path="tracker" element={<Tracker />} />
            <Route path="finance" element={<Finance />} />
            <Route path="reports" element={<Reports />} />
            <Route path="settings" element={<SettingsPage theme={theme} onToggleTheme={toggleTheme} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>

      <nav className="mobile-nav" aria-label="Navigasi utama"><PrimaryLinks /></nav>

      <dialog ref={dialog} aria-labelledby="quick-title">
        <div className="dialog-inner">
          <header className="card-header">
            <div><h2 id="quick-title">Tambah cepat</h2><p>Buka pratinjau modul pencatatan.</p></div>
            <form method="dialog"><button type="submit" className="icon-button" aria-label="Tutup"><X size={18} aria-hidden="true" /></button></form>
          </header>
          <div className="dialog-choices">
            {quickLinks.map(({ href, label, icon: Icon, tone }) => (
              <Link key={label} className="dialog-choice" to={href} onClick={() => dialog.current?.close()}>
                <span className={`tile-icon ${tone}`}><Icon size={17} aria-hidden="true" /></span>{label}<ChevronRight size={15} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </dialog>
    </>
  )
}
