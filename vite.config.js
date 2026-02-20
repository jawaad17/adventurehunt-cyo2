import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import viteSSR from 'vite-ssr/plugin.js'
import path from 'path'

export default defineConfig({
  plugins: [
    viteSSR(),
    vue({
      script: {
        refSugar: true,
      },
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '~': path.resolve(__dirname, 'src'),
      '/@': path.resolve(__dirname, './src')
    },
  },
  server: {
    open: true,
    proxy: {
      // Avoid CORS in dev: browser calls same origin /services → proxied to API
      '/services': {
        target: 'https://staging.adventurehunt.co',
        changeOrigin: true,
        secure: true,
      },
    },
  },
})
