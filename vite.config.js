import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import flags from './scripts/vite-flags.js'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue(), flags()],
  build: { rollupOptions: { input: ['index.html', 'projects/index.html'] } },
})
