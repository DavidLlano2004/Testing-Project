const nextJest = require("next/jest");

const createJestConfig = nextJest({ dir: "./" });

const customJestConfig = {
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  testEnvironment: "jest-environment-jsdom",
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/$1",
  },
  transform: {
    "^.+\\.(ts|tsx|js|jsx)$": ["ts-jest", {
      tsconfig: "<rootDir>/tsconfig.json",
    }],
  },
  testMatch: [
    "**/__tests__/**/*.[jt]s?(x)",
    "**/?(*.)+(spec|test).[jt]s?(x)",
  ],
  collectCoverage: true,
  collectCoverageFrom: [
    "components/**/*.{ts,tsx}",   
    "utils/**/*.{ts,tsx}",        
    "!**/*.d.ts",
  ],
  coverageReporters: ["text", "html", "lcov"],
  coverageDirectory: "coverage",
};

module.exports = createJestConfig(customJestConfig);