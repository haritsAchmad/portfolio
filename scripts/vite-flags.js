import fs from 'node:fs'
import path from 'node:path'

// Serves the country flags of the flag-icons package at /flags/<code>.svg, in
// development and in the build. The browser only downloads the flags it shows.
const FLAG_FILE = /^[a-z]{2}\.svg$/

export default function flags(root = process.cwd()) {
  const packageDir = path.join(root, 'node_modules/flag-icons')
  const flagDir = path.join(packageDir, 'flags/4x3')
  const files = fs.readdirSync(flagDir).filter((name) => FLAG_FILE.test(name))
  return {
    name: 'country-flags',
    configureServer(server) {
      server.middlewares.use('/flags', (request, response, next) => {
        const name = request.url.slice(1).split('?')[0]
        if (!files.includes(name)) return next()
        response.setHeader('Content-Type', 'image/svg+xml')
        response.end(fs.readFileSync(path.join(flagDir, name)))
      })
    },
    generateBundle() {
      for (const name of files) {
        this.emitFile({ type: 'asset', fileName: `flags/${name}`, source: fs.readFileSync(path.join(flagDir, name)) })
      }
      this.emitFile({ type: 'asset', fileName: 'flags/LICENSE.txt', source: fs.readFileSync(path.join(packageDir, 'LICENSE')) })
    },
  }
}
