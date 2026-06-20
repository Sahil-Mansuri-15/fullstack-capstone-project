import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Task files use the .js extension (RegisterPage.js, LoginPage.js, etc.)
// esbuild infers its parser from the file extension, so .js files are told
// explicitly to use the 'jsx' loader instead of the default 'js' loader.
export default defineConfig({
  plugins: [react()],
  esbuild: {
    loader: 'jsx',
    include: /src\/.*\.jsx?$/,
    exclude: [],
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        '.js': 'jsx',
      },
    },
  },
  server: {
    port: 5173,
  },
  preview: {
    port: 4173,
  },
});
