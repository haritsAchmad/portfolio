import { expect, test } from '@playwright/test'
import { handleAnalytics } from '../../api/analytics.js'
import { handleVisits } from '../../api/visits.js'
import { parseVisits } from '../../src/visits.js'

const database = (rows = []) => {
  const calls = []
  const sql = (strings, ...values) => {
    calls.push({ text: strings.join('?'), values })
    return Promise.resolve(rows)
  }
  return { calls, connect: () => sql }
}

const get = (path = '/api/visits') => new Request(`http://localhost${path}`)
const post = (headers = {}, body = {}) => new Request('http://localhost/api/analytics', {
  method: 'POST', headers, body: JSON.stringify({ event_name: 'page_view', path: '/', ...body }),
})
const storedMetadata = db => JSON.parse(db.calls[0].values[5])

test('the country comes from the hosting provider only, and no IP address is stored', async () => {
  const db = database()
  const response = await handleAnalytics(post(
    { 'x-vercel-ip-country': 'ID', 'x-forwarded-for': '203.0.113.7', 'x-real-ip': '203.0.113.7', 'x-vercel-ip-city': 'Bogor' },
    { metadata: { device: 'mobile', country: 'US' } },
  ), db.connect)
  expect(response.status).toBe(204)
  expect(storedMetadata(db)).toEqual({ device: 'mobile', country: 'ID' })
  expect(JSON.stringify(db.calls)).not.toMatch(/203\.0\.113\.7|Bogor/)

  for (const country of ['id', 'IDN', '1D', '<script>', '']) {
    const other = database()
    await handleAnalytics(post({ 'x-vercel-ip-country': country }), other.connect)
    expect(storedMetadata(other), country).toEqual({})
  }
})

test('page views sent from another website are refused before the database', async () => {
  const db = database()
  for (const site of ['cross-site', 'same-site', 'none']) {
    expect((await handleAnalytics(post({ 'sec-fetch-site': site }), db.connect)).status, site).toBe(403)
  }
  expect(db.calls).toHaveLength(0)
  expect((await handleAnalytics(post({ 'sec-fetch-site': 'same-origin' }), db.connect)).status).toBe(204)
})

test('totals are summed, sorted, cached, and limited to country codes', async () => {
  const db = database([
    { country: 'SG', visits: 2 }, { country: null, visits: 40 }, { country: 'ID', visits: '15' },
    { country: 'JP', visits: 2 }, { country: '<b>', visits: 1 },
  ])
  const response = await handleVisits(get(), db.connect)
  expect(response.status).toBe(200)
  expect(await response.json()).toEqual({
    total: 60,
    countries: [{ code: 'ID', visits: 15 }, { code: 'JP', visits: 2 }, { code: 'SG', visits: 2 }],
  })
  expect(response.headers.get('cache-control')).toMatch(/s-maxage=3600/)
  // One aggregate query; no per-visit column is read.
  expect(db.calls).toHaveLength(1)
  expect(db.calls[0].text).toMatch(/GROUP BY/)
  expect(db.calls[0].text).not.toMatch(/session_id|referrer|visitor_id/)
})

test('cache-busting query strings never reach the database', async () => {
  const db = database()
  const response = await handleVisits(get('/api/visits?x=1'), db.connect)
  expect(response.status).toBe(400)
  expect(response.headers.get('cache-control')).toBe('no-store')
  expect(db.calls).toHaveLength(0)
})

test('a missing or failing database gives a generic error that is not cached', async () => {
  const missing = await handleVisits(get(), () => null)
  expect(missing.status).toBe(503)
  const failing = await handleVisits(get(), () => () => Promise.reject(new Error('password for neondb_owner')))
  expect(failing.status).toBe(500)
  expect(failing.headers.get('cache-control')).toBe('no-store')
  expect(await failing.text()).toBe('{"error":"Failed to read visit totals."}')
})

test('the footer ignores malformed totals', () => {
  for (const data of [null, {}, { total: 0, countries: [] }, { total: '9', countries: [] }, { total: 9 }]) expect(parseVisits(data)).toBeNull()
  expect(parseVisits({ total: 9, countries: [{ code: 'ID', visits: 3 }, { code: 'x', visits: 1 }, { code: 'SG', visits: -1 }, null] }))
    .toEqual({ total: 9, countries: [{ code: 'ID', visits: 3 }] })
})

const showVisits = (page, body) => page.route('**/api/visits', route => route.fulfill({ json: body }))

test('the footer shows flags, names, and totals in the active language', async ({ page }) => {
  await showVisits(page, { total: 1234, countries: [{ code: 'ID', visits: 1000 }, { code: 'JP', visits: 7 }, { code: 'QQ', visits: 1 }] })
  await page.goto('/')
  const visits = page.locator('.visits')
  await expect(visits).toContainText('1,234 visits so far')
  await expect(visits.getByRole('listitem')).toHaveCount(3)
  await expect(visits).toContainText('Japan')
  await visits.scrollIntoViewIfNeeded()
  const flag = visits.locator('img[src="/flags/id.svg"]')
  await expect.poll(() => flag.evaluate(image => image.complete && image.naturalWidth > 0)).toBe(true)
  await page.getByRole('button', { name: 'ID', exact: true }).click()
  await expect(visits).toContainText('1.234 kunjungan sejauh ini')
  await expect(visits).toContainText('Jepang')
})

test('a long country list is shortened', async ({ page }) => {
  const codes = ['ID', 'SG', 'MY', 'JP', 'US', 'GB', 'DE', 'FR', 'NL', 'AU', 'IN', 'KR', 'BR', 'CA']
  await showVisits(page, { total: 14, countries: codes.map(code => ({ code, visits: 1 })) })
  await page.goto('/')
  await expect(page.locator('.visits img')).toHaveCount(12)
  await expect(page.locator('.visits')).toContainText('+2 more countries')
})

test('the footer stays complete when the totals are unavailable', async ({ page }) => {
  await page.route('**/api/visits', route => route.fulfill({ status: 500, body: '' }))
  await page.goto('/')
  await expect(page.locator('.footer')).toContainText('All rights reserved.')
  await expect(page.locator('.visits')).toHaveCount(0)
})
