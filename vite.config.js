import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// During `vite dev`, proxy /api to the local Vercel dev server (`vercel dev`)
// if you run them separately. With `vercel dev` alone, both are served together.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
});