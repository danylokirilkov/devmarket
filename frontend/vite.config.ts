import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0', // слушать все интерфейсы
    port: 5173,      // порт, который экспонируем наружу
    strictPort: true, // чтобы Docker не искал свободный порт
  },
})

