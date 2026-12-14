import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight, CalendarDays, Check, CircleCheck, Clock3, FlaskConical, Play,
  Plus, Sparkles, Target, Wallet, type LucideIcon,
} from 'lucide-react'
import {
  formatDuration, formatRupiah, sampleCashFlow, sampleCharts, sampleTasks, sampleTransactions,
  TODAY_BUDGET, TODAY_PRODUCTIVE, TODAY_TARGET, type Period,
} from './sample'

const dateFormat = new Intl.DateTimeFormat('id-ID', {
  dateStyle: 'full', timeZone: 'Asia/Jakarta',
})

export function PreviewLabel() {
  return <span className="preview-label"><FlaskConical size={14} aria-hidden="true" /> Data contoh</span>
}

export function PageHeading({ title, description, children }: { title: string; description: string; children?: ReactNode }) {
  return (
    <header className="welcome">
      <div>
        {children}
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <PreviewLabel />
    </header>
  )
}

export function CardHeading({ title, description, children }: { title: string; description: string; children?: ReactNode }) {
  return (
    <header className="card-header">
      <div><h2>{title}</h2><p>{description}</p></div>
      {children}
    </header>
  )
}

function Metric({ title, value, note, tone = '', icon: Icon }: {
  title: string; value: string; note: string; tone?: string; icon: LucideIcon
}) {
  return (
    <article className="card metric">
      <h2 className="metric-label"><span className={`tile-icon ${tone}`}><Icon size={17} aria-hidden="true" /></span>{title}</h2>
      <strong className="metric-value">{value}</strong>
      <span className="metric-note">{note}</span>
    </article>
  )
}

export function ActivityChart() {
  const [period, setPeriod] = useState<Period>('week')
  const chart = sampleCharts[period]
  const step = period === 'week' ? 120 : 480
  const highestTick = step * 4
  const total = chart.minutes.reduce<number>((sum, value) => sum + value, 0)

  return (
    <section className="card section-card">
      <CardHeading title="Aktivitas produktif" description={chart.description}>
        <div className="period-control" role="group" aria-label="Periode aktivitas">
          <button type="button" aria-pressed={period === 'week'} onClick={() => setPeriod('week')}>Minggu</button>
          <button type="button" aria-pressed={period === 'month'} onClick={() => setPeriod('month')}>Bulan</button>
        </div>
      </CardHeading>
      <div className="chart-summary" aria-live="polite">
        <strong className="total-value">{formatDuration(total)}</strong>
        <span className="trend" aria-label={`${chart.trend} dibanding periode sebelumnya`}><ArrowUpRight size={13} aria-hidden="true" />{chart.trend}</span>
      </div>
      <div className="chart" aria-hidden="true">
        <div className="y-axis">{[4, 3, 2, 1, 0].map((tick) => <span key={tick}>{tick * step / 60}j</span>)}</div>
        <div className="plot">
          <div className="bars">
            {chart.minutes.map((value, index) => (
              <div className="bar-column" key={chart.labels[index]} title={`${chart.labels[index]}: ${formatDuration(value)}`}>
                <span className={`bar${index === chart.highlight ? ' is-highlight' : ''}`} style={{ height: `${value / highestTick * 100}%` }} />
              </div>
            ))}
          </div>
          <div className="x-axis">{chart.labels.map((label, index) => <span className={index === chart.highlight ? 'axis-highlight' : ''} key={label}>{label}</span>)}</div>
        </div>
      </div>
      <ul className="sr-only" aria-label="Nilai grafik">
        {chart.minutes.map((value, index) => <li key={chart.labels[index]}>{chart.labels[index]} {formatDuration(value)}</li>)}
      </ul>
    </section>
  )
}

export function AgendaCard({ link = false }: { link?: boolean }) {
  return (
    <section className="card section-card">
      <CardHeading title="Agenda hari ini" description={`${sampleTasks.filter((task) => task.state === 'done').length} dari ${sampleTasks.length} agenda selesai`}>
        {link && <Link className="text-link" to="/planner">Lihat agenda</Link>}
      </CardHeading>
      <ul className="agenda">
        {sampleTasks.map(({ title, time, category, tone, icon: Icon, status, state }) => (
          <li key={title}>
            <span className={`agenda-icon ${tone}`}><Icon size={16} aria-hidden="true" /></span>
            <div><span className="agenda-name">{title}</span><span className="agenda-time">{time} · {category}</span></div>
            <span className={`task-state ${state}`}>{state === 'done' && <Check size={11} aria-hidden="true" />}{status}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function TransactionsCard({ link = false, kind }: { link?: boolean; kind?: 'pengeluaran' | 'pemasukan' }) {
  const transactions = kind ? sampleTransactions.filter(({ amount }) => kind === 'pemasukan' ? amount > 0 : amount < 0) : sampleTransactions
  return (
    <section className="card section-card transaction-card">
      <CardHeading title="Transaksi terbaru" description={kind === 'pemasukan' ? 'Pemasukan hari ini' : kind === 'pengeluaran' ? 'Pengeluaran hari ini' : 'Pemasukan dan pengeluaran hari ini'}>
        {link && <Link className="text-link" to="/finance">Lihat transaksi</Link>}
      </CardHeading>
      <ul className="agenda">
        {transactions.map(({ title, time, wallet, amount, tone, icon: Icon }) => (
          <li key={title}>
            <span className={`agenda-icon ${tone}`}><Icon size={16} aria-hidden="true" /></span>
            <div><span className="agenda-name">{title}</span><span className="agenda-time">{time} · {wallet}</span></div>
            <span className={`transaction-amount${amount > 0 ? ' income' : ''}`}>{amount > 0 ? '+' : ''}{formatRupiah(amount)}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Dashboard() {
  const { expense } = sampleCashFlow()
  const done = sampleTasks.filter((task) => task.state === 'done').length
  const percent = Math.round(TODAY_PRODUCTIVE / TODAY_TARGET * 100)

  return (
    <>
      <PageHeading title="Selamat datang, Dimas!" description="Pantau waktu, tugas, dan keuangan Anda dari satu tempat.">
        <div className="date-caption"><CalendarDays size={15} aria-hidden="true" />{dateFormat.format(new Date())}</div>
      </PageHeading>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <span className="hero-kicker"><Sparkles size={14} aria-hidden="true" /> Fokus hari ini</span>
          <h2 id="hero-title">Waktunya untuk fokus.</h2>
          <p>Satu sesi untuk hal yang ingin Anda tuntaskan hari ini.</p>
          <Link className="button hero-button" to="/tracker"><Play size={15} fill="currentColor" aria-hidden="true" /> Buka pelacak</Link>
        </div>
        <div className="hero-visual">
          <span className="orbit" /><span className="orbit two" /><span className="orbit three" />
          <Sparkles className="hero-sparkle" size={20} aria-hidden="true" />
          <Plus className="hero-sparkle second" size={15} aria-hidden="true" />
          <span className="hero-dot" /><span className="hero-dot second" />
          <div className="hero-ring" role="img" aria-label={`${percent}% target waktu produktif tercapai`}>
            <div className="hero-ring-data" aria-hidden="true">
              <Target size={18} />
              <strong className="hero-value">{percent}%</strong>
              <small>Target harian</small>
            </div>
          </div>
        </div>
      </section>

      <section className="metrics" aria-label="Ringkasan harian">
        <Metric title="Waktu produktif" value={formatDuration(TODAY_PRODUCTIVE)} note={`Target ${formatDuration(TODAY_TARGET)}`} icon={Clock3} />
        <Metric title="Tugas selesai" value={`${done} / ${sampleTasks.length}`} note={`${sampleTasks.length - done} tugas tersisa`} tone="blue" icon={CircleCheck} />
        <Metric title="Pengeluaran" value={formatRupiah(expense)} note="Total hari ini" tone="amber" icon={Wallet} />
        <Metric title="Sisa anggaran" value={formatRupiah(TODAY_BUDGET - expense)} note={`Dari ${formatRupiah(TODAY_BUDGET)}`} tone="green" icon={Target} />
      </section>

      <div className="dashboard-grid"><ActivityChart /><AgendaCard link /></div>
      <TransactionsCard link />
    </>
  )
}
