import { expect, test } from '@playwright/test'

test('desktop dashboard switches report periods and navigates from quick add', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Selamat datang, Dimas!' })).toBeVisible()
  await expect(page.getByRole('navigation', { name: 'Ruang pribadi' })).toBeVisible()
  await expect(page.getByText('Rp65.000')).toBeVisible()
  await page.getByRole('button', { name: 'Bulan' }).click()
  await expect(page.getByText('Waktu produktif per minggu')).toBeVisible()
  await page.getByRole('button', { name: 'Tambah cepat' }).click()
  const dialog = page.getByRole('dialog', { name: 'Tambah cepat' })
  await expect(dialog).toBeVisible()
  await dialog.getByRole('link', { name: 'Pemasukan' }).click()
  await expect(dialog).not.toBeVisible()
  await expect(page.getByText('Pemasukan proyek')).toBeVisible()
  await expect(page.getByText('Kebutuhan harian')).not.toBeVisible()
  await page.getByRole('link', { name: 'Anggaran' }).click()
  await expect(page.getByRole('progressbar', { name: 'Anggaran terpakai' })).toHaveAttribute('value', '85000')
})

test('mobile navigation fits and the theme persists', async ({ page }) => {
  for (const width of [360, 768]) {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/')
    await expect(page.getByRole('navigation', { name: 'Navigasi utama' })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
  }

  await page.getByRole('navigation', { name: 'Navigasi utama' }).getByRole('link', { name: 'Agenda' }).click()
  await expect(page.getByRole('heading', { name: 'Agenda', exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Aktifkan mode gelap' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
})

test('the installed service worker serves the app shell offline and excludes the API', async ({ page, context }) => {
  await page.goto('/')
  await page.evaluate(async () => { await navigator.serviceWorker.ready })
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true)
  await context.setOffline(true)
  await page.goto('/reports')
  await expect(page.getByRole('heading', { name: 'Laporan', exact: true })).toBeVisible()
  await expect(page.getByText('Anda sedang offline.')).toBeVisible()
  const cachedApi = await page.evaluate(async () => Boolean(await caches.match('/api/v1/health')))
  expect(cachedApi).toBe(false)
})
