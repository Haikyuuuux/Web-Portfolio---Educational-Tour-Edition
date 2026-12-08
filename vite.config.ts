import fs from 'node:fs'
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const VIRTUAL_ID = 'virtual:public-images'
const RESOLVED_VIRTUAL_ID = `\0${VIRTUAL_ID}`
const IMAGE_EXTENSIONS = new Set([
  '.webp',
  '.png',
  '.jpg',
  '.jpeg',
  '.avif',
  '.gif',
])

interface PublicImageRecord {
  folder: string
  filename: string
  url: string
}

function collectPublicImages(
  imagesRoot: string,
  baseUrl: string,
): PublicImageRecord[] {
  if (!fs.existsSync(imagesRoot)) return []

  const results: PublicImageRecord[] = []

  function walk(currentDir: string, relParts: string[]) {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true })
    entries.sort((a, b) => a.name.localeCompare(b.name))

    for (const entry of entries) {
      if (entry.isDirectory()) {
        walk(path.join(currentDir, entry.name), [...relParts, entry.name])
        continue
      }

      const ext = path.extname(entry.name).toLowerCase()
      if (!IMAGE_EXTENSIONS.has(ext)) continue

      const folder =
        relParts.length > 0 ? relParts[0].toLowerCase() : 'others'
      const encodedPath = [...relParts, entry.name]
        .map((segment) => encodeURIComponent(segment))
        .join('/')

      results.push({
        folder,
        filename: entry.name,
        url: `${baseUrl}images/${encodedPath}`,
      })
    }
  }

  walk(imagesRoot, [])
  return results
}

function publicImagesPlugin(): Plugin {
  let rootDir = process.cwd()
  let baseUrl = '/'

  return {
    name: 'public-images-manifest',
    configResolved(config) {
      rootDir = config.root
      baseUrl = config.base.endsWith('/') ? config.base : `${config.base}/`
    },
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_VIRTUAL_ID
      return null
    },
    load(id) {
      if (id !== RESOLVED_VIRTUAL_ID) return null
      const imagesRoot = path.join(rootDir, 'public', 'images')
      const records = collectPublicImages(imagesRoot, baseUrl)
      return `export default ${JSON.stringify(records)};`
    },
    configureServer(server) {
      const imagesRoot = path.join(rootDir, 'public', 'images')
      server.watcher.add(imagesRoot)
      const invalidateIfImage = (filePath: string) => {
        if (!filePath.startsWith(imagesRoot)) return
        const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_ID)
        if (mod) {
          server.moduleGraph.invalidateModule(mod)
          server.ws.send({ type: 'full-reload' })
        }
      }
      server.watcher.on('add', invalidateIfImage)
      server.watcher.on('unlink', invalidateIfImage)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [tailwindcss(), react(), publicImagesPlugin()],
})
