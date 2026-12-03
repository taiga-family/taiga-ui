import taiga from '@taiga-ui/eslint-plugin-experience-next';

export default [
    ...taiga.configs.recommended,
    ...taiga.configs.jest,
    ...taiga.configs['taiga-specific'],
    {
        files: ['**/legacy/**/*.ts'],
        rules: {'@angular-eslint/prefer-standalone': 'off'},
    },
    {
        files: ['**/*.{ts,js}'],
        rules: {
            'import/no-cycle': 'off',
            '@typescript-eslint/no-unnecessary-condition': 'off',
            'unicorn/no-array-method-this-argument': 'off',
            '@typescript-eslint/max-params': ['error', {countVoidThis: true, max: 5}],
            // TODO enable after fixing all issues
            '@angular-eslint/prefer-signals': 'off',
            // TODO: enable after https://github.com/typescript-eslint/typescript-eslint/issues/11790
            '@typescript-eslint/no-redundant-type-constituents': 'off',
            '@typescript-eslint/strict-void-return': 'off',
            '@taiga-ui/experience-next/prefer-untracked-incidental-signal-reads': 'off', // TODO: investigate later
        },
    },
    {
        files: ['**/*.spec.ts', '**/*.cy.ts', '**/demo/**/*.ts'],
        rules: {'no-irregular-whitespace': 'off'},
    },
    {
        rules: {'@taiga-ui/experience-next/no-deep-imports': 'off'},
        files: [
            'projects/demo/src/pages/components/icon/examples/4/index.ts',
            'projects/demo/src/pages/markup/breakpoints/index.ts',
            '**/*.pw.spec.ts',
            '**/*.po.ts',
            '**/*.eo.ts',
            '**/*.mixin.ts',
            '**/*.cy.ts',
            'projects/demo-playwright/tests/performance/dropdown/utils.ts',
        ],
    },
    {
        // standard-version emits patch releases as `###` right after the top-level `#`
        files: ['**/CHANGELOG.md'],
        rules: {'markdown/heading-increment': 'off'},
    },
    {
        files: ['**/*.html'],
        rules: {
            '@taiga-ui/experience-next/no-nested-interactive': 'off', // TODO: fix later
            '@angular-eslint/template/no-empty-control-flow': 'off', // TODO: fix later
            '@angular-eslint/template/no-non-null-assertion': 'off', // TODO: fix later
            '@angular-eslint/template/no-nested-tags': 'off', // TODO: fix later
            '@angular-eslint/template/prefer-at-else': 'off', // TODO: fix later
        },
    },
];
