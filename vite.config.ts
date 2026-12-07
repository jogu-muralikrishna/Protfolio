import fs from 'node:fs'
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

function portfolioSavePlugin(): Plugin {
  return {
    name: 'portfolio-local-save',
    configureServer(server) {
      server.middlewares.use('/api/portfolio', (req, res, next) => {
        if (req.method !== 'POST') {
          next()
          return
        }

        let body = ''
        req.on('data', (chunk: Buffer) => {
          body += chunk.toString()
        })
        req.on('end', () => {
          try {
            const parsed = JSON.parse(body)
            const targetPath = path.resolve(
              process.cwd(),
              'src/data/portfolioData.json',
            )
            fs.writeFileSync(
              targetPath,
              `${JSON.stringify(parsed, null, 2)}\n`,
              'utf-8',
            )
            res.statusCode = 200
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ ok: true, savedToFile: true }))
          } catch (error) {
            res.statusCode = 400
            res.setHeader('Content-Type', 'application/json')
            res.end(
              JSON.stringify({
                ok: false,
                error:
                  error instanceof Error ? error.message : 'Invalid JSON payload',
              }),
            )
          }
        })
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), portfolioSavePlugin()],
})
