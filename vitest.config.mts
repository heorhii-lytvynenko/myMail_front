import { defineConfig } from 'vitest/config'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('.', import.meta.url))
export default defineConfig({
  resolve: { alias: [
    { find: /^.*\.svg\?react$/, replacement: `${root}tests/svg.tsx` },
    { find: /^@(shared|entities|features|widgets|pages)\//, replacement: `${root}app/_$1/` },
    { find: '@app', replacement: `${root}app` },
    { find: 'i18n', replacement: `${root}i18n` },
    { find: 'server-only', replacement: `${root}tests/server-only.ts` },
  ] },
  test: { environment: 'node', include: ['tests/**/*.test.{ts,tsx}'], clearMocks: true, restoreMocks: true },
})
