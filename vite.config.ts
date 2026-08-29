import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

function pagesBase() {
  if (process.env.GITHUB_PAGES !== 'true') return '/'
  const name = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? 'consultations-app'
  if (name.endsWith('.github.io')) return '/'
  return `/${name}/`
}

export default defineConfig({
  plugins: [react()],
  base: pagesBase(),
})
