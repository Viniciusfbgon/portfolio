import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import glsl from 'vite-plugin-glsl'

export default defineConfig({
  base: '/Meu_Portfolio/',
  plugins: [react(), glsl()],
})
