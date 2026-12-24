import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: loadEnv(mode, process.cwd(), '').TRAINING_API_URL || 'http://127.0.0.1:8000',
        changeOrigin: true,
        configure(proxy) {
          // Keep Vite's 502 response and logging. Mark only refused upstream connections.
          proxy.on('error', (error, _request, response) => {
            if ('setHeader' in response && !response.headersSent &&
                (error as NodeJS.ErrnoException).code === 'ECONNREFUSED') {
              response.setHeader('X-Training-Proxy-Error', 'connection-refused')
            }
          })
        },
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
}))
