// Writes the two ATS-friendly CVs to public/. Run with: npm run cv
// One column, standard headings, real text, no icons, tables, or images.
import { chromium } from '@playwright/test'
import { certificates } from '../src/data/certificates.js'
import { cv, cvFiles, cvProjectIds } from '../src/data/cv.js'
import { experience } from '../src/data/experience.js'
import { skills } from '../src/data/profile.js'
import { projects } from '../src/data/projects.js'

const escape = (text) => String(text).replace(/[&<>"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char])
  // A hyphen at the end of a line can be lost when a parser joins the lines.
  .replace(/\w+(?:-\w+)+/g, '<span class="whole">$&</span>')
const list = (items) => `<ul>${items.map((item) => `<li>${escape(item)}</li>`).join('')}</ul>`
const link = (address) => `<a href="https://${address}">${address}</a>`
// "December 1, 2026" and "1 Desember 2026" become month and year.
const monthYear = (date) => date.replace(/([A-Za-z]+) \d{1,2}, (\d{4})/g, '$1 $2').replace(/\b\d{1,2} ([A-Za-z]+ \d{4})/g, '$1')

export const cvHtml = (locale) => {
  const text = cv[locale]
  const section = (key, body) => `<section><h2>${text.headings[key]}</h2>${body}</section>`

  const jobs = experience.map((job) => {
    const item = job[locale]
    return `<article><h3>${escape(item.role.replace(/, (completed|selesai)\)/, ')'))}</h3>
      <p>${escape([item.company, item.unit].filter(Boolean).join(', '))} | ${text.places[job.key]}</p>
      <p>${escape(monthYear(item.date))}</p>${list(item.details)}</article>`
  })
  const work = cvProjectIds.map((id) => {
    const project = projects.find((item) => item.id === id)
    const item = locale === 'en' ? { ...project, ...project.en } : project
    const address = (project.siteUrl ?? project.repositoryUrl)?.replace('https://', '')
    return `<article><h3>${escape(project.title)}</h3>
      <p>${escape(item.description)}</p>
      <p>${text.technologies}: ${escape(project.techStack.join(', '))}${address ? ` | ${link(address)}` : ''}</p>
      ${list(item.features.slice(0, 2))}</article>`
  })
  const awards = certificates.map((certificate) => {
    const item = certificate[locale]
    return `<article><h3>${escape(item.name)}</h3><p>${escape(item.badge.replace(' · ', ', '))} | ${escape(item.facts.map((fact) => fact.join(': ')).join(' | '))}</p>
      <p>${escape(item.items.join('; '))}</p></article>`
  })
  const school = text.education

  return `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><title>${text.documentTitle}</title><style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font: 9.7pt/1.34 Arial, "Liberation Sans", sans-serif; color: #000; font-variant-ligatures: none; hyphens: none; }
    h1 { font-size: 18pt; line-height: 1.2; }
    h2 { font-size: 11.5pt; margin: 9pt 0 4pt; padding-bottom: 1.5pt; border-bottom: 0.75pt solid #000; text-transform: none; break-after: avoid; }
    h3 { font-size: 10.5pt; break-after: avoid; }
    article { margin-bottom: 6pt; break-inside: avoid; }
    ul { padding-left: 13pt; margin-top: 1.5pt; }
    .whole, a { white-space: nowrap; }
    a { color: #000; text-decoration: none; }
    .title { font-size: 11pt; font-weight: 700; margin-bottom: 2pt; }
  </style></head><body>
    <h1>Harits Achmad Fauzan</h1>
    <p class="title">${text.title}</p>
    <p>${text.location} | ${cv.phone} | <a href="mailto:${cv.email}">${cv.email}</a></p>
    <p>${cv.links.map(link).join(' | ')}</p>
    ${section('summary', `<p>${escape(text.summary)}</p>`)}
    ${section('skills', skills.map((group) => `<p><strong>${escape(group.name[locale])}:</strong> ${escape(group.items.map((item) => item[locale] ?? item).join(', '))}</p>`).join(''))}
    ${section('experience', jobs.join(''))}
    ${section('projects', work.join(''))}
    ${section('education', `<article><h3>${escape(school.degree)}</h3><p>${escape(school.school)} | ${school.place}</p><p>${school.date} | ${school.gpa}</p></article>`)}
    ${section('certifications', awards.join(''))}
  </body></html>`
}

const browser = await chromium.launch()
const page = await browser.newPage()
for (const [locale, file] of Object.entries(cvFiles)) {
  await page.setContent(cvHtml(locale))
  await page.pdf({ path: `public/${file}`, format: 'A4', tagged: true, margin: { top: '12mm', bottom: '12mm', left: '16mm', right: '16mm' } })
  console.log(`public/${file}`)
}
await browser.close()
