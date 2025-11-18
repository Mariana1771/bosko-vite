import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  base: 'bosko-vite',
 build: {
   rollupOptions:{
            input:{
              main: 'index.html',
              about: 'about.html'
            }
          }
   }
})