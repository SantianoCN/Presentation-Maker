
import type { defineConfig } from 'vitest/config';

export type defineConfig = {
  test: {
    globals: true,
    environment: 'node',
  },
};

