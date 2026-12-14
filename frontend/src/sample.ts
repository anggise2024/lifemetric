import { BriefcaseBusiness, Coffee, Dumbbell, Laptop, ShoppingBag, TrainFront, Wallet } from 'lucide-react'

export const sampleTasks = [
  { title: 'Perencanaan mingguan', time: '08.00–09.00', category: 'Kerja', tone: 'purple', icon: BriefcaseBusiness, status: 'Selesai', state: 'done' },
  { title: 'Sesi belajar fokus', time: '09.30–11.00', category: 'Belajar', tone: 'blue', icon: Laptop, status: 'Selesai', state: 'done' },
  { title: 'Makan siang', time: '12.00–13.00', category: 'Personal', tone: 'amber', icon: Coffee, status: 'Terjadwal', state: '' },
  { title: 'Olahraga sore', time: '16.30–17.30', category: 'Kesehatan', tone: 'green', icon: Dumbbell, status: 'Terjadwal', state: '' },
] as const

export const sampleTransactions = [
  { title: 'Makan dan kopi', time: '11.45', wallet: 'Dompet digital', amount: -45000, tone: 'amber', icon: Coffee },
  { title: 'Transportasi', time: '08.10', wallet: 'Tunai', amount: -15000, tone: 'blue', icon: TrainFront },
  { title: 'Kebutuhan harian', time: '07.30', wallet: 'Dompet digital', amount: -25000, tone: 'purple', icon: ShoppingBag },
  { title: 'Pemasukan proyek', time: '07.00', wallet: 'Rekening bank', amount: 200000, tone: 'green', icon: Wallet },
] as const

export type Period = 'week' | 'month'

export const sampleCharts = {
  week: {
    labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
    minutes: [260, 207, 284, 232, 306, 133, 88],
    highlight: 4,
    trend: '+12%',
    description: 'Waktu produktif per hari',
  },
  month: {
    labels: ['Minggu 1', 'Minggu 2', 'Minggu 3', 'Minggu 4'],
    minutes: [1510, 1440, 1680, 1260],
    highlight: 2,
    trend: '+8%',
    description: 'Waktu produktif per minggu',
  },
} as const

export const TODAY_PRODUCTIVE = 260
export const TODAY_TARGET = 360
export const TODAY_BUDGET = 150000

export function formatDuration(minutes: number) {
  const hours = Math.floor(minutes / 60)
  const remainder = minutes % 60
  return [hours ? `${hours}j` : '', remainder || !hours ? `${remainder}m` : ''].filter(Boolean).join(' ')
}

const rupiah = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 })

export function formatRupiah(amount: number) {
  return `${amount < 0 ? '−' : ''}Rp${rupiah.format(Math.abs(amount))}`
}

export function sampleCashFlow() {
  return sampleTransactions.reduce((cash, transaction) => {
    if (transaction.amount < 0) cash.expense -= transaction.amount
    else cash.income += transaction.amount
    return cash
  }, { expense: 0, income: 0 })
}
