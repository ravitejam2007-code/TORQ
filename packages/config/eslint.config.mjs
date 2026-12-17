import { createBaseEslintConfig } from './eslint.mjs';

export default createBaseEslintConfig({
  tsconfigRootDir: import.meta.dirname,
});
