import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { OBSIDIAN_MONO_TOKENS } from '../src/tokens.js';

const PACKAGE_ROOT = path.resolve(import.meta.dirname, '..');

describe('@torq/config', () => {
  it('defines exact Obsidian Mono design tokens matching CSS custom properties', () => {
    expect(OBSIDIAN_MONO_TOKENS).toEqual({
      background: '#0B0B0C',
      surface: '#121214',
      border: '#27272A',
      textPrimary: '#F4F4F5',
      textSecondary: '#A1A1AA',
      accent: '#00E5C3',
      error: '#FF5C7A',
    });

    const css = fs.readFileSync(path.join(PACKAGE_ROOT, 'theme', 'obsidian-mono.css'), 'utf8');
    for (const hex of Object.values(OBSIDIAN_MONO_TOKENS)) {
      expect(css.toLowerCase()).toContain(hex.toLowerCase());
    }
  });

  it('provides valid Node and Next.js TypeScript preset configs', () => {
    const nodeCfg = JSON.parse(
      fs.readFileSync(path.join(PACKAGE_ROOT, 'tsconfig.node.json'), 'utf8'),
    ) as { compilerOptions?: { declaration?: boolean } };
    const nextCfg = JSON.parse(
      fs.readFileSync(path.join(PACKAGE_ROOT, 'tsconfig.nextjs.json'), 'utf8'),
    ) as { compilerOptions?: { moduleResolution?: string; jsx?: string } };

    expect(nodeCfg.compilerOptions?.declaration).toBe(true);
    expect(nextCfg.compilerOptions?.moduleResolution).toBe('Bundler');
    expect(nextCfg.compilerOptions?.jsx).toBe('react-jsx');
  });
});
