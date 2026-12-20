import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        environment: 'node',
        maxWorkers: 1,
        reporters: 'verbose',
        coverage: {
            reporter: ['json-summary', 'lcov', 'text', 'clover'],
        },
    },
});
