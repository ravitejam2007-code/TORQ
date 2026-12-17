import js from '@eslint/js';
import tseslint from 'typescript-eslint';

/**
 * Create a shared flat ESLint configuration for TORQ TypeScript workspaces.
 */
export function createBaseEslintConfig(options = {}) {
  const { ignores = [], extraConfigs = [], tsconfigRootDir } = options;

  return tseslint.config(
    {
      ignores: [
        '**/node_modules/**',
        '**/dist/**',
        '**/.next/**',
        '**/coverage/**',
        '**/out/**',
        ...ignores,
      ],
    },
    js.configs.recommended,
    ...tseslint.configs.recommended,
    {
      languageOptions: {
        globals: {
          console: 'readonly',
          process: 'readonly',
          setTimeout: 'readonly',
          clearTimeout: 'readonly',
        },
        ...(tsconfigRootDir ? { parserOptions: { tsconfigRootDir } } : {}),
      },
      rules: {
        'no-console': 'off',
      },
    },
    ...extraConfigs,
  );
}

export default createBaseEslintConfig();
