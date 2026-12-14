import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const publicFiles = ['manifest.webmanifest', 'icon.svg', 'icons/icon-192.png', 'icons/icon-512.png']

function offlineShell(): Plugin {
  const worker = readFileSync(new URL('./service-worker.js', import.meta.url), 'utf8')

  return {
    name: 'lifemetric-offline-shell',
    apply: 'build',
    generateBundle(_options, bundle) {
      const assets = ['./', ...publicFiles, ...Object.keys(bundle).filter((name) => name.startsWith('assets/'))]
      const hash = createHash('sha256').update(worker).update(JSON.stringify(assets))
      for (const file of publicFiles) hash.update(readFileSync(new URL(`./public/${file}`, import.meta.url)))

      this.emitFile({
        type: 'asset',
        fileName: 'sw.js',
        source: worker
          .replace('globalThis.LIFEMETRIC_CACHE_VERSION', JSON.stringify(hash.digest('hex').slice(0, 16)))
          .replace('globalThis.LIFEMETRIC_ASSETS', JSON.stringify(assets)),
      })
    },
  }
}

const backend = process.env.LIFEMETRIC_API_ORIGIN ?? 'http://127.0.0.1:8000'
const proxy = { '/api': { target: backend, changeOrigin: false } }

export default defineConfig({
  plugins: [react(), offlineShell()],
  server: { proxy },
  preview: { proxy },
})
