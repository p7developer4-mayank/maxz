import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/react+laravel/backend/public/dist/',
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost/react+laravel/backend/public',
        changeOrigin: true,
      },
      '/sanctum': {
        target: 'http://localhost/react+laravel/backend/public',
        changeOrigin: true,
      },
    },
  },
})
