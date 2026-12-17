import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import { createBaseEslintConfig } from '@torq/config/eslint';

const eslintConfig = [
  ...createBaseEslintConfig({
    ignores: ['next-env.d.ts', '.next/**'],
    tsconfigRootDir: import.meta.dirname,
  }),
  ...nextVitals,
  ...nextTs,
];

export default eslintConfig;
