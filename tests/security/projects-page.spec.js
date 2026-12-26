import { expect, test } from '@playwright/test'
import { featuredProjects, projects } from '../../src/data/projects.js'

const SITE = 'https://portfolio-pied-ten-84.vercel.app/'

test('home shows a selection and leads to all projects', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.project-card')).toHaveCount(featuredProjects.length)
  const kinds = new Set(featuredProjects.map(project => project.kind))
  expect(kinds.has('professional') && kinds.has('personal')).toBe(true)
  await page.getByRole('link', { name: `See all projects (${projects.length})` }).click()
  await expect(page).toHaveURL(/\/projects\/$/)
  await expect(page.locator('.project-card')).toHaveCount(projects.length)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText("What I've built so far...")
})

test('projects page filters, and keeps the language and theme chosen on the home page', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' })
  await page.goto('/')
  await page.getByRole('button', { name: 'ID', exact: true }).click()
  await page.getByRole('button', { name: 'Ganti ke tema terang' }).click()
  await page.goto('/projects/')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await expect(page).toHaveTitle('Proyek | Harits Achmad Fauzan')
  await page.getByRole('button', { name: 'Eksperimen AI' }).click()
  await expect(page.locator('.project-card')).toHaveCount(projects.filter(project => project.category === 'ai-experimentation').length)
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  expect(overflow).toBe(0)
})

test('navigation from the projects page returns to the home sections', async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/projects/')
  if (isMobile) await page.locator('.menu-toggle').click()
  const menu = page.locator(isMobile ? '#mobile-menu' : '.nav-links')
  await expect(menu.getByRole('link', { name: 'Projects' })).toHaveAttribute('aria-current', 'page')
  await menu.getByRole('link', { name: 'Services' }).click()
  await expect(page).toHaveURL(/\/#services$/)
  await expect(page.locator('#services-title')).toBeInViewport()
})

test('older links to a card on the home page still open that card', async ({ page }) => {
  await page.goto('/#project-7')
  await expect(page).toHaveURL(/\/projects\/#project-7$/)
  await expect(page.locator('#project-7')).toBeFocused()
})

test('projects page has its own canonical address and description', async ({ page }) => {
  await page.goto('/projects/')
  await expect(page).toHaveTitle('Projects | Harits Achmad Fauzan')
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE}projects/`)
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', `${SITE}projects/`)
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /^Office, personal, and academic projects/)
})
