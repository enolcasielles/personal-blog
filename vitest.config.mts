import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'url';

const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    // tsconfig sets `baseUrl: "."`, so the app imports itself as `app/...`.
    // Mirror that here so tests can use the same specifiers as the source.
    alias: [
      { find: /^app\//, replacement: `${root}app/` },
      { find: /^i18n\//, replacement: `${root}i18n/` },
    ],
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    include: ['**/*.test.{ts,tsx}'],
    exclude: ['node_modules', '.next'],
  },
});
