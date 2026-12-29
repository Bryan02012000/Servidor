import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'


export default defineConfig({
 plugins: [react()],
 server: {
   proxy: {
     '/api': 'https://reservas-api-ofl4.onrender.com'
   }
 }
})
