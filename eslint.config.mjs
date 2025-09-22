import { defineConfig, globalIgnores } from 'eslint/config';
import typescriptEslint from '@typescript-eslint/eslint-plugin';
import sonarjs from 'eslint-plugin-sonarjs';
import tsParser from '@typescript-eslint/parser';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import js from '@eslint/js';
import { FlatCompat } from '@eslint/eslintrc';
import unicorn from 'eslint-plugin-unicorn';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const compat = new FlatCompat({
    baseDirectory: __dirname,
    recommendedConfig: js.configs.recommended,
    allConfig: js.configs.all,
});

export default defineConfig([
    globalIgnores(['**/test-results/', '**/allure-results/', '**/allure-report/', '**/playwright-report/', '**/.vscode/', '**/eslint.config.mjs', '**/node_modules/']),
    {
        extends: compat.extends(
            'eslint:recommended',
            'plugin:@typescript-eslint/eslint-recommended',
            'plugin:@typescript-eslint/recommended',
            'plugin:playwright/playwright-test',
            'plugin:prettier/recommended',
        ),

        plugins: {
            '@typescript-eslint': typescriptEslint,
            sonarjs,
            unicorn,
        },

        languageOptions: {
            parser: tsParser,
            ecmaVersion: 'latest',
            sourceType: 'module',
        },

        rules: {
            ...unicorn.configs.recommended.rules,
            ...sonarjs.configs.recommended.rules,
            'playwright/expect-expect': 1,
            'playwright/no-skipped-test': 1,
            'playwright/no-focused-test': 1,
            'playwright/valid-title': 1,
            'sonarjs/cognitive-complexity': 'error',
            'sonarjs/no-identical-expressions': 'error',
            'playwright/valid-describe-callback': 'off',
            'unicorn/expiring-todo-comments': 'off',
            'sonarjs/todo-tag': 'warn',
        },
    },
]);
