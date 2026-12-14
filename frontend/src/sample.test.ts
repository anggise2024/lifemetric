import { describe, expect, it } from 'vitest'
import { formatDuration, formatRupiah, sampleCashFlow, TODAY_BUDGET } from './sample'

describe('dashboard preview', () => {
  it('formats rupiah and durations for the Indonesian interface', () => {
    expect(formatRupiah(85000)).toBe('Rp85.000')
    expect(formatRupiah(-10000)).toBe('−Rp10.000')
    expect(formatDuration(0)).toBe('0m')
    expect(formatDuration(260)).toBe('4j 20m')
  })

  it('keeps the sample expenses, income, and remaining budget consistent', () => {
    const { expense, income } = sampleCashFlow()
    expect(expense).toBe(85000)
    expect(income).toBe(200000)
    expect(TODAY_BUDGET - expense).toBe(65000)
  })
})
