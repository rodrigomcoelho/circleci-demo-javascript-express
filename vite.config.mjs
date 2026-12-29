import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  publicDir: false,
  build: {
    outDir: 'dist/client',
    manifest: true,
    rollupOptions: isSsrBuild ? {} : { input: 'client/index.jsx' },
  },
  test: {
    environment: 'jsdom',
    include: ['client/**/*.spec.{js,jsx}'],
    css: { include: [/.+/], modules: { classNameStrategy: 'non-scoped' } },
    // Vite would otherwise set BASE_URL=/, which apiCaller reads
    env: { BASE_URL: '' },
    coverage: {
      include: ['client/**/*.{js,jsx}', 'server/**/*.{js,jsx}'],
      exclude: ['**/*.spec.*', 'client/reducers.js', 'client/store.js', 'client/routes.jsx', 'server/config.js', 'server/dummyData.js'],
      reporter: ['lcov', 'text', 'html'],
    },
  },
}));
