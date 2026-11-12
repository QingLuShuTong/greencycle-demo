import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig({
  plugins: [react(), viteSingleFile()],
  base: './',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 100000000,
    cssCodeSplit: false,
    emptyOutDir: true,
  },
  server: {
    host: '127.0.0.1',
    port: 5180,
    strictPort: true,
    // 内网穿透来访时 Host 头是隧道域名，这里放行
    allowedHosts: true,
  },
})
