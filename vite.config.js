import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  base: '/portfolio/',  // Your GitHub repo name
  plugins: [vue()],
  resolve: {
    alias: {
      '@': '/src'
    }
  }
})

