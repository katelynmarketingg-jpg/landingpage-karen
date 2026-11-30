import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        // Site atual (variação original)
        main: 'index.html',
        // Reformulação estratégica — servida em /atendimento/
        atendimento: 'atendimento/index.html',
      },
    },
  },
})
