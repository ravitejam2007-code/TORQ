import { createBaseEslintConfig } from '@torq/config/eslint';

export default createBaseEslintConfig({
  tsconfigRootDir: import.meta.dirname,
});
