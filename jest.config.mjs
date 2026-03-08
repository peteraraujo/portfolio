import nextJest from 'next/jest.js';

/**
 * Create Jest configuration
 *
 * This function creates the Jest configuration by loading the Next.js preset.
 * @type {() => import('jest').Config}
 */
const createJestConfig = nextJest({
  dir: './',
});

/**
 * Custom Jest configuration
 *
 * @type {import('jest').Config}
 */
const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  testEnvironment: 'jest-environment-jsdom',
  clearMocks: true,
  coverageDirectory: "coverage",
  coverageProvider: "v8",

  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
};




export default createJestConfig(customJestConfig);
