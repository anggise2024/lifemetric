import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Moon, Play, Sun } from 'lucide-react'
import { ActivityChart, AgendaCard, CardHeading, PageHeading, TransactionsCard } from './Dashboard'
import { formatRupiah, sampleCashFlow, TODAY_BUDGET } from './sample'

export function Planner() {
  return (
    <>
      <PageHeading title="Agenda" description="Lihat susunan tugas dan blok waktu dalam sehari." />
      <div className="module-grid"><AgendaCard /></div>
    </>
  )
}

export function Tracker() {
  return (
    <>
      <PageHeading title="Pelacak waktu" description="Lihat tampilan sesi fokus sebelum pencatatan waktu tersedia." />
      <section className="card section-card module-panel">
        <CardHeading title="Sesi fokus" description="Pratinjau timer" />
        <div className="timer-panel">
          <strong className="timer-number" aria-label="0 jam 0 menit 0 detik">00:00:00</strong>
          <span className="hero-kicker preview-timer-label"><Play size={13} aria-hidden="true" /> Siap mulai</span>
          <p className="subtle">Timer aktif setelah modul pencatatan waktu tersedia.</p>
        </div>
      </section>
    </>
  )
}

const financeTabs = [
  { key: 'transaksi', label: 'Transaksi' },
  { key: 'dompet', label: 'Dompet' },
  { key: 'anggaran', label: 'Anggaran' },
] as const

function BudgetCard() {
  const { expense } = sampleCashFlow()

  return (
    <section className="card section-card">
      <CardHeading title="Anggaran harian" description="Pengeluaran dibanding batas harian" />
      <div className="budget-amounts"><strong>{formatRupiah(expense)}</strong><span className="subtle">dari {formatRupiah(TODAY_BUDGET)}</span></div>
      <progress className="budget-meter" max={TODAY_BUDGET} value={expense} aria-label="Anggaran terpakai" />
      <p className="subtle">Sisa {formatRupiah(TODAY_BUDGET - expense)}</p>
    </section>
  )
}

export function Finance() {
  const [params] = useSearchParams()
  const tab = financeTabs.find(({ key }) => key === params.get('tab'))?.key ?? 'transaksi'
  const type = params.get('jenis')
  const kind = type === 'pemasukan' || type === 'pengeluaran' ? type : undefined

  return (
    <>
      <PageHeading title="Keuangan" description="Tinjau transaksi, saldo dompet, dan penggunaan anggaran." />
      <nav className="period-control finance-period" aria-label="Menu keuangan">
        {financeTabs.map(({ key, label }) => <Link key={key} to={`?tab=${key}`} aria-current={tab === key ? 'page' : undefined}>{label}</Link>)}
      </nav>
      <div className="module-grid">
        {tab === 'transaksi' && <TransactionsCard kind={kind} />}
        {tab === 'dompet' && (
          <section className="card section-card">
            <CardHeading title="Dompet" description="Saldo contoh dalam rupiah" />
            <div className="wallet-list">
              {[['Rekening bank', 1250000], ['Dompet digital', 175000], ['Tunai', 85000]].map(([label, value]) => (
                <div className="wallet-row" key={label}><span>{label}</span><strong>{formatRupiah(Number(value))}</strong></div>
              ))}
            </div>
          </section>
        )}
        {tab === 'anggaran' && <BudgetCard />}
      </div>
    </>
  )
}

export function Reports() {
  return (
    <>
      <PageHeading title="Laporan" description="Bandingkan penggunaan waktu dan anggaran berdasarkan periode." />
      <div className="module-grid"><ActivityChart /><BudgetCard /></div>
    </>
  )
}

const healthMessages = {
  checking: 'Memeriksa koneksi…',
  healthy: 'API dan basis data terhubung.',
  unavailable: 'API atau basis data belum dapat dijangkau.',
}

const pagesDemo = import.meta.env.MODE === 'pages'

export function SettingsPage({ theme, onToggleTheme }: { theme: 'light' | 'dark'; onToggleTheme: () => void }) {
  const [health, setHealth] = useState<keyof typeof healthMessages>('checking')
  const [request, setRequest] = useState(0)

  useEffect(() => {
    if (pagesDemo) return

    const controller = new AbortController()
    void fetch('/api/v1/health', {
      signal: AbortSignal.any([controller.signal, AbortSignal.timeout(5000)]),
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    }).then(async (response) => {
      const body: unknown = response.ok ? await response.json() : null
      if (controller.signal.aborted) return
      setHealth(body && typeof body === 'object' && 'status' in body && body.status === 'ok' ? 'healthy' : 'unavailable')
    }).catch(() => {
      if (!controller.signal.aborted) setHealth('unavailable')
    })
    return () => controller.abort()
  }, [request])

  return (
    <>
      <PageHeading title="Pengaturan" description="Atur tampilan dan periksa koneksi aplikasi." />
      <section className="card section-card module-panel">
        <CardHeading title="Preferensi" description="Tampilan LifeMetric pada perangkat ini" />
        <div className="setting-row">
          <div><h3>Tema</h3><p className="subtle">Mode {theme === 'dark' ? 'gelap' : 'terang'}</p></div>
          <button className="button" type="button" onClick={onToggleTheme}>
            {theme === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
            {theme === 'dark' ? 'Mode terang' : 'Mode gelap'}
          </button>
        </div>
        <div className="setting-row">
          <div><h3>Bahasa dan zona waktu</h3><p className="subtle">Indonesia · Asia/Jakarta · IDR</p></div>
        </div>
        <div className="setting-row">
          <div><h3>Koneksi backend</h3><p className="subtle" role="status">{pagesDemo ? 'Demo GitHub Pages berjalan dengan data contoh.' : healthMessages[health]}</p></div>
          {!pagesDemo && <button className="button" type="button" onClick={() => { setHealth('checking'); setRequest((previous) => previous + 1) }}>Cek lagi</button>}
        </div>
      </section>
    </>
  )
}
