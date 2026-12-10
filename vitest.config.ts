import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts', 'tests/unit/**/*.test.ts'],
    // The title-screen starter has no game logic to unit-test yet.
    // Remove this exemption when the first gameplay unit test is introduced.
    passWithNoTests: true,
    clearMocks: true,
    restoreMocks: true,
  },
});
