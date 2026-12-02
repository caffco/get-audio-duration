import { playwright } from '@vitest/browser-playwright'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  // Vite's default TypeScript filter omits the CommonJS adapter's .cts source.
  oxc: { include: /\.([cm]?ts|[jt]sx)$/ },
  test: {
    coverage: {
      include: ['src/**/*.{ts,cts}'],
      reporter: ['text', 'lcov', 'html'],
      thresholds: {
        perFile: true,
        statements: 100,
        branches: 100,
        functions: 100,
        lines: 100,
      },
    },
    projects: [
      {
        test: {
          name: 'node',
          environment: 'node',
          include: ['test/**/*.unit.test.ts', 'test/**/*.integration.test.ts'],
        },
      },
      {
        test: {
          name: 'browser',
          include: ['test/**/*.browser.test.ts'],
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
})
