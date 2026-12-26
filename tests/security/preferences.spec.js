import { expect, test } from '@playwright/test'
import { experience, story } from '../../src/data/experience.js'
import { projects } from '../../src/data/projects.js'
import { specs } from '../../src/data/specs.js'

const html = page => page.locator('html')
const stored = (page, key) => page.evaluate(name => localStorage.getItem(name), key)

for (const device of ['light', 'dark']) {
  const other = device === 'light' ? 'dark' : 'light'
  test(`a ${device} device starts ${device}, and the toggle is remembered`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: device })
    await page.goto('/')
    await expect(html(page)).toHaveAttribute('data-theme', device)
    expect(await stored(page, 'portfolio_theme')).toBeNull()

    await page.getByRole('button', { name: `Switch to ${other} theme` }).click()
    await expect(html(page)).toHaveAttribute('data-theme', other)
    await page.reload()
    await expect(html(page)).toHaveAttribute('data-theme', other)
    await expect(html(page)).toHaveCSS('color-scheme', other)

    // Going back to the device's own theme follows the device again.
    await page.getByRole('button', { name: `Switch to ${device} theme` }).click()
    expect(await stored(page, 'portfolio_theme')).toBeNull()
    await page.emulateMedia({ colorScheme: other })
    await expect(html(page)).toHaveAttribute('data-theme', other)
  })
}

test('the theme is set before the application script runs', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.route('**/assets/*.js', route => route.abort())
  await page.goto('/')
  await expect(html(page)).toHaveAttribute('data-theme', 'light')
})

test('theme and language still switch when storage is blocked', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('blocked', 'SecurityError') } })
  })
  await page.goto('/')
  await page.getByRole('button', { name: 'Switch to light theme' }).click()
  await expect(html(page)).toHaveAttribute('data-theme', 'light')
  await page.getByRole('button', { name: 'ID', exact: true }).click()
  await expect(html(page)).toHaveAttribute('lang', 'id')
})

test('the chosen language is remembered, including page metadata', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'ID', exact: true }).click()
  await expect(html(page)).toHaveAttribute('lang', 'id')
  await page.reload()
  await expect(html(page)).toHaveAttribute('lang', 'id')
  await expect(page).toHaveTitle(/Pengembang Perangkat Lunak/)
  await expect(page.getByRole('button', { name: 'ID', exact: true })).toHaveAttribute('aria-pressed', 'true')
})

test('the current job comes first and publishes only confirmed facts', async ({ page }) => {
  for (const job of experience) expect(job.en.details).toHaveLength(job.id.details.length)
  expect(story.en).toHaveLength(story.id.length)
  await page.goto('/')
  const job = page.locator('#about .timeline-item').first()
  await expect(job).toContainText('Procurement and Logistics Data Officer')
  await expect(job).toContainText('Faculty of Social and Political Sciences, Universitas Indonesia')
  await expect(job).toContainText('December 1, 2026 - Present')
  await page.getByRole('button', { name: 'ID', exact: true }).click()
  await expect(job).toContainText('Pengolah Data Pengadaan dan Logistik')
  await expect(page.locator('body')).not.toContainText(/\bPTT\b|\bPKWTT?\b|23\/02\/2003|Tanggal lahir|Birth date/i)
})

test('every project card says whether it is office, personal, or academic work', async ({ page }) => {
  await page.goto('/projects/')
  for (const project of projects) {
    const label = { professional: 'Office project', personal: 'Personal project', academic: 'Academic project' }[project.kind]
    await expect(page.locator(`#project-${project.id} .project-kind`)).toHaveText(label)
  }
  await expect(page.locator('#project-13').getByRole('link', { name: 'Open the site' })).toHaveAttribute('href', 'https://tandatangan-mu.vercel.app')
})

test('personal projects explain their stack and compatibility in both languages', async ({ page }) => {
  // Every personal project has an entry; office projects publish none.
  const personal = projects.filter(project => project.kind === 'personal').map(project => String(project.id))
  expect(Object.keys(specs).sort()).toEqual(personal.sort())
  for (const rows of Object.values(specs)) {
    expect(rows).toHaveProperty('stack')
    expect(rows).toHaveProperty('platform')
    for (const text of Object.values(rows)) expect(text.en && text.id).toBeTruthy()
  }
  await page.goto('/projects/')
  await expect(page.locator('.project-specs')).toHaveCount(personal.length)
  const card = page.locator('#project-17')
  await expect(card.locator('.project-status')).toContainText('Work in progress')
  await expect(card.locator('dl')).toBeHidden()
  await card.locator('summary').click()
  await expect(card.locator('dl')).toContainText(specs[17].platform.en)
  await page.getByRole('button', { name: 'ID', exact: true }).click()
  await expect(card.locator('dl')).toContainText(specs[17].platform.id)
  await expect(card.locator('.project-status')).toContainText('Masih dikerjakan')
})
