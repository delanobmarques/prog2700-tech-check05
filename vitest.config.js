// DO NOT MODIFY - configuration for the Tech Check 05 grading tests (pnpm test).
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.{js,jsx}'],
    setupFiles: ['./tests/setup.js'],
    reporters: ['default', './tests/score-reporter.js'],
    testTimeout: 15000,
  },
})
