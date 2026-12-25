import { defineConfig } from 'vite'
import solid from '@solidjs/vite-plugin'

// https://vite.dev/config/
export default defineConfig({
  base: '/solidbg/',
  plugins: [solid()],
})
