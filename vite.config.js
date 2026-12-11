import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import fs from 'fs'
import path from 'path'

function createSaveMiddleware() {
  return (req, res, next) => {
    if (req.url === '/api/save' && req.method === 'POST') {
      let body = ''
      req.on('data', chunk => {
        body += chunk.toString()
      })
      req.on('end', () => {
        try {
          const data = JSON.parse(body)
          if (data.type === 'items') {
            fs.writeFileSync(path.resolve('./src/data/items.json'), JSON.stringify(data.payload, null, 2) + '\n')
          } else if (data.type === 'branches') {
            fs.writeFileSync(path.resolve('./src/data/branches.json'), JSON.stringify(data.payload, null, 2) + '\n')
          }
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ success: true }))
        } catch (error) {
          res.statusCode = 500
          res.end(JSON.stringify({ success: false, error: error.message }))
        }
      })
      return
    }
    next()
  }
}

function localApiPlugin() {
  const middleware = createSaveMiddleware()
  return {
    name: 'local-api',
    configureServer(server) {
      server.middlewares.use(middleware)
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), localApiPlugin()],
})
