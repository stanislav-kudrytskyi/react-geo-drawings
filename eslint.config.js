import { defineConfig } from 'eslint/config';
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import eslintReact from '@eslint-react/eslint-plugin';
import reactHooks from 'eslint-plugin-react-hooks';
import stylistic from '@stylistic/eslint-plugin';
import storybook from 'eslint-plugin-storybook';
import globals from 'globals';

export default defineConfig(
    { ignores: ['dist', 'storybook-static', 'node_modules', 'playground', '!.storybook'] },
    js.configs.recommended,
    tseslint.configs.recommended,
    eslintReact.configs['recommended-typescript'],
    stylistic.configs.customize({
        indent: 4,
        quotes: 'single',
        semi: true,
        jsx: true,
        arrowParens: true,
        braceStyle: '1tbs',
        commaDangle: 'always-multiline',
    }),
    storybook.configs['flat/recommended'],
    {
        plugins: { 'react-hooks': reactHooks },
        languageOptions: {
            globals: {
                ...globals.browser,
                google: 'readonly',
            },
        },
        rules: {
            'react-hooks/rules-of-hooks': 'error',
            '@stylistic/max-len': ['error', { code: 120 }],
            '@stylistic/member-delimiter-style': ['error', {
                multiline: { delimiter: 'semi', requireLast: true },
                singleline: { delimiter: 'comma', requireLast: false },
            }],
            '@stylistic/list-style': 'off',
            '@typescript-eslint/no-unused-vars': 'warn',
            '@typescript-eslint/no-shadow': 'warn',
            // React 19-only idioms; the library still supports React 18.
            '@eslint-react/no-context-provider': 'off',
            '@eslint-react/no-use-context': 'off',
            // Provider adapter components come from context and are stable references.
            '@eslint-react/static-components': 'off',
            // Pre-existing hook issues: surfaced as warnings until covered by tests.
            '@eslint-react/exhaustive-deps': 'warn',
            '@eslint-react/set-state-in-effect': 'warn',
        },
    },
    {
        files: ['*.config.{js,ts}', '.storybook/**'],
        languageOptions: { globals: globals.node },
    },
);
