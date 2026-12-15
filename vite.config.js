import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // Netlify publishes this folder; it's where Create React App used to build to.
    outDir: 'build',
  },
});
