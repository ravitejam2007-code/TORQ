import { createBaseEslintConfig } from '@torq/config/eslint';

export default createBaseEslintConfig({
  ignores: ['apps/**', 'packages/**'],
  tsconfigRootDir: import.meta.dirname,
});
